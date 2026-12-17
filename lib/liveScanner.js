const { execFile } = require('child_process');
const http = require('http');
const net = require('net');
const fs = require('fs');
const path = require('path');

const IS_WIN = process.platform === 'win32';
const DOCKER_SOCKET = process.env.DOCKER_SOCKET || '/var/run/docker.sock';

const SYSTEM_PROCESS_NAMES = new Set([
  'system',
  'idle',
  'svchost.exe',
  'wininit.exe',
  'lsass.exe',
  'services.exe',
  'spoolsv.exe',
  'msdtc.exe',
  'dashost.exe',
  'searchindexer.exe',
  'registry',
  'memory compression',
  'msiexec.exe',
  'dllhost.exe',
  'onedrive.sync.service.exe',
  'language_server.exe',
  'antigravity.exe',
  'systemd',
  'systemd-resolved',
  'sshd',
  'cupsd',
  'avahi-daemon'
]);

const PROTECTED_KILL_PROCESSES = new Set([
  ...SYSTEM_PROCESS_NAMES,
  'explorer.exe',
  'csrss.exe',
  'smss.exe',
  'winlogon.exe',
  'com.docker.backend.exe',
  'docker desktop.exe',
  'wslrelay.exe',
  'wslservice.exe'
]);

function execFileAsync(file, args, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    execFile(
      file,
      args,
      {
        timeout: timeoutMs,
        maxBuffer: 10 * 1024 * 1024,
        windowsHide: true
      },
      (err, stdout, stderr) => {
        if (err) {
          err.stderr = stderr;
          return reject(err);
        }
        resolve({ stdout, stderr });
      }
    );
  });
}

function parseDockerPorts(portsStr) {
  const results = [];
  if (!portsStr) return results;
  const parts = portsStr.split(',').map(s => s.trim()).filter(Boolean);
  const seen = new Set();
  for (const part of parts) {
    const match = part.match(/(?:[\d.]+|\[[^\]]+\]):(\d+)->(\d+)\/(tcp|udp)/i);
    if (match) {
      const hostPort = Number(match[1]);
      const containerPort = Number(match[2]);
      const proto = match[3].toLowerCase();
      if (proto === 'tcp' && !seen.has(hostPort)) {
        seen.add(hostPort);
        results.push({ hostPort, containerPort, proto });
      }
    }
  }
  return results;
}

function queryDockerSocket(apiPath, method = 'GET', timeoutMs = 4000) {
  return new Promise((resolve, reject) => {
    if (IS_WIN || !fs.existsSync(DOCKER_SOCKET)) {
      return reject(new Error('Docker socket not available'));
    }
    const req = http.request(
      {
        socketPath: DOCKER_SOCKET,
        path: apiPath,
        method,
        timeout: timeoutMs
      },
      res => {
        const chunks = [];
        res.on('data', c => chunks.push(c));
        res.on('end', () => {
          const body = Buffer.concat(chunks).toString('utf8');
          if (res.statusCode >= 200 && res.statusCode < 300) {
            try {
              resolve(body ? JSON.parse(body) : {});
            } catch (_) {
              resolve(body);
            }
          } else {
            reject(new Error(`Docker API HTTP ${res.statusCode}: ${body}`));
          }
        });
      }
    );
    req.on('timeout', () => {
      req.destroy(new Error('Docker socket timeout'));
    });
    req.on('error', reject);
    req.end();
  });
}

