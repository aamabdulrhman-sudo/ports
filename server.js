const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const { execFile } = require('child_process');

const store = require('./lib/store');
const scanner = require('./lib/liveScanner');
const discovery = require('./lib/projectDiscovery');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 4950;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', chunk => {
      total += chunk.length;
      if (total > 5 * 1024 * 1024) {
        reject(new Error('حجم الطلب كبير جداً'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (_) {
        reject(new Error('بيانات JSON غير صالحة'));
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  let relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(PUBLIC_DIR, safePath);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  });
}

function isLocalhostHost(host) {
  const h = String(host || '').trim().toLowerCase();
  return !h || h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '0.0.0.0';
}

async function buildOverview() {
  const data = store.loadStore();
  const localDevice = store.getLocalDevice(data);
  const deviceById = new Map(data.devices.map(d => [d.id, d]));

  // Prepare remote probe targets for non-local devices
  const remoteTargets = [];
  if (data.settings.probeRemoteDevices !== false) {
    for (const p of data.projects) {
      const dev = deviceById.get(p.deviceId);
      if (dev && !dev.isLocal) {
        const probeHost = !isLocalhostHost(p.host) ? p.host : dev.host;
        if (probeHost && !isLocalhostHost(probeHost)) {
          remoteTargets.push({
            key: `${probeHost}:${p.port}`,
            host: probeHost,
            port: p.port
          });
        }
      }
    }
  }

  const [scan, remoteResults] = await Promise.all([
    scanner.scanLivePorts(),
    remoteTargets.length > 0 ? scanner.probeRemoteTargets(remoteTargets) : Promise.resolve(new Map())
  ]);

  const liveByPort = new Map();
  for (const lp of scan.livePorts) {
    liveByPort.set(lp.port, lp);
  }

  // Count duplicate reservations PER (deviceId, port)
  const reservedCounts = new Map();
  for (const p of data.projects) {
    const key = `${p.deviceId}:${p.port}`;
    reservedCounts.set(key, (reservedCounts.get(key) || 0) + 1);
  }

  const enrichedProjects = data.projects.map(project => {
    const device = deviceById.get(project.deviceId) || localDevice;
    const isOnLocal = Boolean(device?.isLocal);
    const live = isOnLocal ? (liveByPort.get(project.port) || null) : null;

    let remoteReachable = null;
    if (!isOnLocal) {
      const probeHost = !isLocalhostHost(project.host) ? project.host : (device?.host || '');
      if (probeHost && !isLocalhostHost(probeHost)) {
        const key = `${probeHost}:${project.port}`;
        if (remoteResults.has(key)) {
          remoteReachable = remoteResults.get(key);
        }
      }
    }

    const dupKey = `${project.deviceId}:${project.port}`;
    const isDuplicate = (reservedCounts.get(dupKey) || 0) > 1;

    let status = 'stopped';
    let conflictReason = null;

    if (isOnLocal) {
      status = live ? 'running' : 'stopped';
    } else if (remoteReachable === true) {
      status = 'running';
    } else if (remoteReachable === false) {
      status = 'stopped';
    } else {
      status = 'unknown';
    }

    if (isDuplicate) {
      status = 'conflict';
      conflictReason = 'duplicate_reservation';
    } else if (isOnLocal && live && project.expectedProcess) {
      const expected = project.expectedProcess.toLowerCase();
      const actualProc = (live.processName || '').toLowerCase();
      const actualDocker = (live.docker?.name || '').toLowerCase();
      if (!actualProc.includes(expected) && !actualDocker.includes(expected)) {
        status = 'conflict';
        conflictReason = 'process_mismatch';
      }
    }

    return {
      ...project,
      deviceName: device?.name || '',
      deviceHost: device?.host || '',
      deviceColor: device?.color || '#6366f1',
      deviceIsLocal: isOnLocal,
      status,
      isDuplicate,
      conflictReason,
      live,
      remoteReachable
    };
  });

  // Enrich devices with per-device stats
  const enrichedDevices = data.devices.map(dev => {
    const devProjects = enrichedProjects.filter(p => p.deviceId === dev.id);
    return {
      ...dev,
      projectCount: devProjects.length,
      runningCount: devProjects.filter(p => p.status === 'running' || (p.status === 'conflict' && (p.live || p.remoteReachable))).length,
      conflictCount: devProjects.filter(p => p.status === 'conflict').length
    };
  });

  // Map local reserved ports to live OS ports
  const localReservedByPort = new Map();
  for (const p of enrichedProjects) {
    if (!p.deviceIsLocal) continue;
    if (!localReservedByPort.has(p.port)) localReservedByPort.set(p.port, []);
    localReservedByPort.get(p.port).push({ id: p.id, name: p.name, category: p.category });
  }

  const enrichedLivePorts = scan.livePorts.map(lp => {
    const matched = localReservedByPort.get(lp.port) || [];
    return {
      ...lp,
      registered: matched.length > 0,
      registeredProjects: matched
    };
  });

  const nonSystemLive = enrichedLivePorts.filter(lp => !lp.isSystem);
  const stats = {
    totalDevices: enrichedDevices.length,
    totalReserved: enrichedProjects.length,
    runningReserved: enrichedProjects.filter(p => p.status === 'running' || (p.status === 'conflict' && (p.live || p.remoteReachable))).length,
    stoppedReserved: enrichedProjects.filter(p => p.status === 'stopped' || p.status === 'unknown').length,
    conflicts: enrichedProjects.filter(p => p.status === 'conflict').length,
    liveTotal: nonSystemLive.length,
    liveAllIncludingSystem: enrichedLivePorts.length,
    unregisteredLive: nonSystemLive.filter(lp => !lp.registered).length
  };

  return {
    scannedAt: scan.scannedAt,
    platform: scan.platform,
    dockerAvailable: scan.dockerAvailable,
    dockerContainersCount: scan.dockerContainersCount,
    selfPort: PORT,
    localDeviceId: localDevice.id,
    dataFile: store.DATA_FILE,
    settings: data.settings,
    stats,
    devices: enrichedDevices,
    projects: enrichedProjects,
    livePorts: enrichedLivePorts
  };
}

async function handleApi(req, res, urlObj) {
  const method = req.method;
  const pathname = urlObj.pathname;

  try {
    if (method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, status: 'healthy', port: PORT, uptime: process.uptime() });
    }

    if (method === 'GET' && pathname === '/api/overview') {
      const overview = await buildOverview();
      return sendJson(res, 200, overview);
    }

    // Devices endpoints
    if (method === 'GET' && pathname === '/api/devices') {
      return sendJson(res, 200, { devices: store.listDevices() });
    }

    if (method === 'POST' && pathname === '/api/devices') {
      const body = await readJsonBody(req);
      const created = store.addDevice(body);
      return sendJson(res, 201, { device: created });
    }

    const deviceIdMatch = pathname.match(/^\/api\/devices\/([^/]+)$/);
    if (deviceIdMatch) {
      const id = decodeURIComponent(deviceIdMatch[1]);
      if (method === 'PUT') {
        const body = await readJsonBody(req);
        const updated = store.updateDevice(id, body);
        return sendJson(res, 200, { device: updated });
      }
      if (method === 'DELETE') {
        const deleteProjects = urlObj.searchParams.get('deleteProjects') === 'true';
        const reassignToDeviceId = urlObj.searchParams.get('reassignTo') || undefined;
        const result = store.deleteDevice(id, { deleteProjects, reassignToDeviceId });
        return sendJson(res, 200, result);
      }
    }

    // Projects endpoints
    if (method === 'POST' && pathname === '/api/projects') {
      const body = await readJsonBody(req);
      const created = store.addProject(body);
      return sendJson(res, 201, { project: created });
    }

    if (method === 'POST' && pathname === '/api/projects/bulk') {
      const body = await readJsonBody(req);
      const items = Array.isArray(body.projects) ? body.projects : [];
      const added = store.addManyProjects(items);
      return sendJson(res, 201, { added, count: added.length });
    }

    const projectIdMatch = pathname.match(/^\/api\/projects\/([^/]+)$/);
    if (projectIdMatch) {
      const id = decodeURIComponent(projectIdMatch[1]);
      if (method === 'PUT') {
        const body = await readJsonBody(req);
        const updated = store.updateProject(id, body);
        return sendJson(res, 200, { project: updated });
      }
      if (method === 'DELETE') {
        const removed = store.deleteProject(id);
        return sendJson(res, 200, { deleted: removed });
      }
    }

    if (method === 'POST' && pathname === '/api/import') {
      const body = await readJsonBody(req);
      const mode = body.mode === 'replace' ? 'replace' : 'merge';
      const result = store.importData(body, mode);
      return sendJson(res, 200, result);
    }

    if (method === 'GET' && pathname === '/api/suggest-port') {
      const start = Number(urlObj.searchParams.get('start')) || 3000;
      const end = Number(urlObj.searchParams.get('end')) || Math.min(65535, start + 999);
      const data = store.loadStore();
      const localDev = store.getLocalDevice(data);
      const targetDeviceId = urlObj.searchParams.get('deviceId') || localDev.id;
      const targetDevice = data.devices.find(d => d.id === targetDeviceId) || localDev;

      const reservedSet = new Set(
        data.projects.filter(p => p.deviceId === targetDevice.id).map(p => p.port)
      );
      let liveSet = new Set();
      if (targetDevice.isLocal) {
        const scan = await scanner.scanLivePorts();
        liveSet = new Set(scan.livePorts.map(lp => lp.port));
      }
      const suggested = scanner.suggestFreePort(start, end, reservedSet, liveSet);
      return sendJson(res, 200, { port: suggested, start, end, deviceId: targetDevice.id });
    }

    if (method === 'GET' && pathname === '/api/discover') {
      const data = store.loadStore();
      const localDev = store.getLocalDevice(data);
      const customDir = urlObj.searchParams.get('dir');
      const dirs = customDir ? [customDir] : data.settings.scanDirs;
      const found = discovery.discoverProjects(dirs);
      const existingPorts = new Set(
        data.projects.filter(p => p.deviceId === localDev.id).map(p => p.port)
      );
      const items = found.map(proj => ({
        ...proj,
        ports: proj.ports.map(p => ({
          ...p,
          alreadyReserved: existingPorts.has(p.port)
        }))
      }));
      return sendJson(res, 200, { dirs, deviceId: localDev.id, discovered: items });
    }

    if (method === 'GET' && pathname === '/api/settings') {
      return sendJson(res, 200, { settings: store.getSettings() });
    }

    if (method === 'PUT' && pathname === '/api/settings') {
      const body = await readJsonBody(req);
      const updated = store.updateSettings(body);
      return sendJson(res, 200, { settings: updated });
    }

    if (method === 'POST' && pathname === '/api/actions/kill') {
      const body = await readJsonBody(req);
      const result = await scanner.killProcessByPid(body.pid);
      return sendJson(res, 200, result);
    }

    if (method === 'POST' && pathname === '/api/actions/docker-stop') {
      const body = await readJsonBody(req);
      const result = await scanner.stopDockerContainer(body.container);
      return sendJson(res, 200, result);
    }

    if (method === 'POST' && pathname === '/api/actions/open-folder') {
      if (process.platform !== 'win32') {
        return sendJson(res, 400, { error: 'فتح المجلد مباشرة متاح فقط عند التشغيل على Windows المحلي' });
      }
      const body = await readJsonBody(req);
      const target = String(body.path || '').trim();
      if (!target || !fs.existsSync(target)) {
        return sendJson(res, 400, { error: 'المسار غير موجود على الجهاز' });
      }
      const stat = fs.statSync(target);
      const dirToOpen = stat.isDirectory() ? target : path.dirname(target);
      execFile('explorer.exe', [dirToOpen], { windowsHide: true }, () => {});
      return sendJson(res, 200, { opened: dirToOpen });
    }

    return sendJson(res, 404, { error: 'Endpoint not found' });
  } catch (err) {
    return sendJson(res, 400, { error: err.message || 'حدث خطأ غير متوقع' });
  }
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
  if (urlObj.pathname.startsWith('/api/')) {
    return handleApi(req, res, urlObj);
  }
  return serveStatic(req, res, urlObj.pathname);
});

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n[Port Registry] المنفذ ${PORT} مستخدم بالفعل. يمكنك تحديد منفذ آخر مثل: PORT=4951 node server.js\n`);
    process.exit(1);
  }
  console.error('[Port Registry] Server error:', err);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`\n================================================`);
  console.log(`  Port Registry | لوحة المشاريع والمنافذ المحجوزة`);
  console.log(`  URL: http://${HOST}:${PORT}`);
  console.log(`  Data: ${store.DATA_FILE}`);
  console.log(`================================================\n`);
});
