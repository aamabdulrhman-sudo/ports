const fs = require('fs');
const path = require('path');

const IGNORED_FOLDERS = new Set([
  'node_modules',
  '.git',
  '.venv',
  'venv',
  '__pycache__',
  'dist',
  'build',
  '.next',
  '.nuxt',
  'vendor',
  'target',
  'data',
  'models'
]);

function safeReadText(filePath, maxBytes = 64 * 1024) {
  try {
    const stat = fs.statSync(filePath);
    if (!stat.isFile() || stat.size > maxBytes * 4) return '';
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(Math.min(stat.size, maxBytes));
    fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);
    return buf.toString('utf8');
  } catch (_) {
    return '';
  }
}

function addPortCandidate(map, port, source, command = '', category = '') {
  const num = Number(port);
  if (!Number.isInteger(num) || num < 80 || num > 65535) return;
  if (!map.has(num)) {
    map.set(num, { port: num, sources: [source], command, category });
  } else {
    const item = map.get(num);
    if (!item.sources.includes(source)) item.sources.push(source);
    if (!item.command && command) item.command = command;
    if (!item.category && category) item.category = category;
  }
}

function inspectProjectDir(dirPath) {
  const name = path.basename(dirPath);
  const candidates = new Map();
  let detectedStack = [];
  let defaultCommand = '';
  let defaultCategory = 'other';

  const exists = f => fs.existsSync(path.join(dirPath, f));

  // 1. docker-compose.yml / docker-compose.yaml / compose.yml
  for (const composeFile of ['docker-compose.yml', 'docker-compose.yaml', 'compose.yml', 'compose.yaml']) {
    if (exists(composeFile)) {
      detectedStack.push('Docker');
      defaultCommand = defaultCommand || 'docker compose up -d';
      const content = safeReadText(path.join(dirPath, composeFile));
      // Match port mappings like "3900:3900", "127.0.0.1:8080:80", 8000:8000, ${PORT:-3000}:3000
      const lines = content.split(/\r?\n/);
      for (const line of lines) {
        const defaultVarMatch = line.match(/\$\{[A-Z0-9_]*PORT[A-Z0-9_]*:-(\d{2,5})\}\s*:/);
        if (defaultVarMatch) {
          addPortCandidate(candidates, defaultVarMatch[1], composeFile, 'docker compose up -d', 'docker');
          continue;
        }
        const m = line.match(/^\s*-\s*["']?(?:[\d.]+:)?(\d{2,5}):(\d{2,5})(?:\/(?:tcp|udp))?["']?/);
        if (m) {
          addPortCandidate(candidates, m[1], composeFile, 'docker compose up -d', 'docker');
        }
      }
    }
  }

  // 2. .env files
  for (const envFile of ['.env', '.env.local', '.env.development', '.env.example']) {
    if (exists(envFile)) {
      const content = safeReadText(path.join(dirPath, envFile));
      const regex = /^([A-Z0-9_]*_)?PORT\s*=\s*["']?(\d{2,5})["']?/gm;
      let m;
      while ((m = regex.exec(content)) !== null) {
        const prefix = (m[1] || '').toUpperCase();
        if (/^(SMTP|MAIL|EMAIL|IMAP|POP3|SSH|FTP|PROXY|DB_REMOTE|REDIS_REMOTE)_/.test(prefix)) {
          continue;
        }
        addPortCandidate(candidates, m[2], envFile);
      }
    }
  }

  // 3. package.json
  if (exists('package.json')) {
    detectedStack.push('Node.js');
    const content = safeReadText(path.join(dirPath, 'package.json'));
    try {
      const pkg = JSON.parse(content);
      const scripts = pkg.scripts || {};
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      if (deps.next || deps.vite || deps.react || deps.vue || deps['@angular/core'] || deps.nuxt) {
        defaultCategory = 'frontend';
        if (deps.next) detectedStack.push('Next.js');
        if (deps.vite) detectedStack.push('Vite');
      } else if (deps.express || deps.fastify || deps['@nestjs/core'] || deps.koa) {
        defaultCategory = 'backend';
      }

      if (scripts.dev) defaultCommand = defaultCommand || 'npm run dev';
      else if (scripts.start) defaultCommand = defaultCommand || 'npm start';

      for (const [scriptName, scriptVal] of Object.entries(scripts)) {
        if (typeof scriptVal !== 'string') continue;
        const portMatches = [
          ...scriptVal.matchAll(/(?:--port|-p|PORT=)\s*(\d{2,5})/gi)
        ];
        for (const pm of portMatches) {
          addPortCandidate(candidates, pm[1], `package.json (${scriptName})`, `npm run ${scriptName}`, defaultCategory);
        }
      }

      // Check vite.config.*
      for (const vc of ['vite.config.ts', 'vite.config.js', 'vite.config.mjs']) {
        if (exists(vc)) {
          const vcText = safeReadText(path.join(dirPath, vc));
          const m = vcText.match(/port\s*:\s*(\d{2,5})/);
          if (m) addPortCandidate(candidates, m[1], vc, 'npm run dev', 'frontend');
        }
      }
    } catch (_) {}
  }

  // 4. Python files (main.py, app.py, server.py, manage.py)
  const pyFiles = ['main.py', 'app.py', 'server.py', 'api.py', 'run.py'];
  let hasPython = exists('requirements.txt') || exists('pyproject.toml');
  for (const pf of pyFiles) {
    if (exists(pf)) {
      hasPython = true;
      const content = safeReadText(path.join(dirPath, pf));
      if (/fastapi|uvicorn|flask|starlette|gradio|streamlit/i.test(content)) {
        defaultCategory = defaultCategory === 'other' ? 'backend' : defaultCategory;
      }
      const patterns = [
        /port\s*=\s*(?:int\([^,]+,\s*['"]?(\d{2,5})['"]?\)|(\d{2,5}))/gi,
        /--port\s+(\d{2,5})/gi,
        /PORT['"]\s*,\s*['"]?(\d{2,5})['"]?/gi
      ];
      for (const re of patterns) {
        let m;
        while ((m = re.exec(content)) !== null) {
          const p = m[1] || m[2];
          addPortCandidate(candidates, p, pf, `python ${pf}`, defaultCategory);
        }
      }
    }
  }
  if (hasPython) {
    detectedStack.push('Python');
    defaultCommand = defaultCommand || (exists('main.py') ? 'python main.py' : exists('app.py') ? 'python app.py' : '');
  }

  // 5. server.js / index.js
  for (const jf of ['server.js', 'index.js', 'app.js']) {
    if (exists(jf)) {
      const content = safeReadText(path.join(dirPath, jf));
      const m = content.match(/(?:PORT\s*\|\|\s*|listen\(\s*)(\d{3,5})/);
      if (m) {
        addPortCandidate(candidates, m[1], jf, `node ${jf}`, defaultCategory === 'other' ? 'backend' : defaultCategory);
      }
    }
  }

  if (exists('pubspec.yaml')) {
    detectedStack.push('Flutter');
    defaultCategory = 'mobile';
  }

  if (candidates.size === 0 && detectedStack.length === 0) {
    return null;
  }

  const stackUnique = Array.from(new Set(detectedStack));
  const ports = Array.from(candidates.values()).map(c => ({
    port: c.port,
    sources: c.sources,
    command: c.command || defaultCommand,
    category: c.category || defaultCategory
  }));

  return {
    name,
    path: dirPath,
    stack: stackUnique,
    defaultCategory,
    defaultCommand,
    ports
  };
}

function discoverProjects(scanDirs) {
  const discovered = [];
  const seenPaths = new Set();

  for (const rawDir of scanDirs || []) {
    const rootDir = path.resolve(String(rawDir));
    if (!fs.existsSync(rootDir)) continue;
    let entries;
    try {
      entries = fs.readdirSync(rootDir, { withFileTypes: true });
    } catch (_) {
      continue;
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (entry.name.startsWith('.') || IGNORED_FOLDERS.has(entry.name.toLowerCase())) continue;
      const fullPath = path.join(rootDir, entry.name);
      if (seenPaths.has(fullPath)) continue;
      seenPaths.add(fullPath);

      const inspected = inspectProjectDir(fullPath);
      if (inspected && inspected.ports.length > 0) {
        discovered.push(inspected);
      }
    }
  }

  discovered.sort((a, b) => a.name.localeCompare(b.name));
  return discovered;
}

module.exports = {
  discoverProjects
};