async function scanDockerContainers() {
  // 1. On Linux / inside Docker: prefer direct Docker Engine Unix Socket API (zero CLI needed)
  if (!IS_WIN && fs.existsSync(DOCKER_SOCKET)) {
    try {
      const list = await queryDockerSocket('/containers/json');
      if (Array.isArray(list)) {
        const byPort = new Map();
        const containers = [];
        for (const c of list) {
          const name = (Array.isArray(c.Names) && c.Names[0] ? c.Names[0].replace(/^\//, '') : c.Id.slice(0, 12));
          const seen = new Set();
          const mappedPorts = [];
          for (const p of c.Ports || []) {
            if (p.PublicPort && String(p.Type || 'tcp').toLowerCase() === 'tcp' && !seen.has(p.PublicPort)) {
              seen.add(p.PublicPort);
              mappedPorts.push({
                hostPort: Number(p.PublicPort),
                containerPort: Number(p.PrivatePort),
                proto: 'tcp',
                ip: p.IP || '0.0.0.0'
              });
            }
          }
          const info = {
            id: String(c.Id || '').slice(0, 12),
            name,
            image: c.Image || '',
            status: c.Status || c.State || '',
            ports: mappedPorts
          };
          containers.push(info);
          for (const mp of mappedPorts) {
            byPort.set(mp.hostPort, info);
          }
        }
        return { available: true, via: 'socket', byPort, containers };
      }
    } catch (_) {
      // Fallback to docker CLI
    }
  }

  // 2. Docker CLI fallback (Windows host / Linux host with docker CLI)
  try {
    const { stdout } = await execFileAsync(
      'docker',
      ['ps', '--format', '{{.ID}}\t{{.Names}}\t{{.Image}}\t{{.Ports}}\t{{.Status}}'],
      4000
    );
    const byPort = new Map();
    const containers = [];
    const lines = stdout.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    for (const line of lines) {
      const [id, name, image, portsStr, status] = line.split('\t');
      const mappedPorts = parseDockerPorts(portsStr || '');
      const info = { id, name, image, status, ports: mappedPorts };
      containers.push(info);
      for (const p of mappedPorts) {
        byPort.set(p.hostPort, info);
      }
    }
    return { available: true, via: 'cli', byPort, containers };
  } catch (_) {
    return { available: false, via: 'none', byPort: new Map(), containers: [] };
  }
}

async function scanWindowsTcpPorts() {
  const psScript = `
$ErrorActionPreference = 'SilentlyContinue'
$procs = @{}
Get-CimInstance Win32_Process | ForEach-Object {
  $procs[[int]$_.ProcessId] = @{
    Name = $_.Name
    ExecutablePath = $_.ExecutablePath
    CommandLine = $_.CommandLine
  }
}
$conns = Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess
$out = foreach ($c in $conns) {
  $p = $procs[[int]$c.OwningProcess]
  [PSCustomObject]@{
    port = [int]$c.LocalPort
    address = $c.LocalAddress
    pid = [int]$c.OwningProcess
    processName = if ($p) { $p.Name } else { '' }
    executablePath = if ($p) { $p.ExecutablePath } else { '' }
    commandLine = if ($p) { $p.CommandLine } else { '' }
  }
}
$out | ConvertTo-Json -Compress
`;
  const { stdout } = await execFileAsync(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-Command', psScript],
    10000
  );
  const trimmed = (stdout || '').trim();
  if (!trimmed) return [];
  const parsed = JSON.parse(trimmed);
  return Array.isArray(parsed) ? parsed : [parsed];
}

function parseProcNetTcp(filePath) {
  const rows = [];
  if (!fs.existsSync(filePath)) return rows;
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split(/\r?\n/).slice(1);
    for (const line of lines) {
      const parts = line.trim().split(/\s+/);
      if (parts.length < 4) continue;
      // state 0A = TCP_LISTEN
      if (parts[3] !== '0A') continue;
      const [hexIp, hexPort] = parts[1].split(':');
      const port = parseInt(hexPort, 16);
      if (!port) continue;
      let addr = '0.0.0.0';
      if (hexIp.length === 8) {
        const octets = [
          parseInt(hexIp.slice(6, 8), 16),
          parseInt(hexIp.slice(4, 6), 16),
          parseInt(hexIp.slice(2, 4), 16),
          parseInt(hexIp.slice(0, 2), 16)
        ];
        addr = octets.join('.');
      } else {
        addr = '::';
      }
      rows.push({
        port,
        address: addr,
        pid: 0,
        processName: '',
        executablePath: '',
        commandLine: ''
      });
    }
  } catch (_) {}
  return rows;
}

async function scanLinuxTcpPorts() {
  try {
    const { stdout } = await execFileAsync('ss', ['-tulnp'], 4000);
    const lines = stdout.split(/\r?\n/).slice(1);
    const rows = [];
    for (const line of lines) {
      if (!line.startsWith('tcp')) continue;
      const parts = line.trim().split(/\s+/);
      if (parts.length < 5) continue;
      const local = parts[4];
      const lastColon = local.lastIndexOf(':');
      if (lastColon === -1) continue;
      const address = local.slice(0, lastColon).replace(/^\[|\]$/g, '') || '0.0.0.0';
      const port = Number(local.slice(lastColon + 1));
      if (!Number.isInteger(port) || port < 1) continue;
      const procPart = parts.slice(6).join(' ');
      const procMatch = procPart.match(/"([^"]+)",pid=(\d+)/);
      rows.push({
        port,
        address,
        pid: procMatch ? Number(procMatch[2]) : 0,
        processName: procMatch ? procMatch[1] : '',
        executablePath: '',
        commandLine: ''
      });
    }
    return rows;
  } catch (_) {
    return [
      ...parseProcNetTcp('/proc/net/tcp'),
      ...parseProcNetTcp('/proc/net/tcp6')
    ];
  }
}

function guessCategory(name, image, processName, port) {
  const text = `${name} ${image} ${processName}`.toLowerCase();
  if (
    /postgres|mysql|mariadb|mongo|redis|memcached|sqlite|clickhouse|elastic|qdrant|chroma/.test(text) ||
    [5432, 3306, 6379, 27017, 9200, 6333].includes(port)
  ) {
    return 'database';
  }
  if (/lm studio|ollama|vllm|sglang|whisper|ai|agent|llm|model|openclaw|comfy/.test(text) || [1234, 11434].includes(port)) {
    return 'ai';
  }
  if (/flutter|expo|metro|android|mobile|apk/.test(text)) {
    return 'mobile';
  }
  if (/frontend|web|vite|next|nuxt|react|vue|angular|svelte/.test(text) || [3000, 3001, 5173, 4200].includes(port)) {
    return 'frontend';
  }
  if (/api|backend|server|fastapi|uvicorn|flask|django|express|nest|spring|go/.test(text) || [8000, 8080, 5000, 4000].includes(port)) {
    return 'backend';
  }
  if (/docker|nginx|traefik|caddy|proxy|grafana|prometheus/.test(text)) {
    return 'docker';
  }
  return 'tool';
}

function extractPathFromCommandLine(cmd) {
  if (!cmd) return '';
  const matches = cmd.match(/[A-Za-z]:\\[^"'\r\n]+/g) || [];
  for (const m of matches) {
    const clean = m.trim().replace(/[;,)]+$/, '');
    if (/\\(Program Files|Windows|System32|AppData\\(Local|Roaming))/i.test(clean)) {
      continue;
    }
    if (/\.(js|ts|py|mjs|cjs|json|yml|yaml|exe)$/i.test(clean)) {
      return path.dirname(clean);
    }
    return clean;
  }
  return '';
}

function inferProjectName(port, processName, commandLine, dockerInfo) {
  if (dockerInfo && dockerInfo.name) {
    return dockerInfo.name;
  }
  if (port === (Number(process.env.PORT) || 4950)) {
    return 'Port Registry (لوحة المنافذ)';
  }
  const detectedPath = extractPathFromCommandLine(commandLine);
  if (detectedPath) {
    const base = path.basename(detectedPath);
    if (base && !['bin', 'Scripts', 'dist', 'build', 'src'].includes(base.toLowerCase())) {
      return base;
    }
    const parent = path.basename(path.dirname(detectedPath));
    if (parent) return parent;
  }
  if (processName) {
    return processName.replace(/\.exe$/i, '');
  }
  return `Port ${port}`;
}

function inferProtocol(port, category) {
  if (category === 'database') return 'tcp';
  if (port === 443 || port === 8443) return 'https';
  return 'http';
}

function isSystemPortEntry(entry) {
  const proc = (entry.processName || '').toLowerCase();
  if (entry.docker) return false;
  if (entry.isSelf) return false;
  if (IS_WIN && (entry.pid === 0 || entry.pid === 4)) return true;
  if (SYSTEM_PROCESS_NAMES.has(proc)) return true;
  if ([135, 139, 445, 3389, 5040, 5357, 7680].includes(entry.port) && !entry.docker) {
    return true;
  }
  if (entry.port >= 49152 && !entry.docker) {
    return true;
  }
  if ((proc === 'com.docker.backend.exe' || proc === 'wslrelay.exe') && !entry.docker) {
    return true;
  }
  return false;
}

function choosePrimaryProcess(entries) {
  const sorted = [...entries].sort((a, b) => {
    const score = item => {
      const n = (item.processName || '').toLowerCase();
      if (!n) return 0;
      if (n === 'wslrelay.exe') return 1;
      if (n === 'com.docker.backend.exe') return 2;
      if (SYSTEM_PROCESS_NAMES.has(n)) return 1;
      return 10;
    };
    return score(b) - score(a);
  });
  return sorted[0];
}

async function scanLivePorts() {
  const [rawConnections, dockerResult] = await Promise.all([
    (IS_WIN ? scanWindowsTcpPorts() : scanLinuxTcpPorts()).catch(() => []),
    scanDockerContainers()
  ]);

  const byPort = new Map();
  for (const conn of rawConnections) {
    if (!conn || !conn.port) continue;
    if (!byPort.has(conn.port)) {
      byPort.set(conn.port, []);
    }
    byPort.get(conn.port).push(conn);
  }

  // Merge Docker published host ports even if running inside a bridge-mode container
  for (const [hostPort, dockerInfo] of dockerResult.byPort.entries()) {
    if (!byPort.has(hostPort)) {
      byPort.set(hostPort, [
        {
          port: hostPort,
          address: '0.0.0.0',
          pid: 0,
          processName: 'docker',
          executablePath: '',
          commandLine: ''
        }
      ]);
    }
  }

  const selfPort = Number(process.env.PORT) || 4950;
  const livePorts = [];
  for (const [port, entries] of byPort.entries()) {
    const primary = choosePrimaryProcess(entries);
    const addresses = Array.from(new Set(entries.map(e => e.address).filter(Boolean)));
    const pids = Array.from(new Set(entries.map(e => e.pid).filter(pid => Number.isInteger(pid) && pid > 0)));
    const dockerInfo = dockerResult.byPort.get(port) || null;
    const detectedPath = dockerInfo ? '' : extractPathFromCommandLine(primary.commandLine);
    const suggestedName = inferProjectName(port, primary.processName, primary.commandLine, dockerInfo);
    const suggestedCategory = guessCategory(
      suggestedName,
      dockerInfo ? dockerInfo.image : '',
      primary.processName || '',
      port
    );
    const suggestedProtocol = inferProtocol(port, suggestedCategory);

    const record = {
      port,
      addresses,
      pid: primary.pid || 0,
      pids,
      processName: primary.processName || (dockerInfo ? 'docker' : 'Unknown'),
      executablePath: primary.executablePath || '',
      commandLine: primary.commandLine || '',
      detectedPath,
      source: dockerInfo ? 'docker' : 'local',
      docker: dockerInfo
        ? {
            id: dockerInfo.id,
            name: dockerInfo.name,
            image: dockerInfo.image,
            status: dockerInfo.status
          }
        : null,
      suggestedName,
      suggestedCategory,
      suggestedProtocol,
      isSelf: port === selfPort && (pids.includes(process.pid) || (!IS_WIN && !dockerInfo))
    };
    record.isSystem = isSystemPortEntry(record);
    livePorts.push(record);
  }

  livePorts.sort((a, b) => a.port - b.port);

  return {
    scannedAt: new Date().toISOString(),
    platform: process.platform,
    dockerAvailable: dockerResult.available,
    dockerContainersCount: dockerResult.containers.length,
    livePorts
  };
}

function probeSingleTcp(host, port, timeoutMs = 650) {
  return new Promise(resolve => {
    const socket = new net.Socket();
    let settled = false;
    const finish = (reachable) => {
      if (settled) return;
      settled = true;
      try { socket.destroy(); } catch (_) {}
      resolve(reachable);
    };
    socket.setTimeout(timeoutMs);
    socket.once('connect', () => finish(true));
    socket.once('timeout', () => finish(false));
    socket.once('error', () => finish(false));
    try {
      socket.connect(port, host);
    } catch (_) {
      finish(false);
    }
  });
}

async function probeRemoteTargets(targets, timeoutMs = 650) {
  // targets: Array<{ key, host, port }>
  const results = new Map();
  const unique = [];
  const seen = new Set();
  for (const t of targets) {
    if (!t.host || !t.port || seen.has(t.key)) continue;
    seen.add(t.key);
    unique.push(t);
  }
  const concurrency = 12;
  let index = 0;
  async function worker() {
    while (index < unique.length) {
      const current = unique[index++];
      const open = await probeSingleTcp(current.host, current.port, timeoutMs);
      results.set(current.key, open);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, unique.length) }, worker));
  return results;
}

async function killProcessByPid(pid) {
  const numPid = Number(pid);
  if (!Number.isInteger(numPid) || numPid <= 4) {
    throw new Error('لا يمكن إيقاف عملية النظام الأساسية');
  }
  if (numPid === process.pid) {
    throw new Error('لا يمكن إيقاف لوحة المنافذ نفسها من هنا');
  }

  if (IS_WIN) {
    const { stdout } = await execFileAsync(
      'powershell.exe',
      [
        '-NoProfile',
        '-NonInteractive',
        '-Command',
        `(Get-CimInstance Win32_Process -Filter "ProcessId=${numPid}" -ErrorAction SilentlyContinue).Name`
      ],
      5000
    );
    const procName = (stdout || '').trim().toLowerCase();
    if (!procName) {
      throw new Error('العملية غير موجودة أو تم إيقافها بالفعل');
    }
    if (PROTECTED_KILL_PROCESSES.has(procName)) {
      throw new Error(`العملية (${procName}) محمية ولا يمكن إيقافها مباشرة`);
    }
    await execFileAsync('taskkill', ['/PID', String(numPid), '/F'], 6000);
    return { killed: true, pid: numPid, processName: procName };
  }

  process.kill(numPid, 'SIGTERM');
  return { killed: true, pid: numPid, processName: String(numPid) };
}

async function stopDockerContainer(containerName) {
  const name = String(containerName || '').trim();
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(name)) {
    throw new Error('اسم حاوية Docker غير صالح');
  }
  if (!IS_WIN && fs.existsSync(DOCKER_SOCKET)) {
    try {
      await queryDockerSocket(`/containers/${encodeURIComponent(name)}/stop`, 'POST', 15000);
      return { stopped: true, container: name };
    } catch (err) {
      if (String(err.message).includes('read-only') || String(err.message).includes('403')) {
        throw new Error('صلاحية Docker socket للقراءة فقط (ro) داخل الحاوية');
      }
    }
  }
  await execFileAsync('docker', ['stop', name], 15000);
  return { stopped: true, container: name };
}

function suggestFreePort(startPort, endPort, reservedPortsSet, livePortsSet) {
  const start = Math.max(1024, Math.min(65000, Number(startPort) || 3000));
  const end = Math.max(start, Math.min(65535, Number(endPort) || Math.min(65535, start + 999)));
  for (let p = start; p <= end; p++) {
    if (!reservedPortsSet.has(p) && !livePortsSet.has(p)) {
      return p;
    }
  }
  return null;
}

module.exports = {
  scanLivePorts,
  probeRemoteTargets,
  killProcessByPid,
  stopDockerContainer,
  suggestFreePort
};
