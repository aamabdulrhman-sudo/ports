const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'registry.json');

const DEFAULT_SCAN_DIRS = process.env.SCAN_DIRS
  ? process.env.SCAN_DIRS.split(',').map(s => s.trim()).filter(Boolean)
  : [path.resolve(__dirname, '..', '..')];

const DEFAULT_LOCAL_DEVICE_ID = 'device-local';

const VALID_CATEGORIES = new Set([
  'frontend',
  'backend',
  'ai',
  'database',
  'docker',
  'mobile',
  'tool',
  'other'
]);

const VALID_PROTOCOLS = new Set(['http', 'https', 'tcp', 'ws', 'wss']);

const VALID_DEVICE_TYPES = new Set([
  'local',
  'server',
  'laptop',
  'vps',
  'docker-host',
  'other'
]);

const DEVICE_COLORS = ['#6366f1', '#10b981', '#06b6d4', '#f59e0b', '#a855f7', '#ec4899', '#3b82f6'];

function detectOsLabel() {
  if (process.platform === 'win32') return 'Windows';
  if (process.platform === 'darwin') return 'macOS';
  if (process.platform === 'linux') return 'Linux';
  return process.platform;
}

function createDefaultLocalDevice() {
  const now = new Date().toISOString();
  const hostName = process.env.LOCAL_DEVICE_NAME || os.hostname() || 'الجهاز المحلي';
  return {
    id: DEFAULT_LOCAL_DEVICE_ID,
    name: hostName,
    host: 'localhost',
    type: 'local',
    os: detectOsLabel(),
    isLocal: true,
    color: '#6366f1',
    notes: 'الجهاز الحالي المشغّل للوحة المنافذ',
    createdAt: now,
    updatedAt: now
  };
}

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const now = new Date().toISOString();
    const initial = {
      version: 2,
      updatedAt: now,
      settings: {
        scanDirs: DEFAULT_SCAN_DIRS,
        selfPort: Number(process.env.PORT) || 4950,
        probeRemoteDevices: true
      },
      devices: [createDefaultLocalDevice()],
      projects: [
        {
          id: 'self-port-registry',
          deviceId: DEFAULT_LOCAL_DEVICE_ID,
          name: 'Port Registry (لوحة المنافذ)',
          port: Number(process.env.PORT) || 4950,
          protocol: 'http',
          host: 'localhost',
          category: 'tool',
          path: path.resolve(__dirname, '..'),
          command: 'node server.js',
          source: 'local',
          notes: 'لوحة إدارة المشاريع والمنافذ المحجوزة',
          createdAt: now,
          updatedAt: now
        }
      ]
    };
    saveStore(initial);
  }
}

function migrateStore(parsed) {
  let changed = false;

  if (!parsed.settings || typeof parsed.settings !== 'object') {
    parsed.settings = { scanDirs: DEFAULT_SCAN_DIRS, probeRemoteDevices: true };
    changed = true;
  }
  if (!Array.isArray(parsed.settings.scanDirs)) {
    parsed.settings.scanDirs = DEFAULT_SCAN_DIRS;
    changed = true;
  }
  if (typeof parsed.settings.probeRemoteDevices !== 'boolean') {
    parsed.settings.probeRemoteDevices = true;
    changed = true;
  }

  if (!Array.isArray(parsed.devices) || parsed.devices.length === 0) {
    parsed.devices = [createDefaultLocalDevice()];
    changed = true;
  }

  // Ensure at least one device exists and valid IDs map
  const deviceIds = new Set(parsed.devices.map(d => d.id));
  const localDevice = parsed.devices.find(d => d.isLocal) || parsed.devices[0];

  if (!Array.isArray(parsed.projects)) {
    parsed.projects = [];
    changed = true;
  }

  for (const p of parsed.projects) {
    if (!p.deviceId || !deviceIds.has(p.deviceId)) {
      p.deviceId = localDevice.id;
      changed = true;
    }
  }

  if ((parsed.version || 1) < 2) {
    parsed.version = 2;
    changed = true;
  }

  return { data: parsed, changed };
}

function loadStore() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    const { data, changed } = migrateStore(parsed);
    if (changed) {
      saveStore(data);
    }
    return data;
  } catch (_) {
    const backup = `${DATA_FILE}.corrupt.${Date.now()}.bak`;
    try {
      fs.copyFileSync(DATA_FILE, backup);
    } catch (__) {}
    const fallback = {
      version: 2,
      updatedAt: new Date().toISOString(),
      settings: { scanDirs: DEFAULT_SCAN_DIRS, probeRemoteDevices: true },
      devices: [createDefaultLocalDevice()],
      projects: []
    };
    saveStore(fallback);
    return fallback;
  }
}

function saveStore(data) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  data.updatedAt = new Date().toISOString();
  const tempFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempFile, DATA_FILE);
  return data;
}

function getLocalDevice(storeData) {
  return storeData.devices.find(d => d.isLocal) || storeData.devices[0];
}

function normalizeDeviceInput(input, existing = null, deviceCount = 0) {
  const name = String(input.name || '').trim();
  if (!name) {
    throw new Error('اسم الجهاز مطلوب');
  }
  const type = VALID_DEVICE_TYPES.has(String(input.type || '').toLowerCase())
    ? String(input.type).toLowerCase()
    : (existing ? existing.type : 'server');

  const isLocal = typeof input.isLocal === 'boolean'
    ? input.isLocal
    : (existing ? Boolean(existing.isLocal) : false);

  const host = String(input.host ?? existing?.host ?? (isLocal ? 'localhost' : '')).trim() || (isLocal ? 'localhost' : '');
  const osLabel = String(input.os ?? existing?.os ?? 'Linux').trim() || 'Linux';
  const color = String(input.color ?? existing?.color ?? DEVICE_COLORS[deviceCount % DEVICE_COLORS.length]).trim();
  const now = new Date().toISOString();

  return {
    id: existing ? existing.id : (input.id && /^[a-zA-Z0-9_-]+$/.test(String(input.id)) ? String(input.id) : `dev-${crypto.randomUUID().slice(0, 8)}`),
    name,
    host,
    type,
    os: osLabel,
    isLocal,
    color,
    notes: String(input.notes ?? existing?.notes ?? '').trim(),
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now
  };
}

function listDevices() {
  return loadStore().devices;
}

function addDevice(input) {
  const store = loadStore();
  const device = normalizeDeviceInput(input, null, store.devices.length);
  if (device.isLocal) {
    store.devices.forEach(d => { d.isLocal = false; });
  }
  store.devices.push(device);
  saveStore(store);
  return device;
}

function updateDevice(id, input) {
  const store = loadStore();
  const idx = store.devices.findIndex(d => d.id === id);
  if (idx === -1) {
    throw new Error('الجهاز غير موجود');
  }
  const updated = normalizeDeviceInput(input, store.devices[idx], store.devices.length);
  if (updated.isLocal) {
    store.devices.forEach(d => { d.isLocal = false; });
  }
  store.devices[idx] = updated;
  saveStore(store);
  return updated;
}

function deleteDevice(id, options = {}) {
  const store = loadStore();
  if (store.devices.length <= 1) {
    throw new Error('لا يمكن حذف آخر جهاز في النظام');
  }
  const idx = store.devices.findIndex(d => d.id === id);
  if (idx === -1) {
    throw new Error('الجهاز غير موجود');
  }
  const [removed] = store.devices.splice(idx, 1);
  const fallbackDevice = store.devices.find(d => d.id === options.reassignToDeviceId)
    || getLocalDevice(store);

  if (options.deleteProjects) {
    store.projects = store.projects.filter(p => p.deviceId !== id);
  } else {
    store.projects.forEach(p => {
      if (p.deviceId === id) {
        p.deviceId = fallbackDevice.id;
        p.updatedAt = new Date().toISOString();
      }
    });
  }

  if (removed.isLocal && !store.devices.some(d => d.isLocal)) {
    store.devices[0].isLocal = true;
  }

  saveStore(store);
  return { deleted: removed, reassignedTo: options.deleteProjects ? null : fallbackDevice.id };
}

function normalizeProjectInput(input, storeData, existing = null) {
  const port = Number(input.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('رقم المنفذ يجب أن يكون بين 1 و 65535');
  }
  const name = String(input.name || '').trim();
  if (!name) {
    throw new Error('اسم المشروع مطلوب');
  }

  const localDev = getLocalDevice(storeData);
  const requestedDeviceId = String(input.deviceId || existing?.deviceId || localDev.id).trim();
  const targetDevice = storeData.devices.find(d => d.id === requestedDeviceId) || localDev;

  const category = VALID_CATEGORIES.has(String(input.category || '').toLowerCase())
    ? String(input.category).toLowerCase()
    : (existing ? existing.category : 'other');

  const protocol = VALID_PROTOCOLS.has(String(input.protocol || '').toLowerCase())
    ? String(input.protocol).toLowerCase()
    : (existing ? existing.protocol : 'http');

  const now = new Date().toISOString();
  const defaultHost = targetDevice.host || 'localhost';

  return {
    id: existing ? existing.id : crypto.randomUUID(),
    deviceId: targetDevice.id,
    name,
    port,
    protocol,
    host: String(input.host ?? existing?.host ?? defaultHost).trim() || defaultHost,
    category,
    path: String(input.path ?? existing?.path ?? '').trim(),
    command: String(input.command ?? existing?.command ?? '').trim(),
    source: String(input.source ?? existing?.source ?? 'local').trim() || 'local',
    expectedProcess: String(input.expectedProcess ?? existing?.expectedProcess ?? '').trim(),
    notes: String(input.notes ?? existing?.notes ?? '').trim(),
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now
  };
}

function listProjects() {
  return loadStore().projects;
}

function addProject(input) {
  const store = loadStore();
  const project = normalizeProjectInput(input, store);
  store.projects.push(project);
  saveStore(store);
  return project;
}

function addManyProjects(inputs) {
  const store = loadStore();
  const added = [];
  const existingDevicePorts = new Set(store.projects.map(p => `${p.deviceId}:${p.port}`));
  for (const input of inputs) {
    try {
      const normalized = normalizeProjectInput(input, store);
      const key = `${normalized.deviceId}:${normalized.port}`;
      if (input.skipIfPortExists && existingDevicePorts.has(key)) {
        continue;
      }
      store.projects.push(normalized);
      existingDevicePorts.add(key);
      added.push(normalized);
    } catch (_) {}
  }
  saveStore(store);
  return added;
}

function updateProject(id, input) {
  const store = loadStore();
  const idx = store.projects.findIndex(p => p.id === id);
  if (idx === -1) {
    throw new Error('المشروع غير موجود');
  }
  const updated = normalizeProjectInput(input, store, store.projects[idx]);
  store.projects[idx] = updated;
  saveStore(store);
  return updated;
}

function deleteProject(id) {
  const store = loadStore();
  const idx = store.projects.findIndex(p => p.id === id);
  if (idx === -1) {
    throw new Error('المشروع غير موجود');
  }
  const [removed] = store.projects.splice(idx, 1);
  saveStore(store);
  return removed;
}

function importData(payload, mode = 'merge') {
  const store = loadStore();
  const incomingDevices = Array.isArray(payload?.devices) ? payload.devices : [];
  const incomingProjects = Array.isArray(payload)
    ? payload
    : (Array.isArray(payload?.projects) ? payload.projects : null);

  if (!incomingProjects) {
    throw new Error('صيغة البيانات غير صحيحة');
  }

  if (mode === 'replace') {
    const nextDevices = [];
    for (const d of incomingDevices) {
      try {
        nextDevices.push(normalizeDeviceInput(d, null, nextDevices.length));
      } catch (_) {}
    }
    store.devices = nextDevices.length > 0 ? nextDevices : [createDefaultLocalDevice()];
    if (!store.devices.some(d => d.isLocal)) {
      store.devices[0].isLocal = true;
    }
    const nextProjects = [];
    for (const item of incomingProjects) {
      try {
        nextProjects.push(normalizeProjectInput(item, store));
      } catch (_) {}
    }
    store.projects = nextProjects;
    saveStore(store);
    return { count: nextProjects.length, devicesCount: store.devices.length, mode };
  }

  // Merge mode: merge devices by id or name+host first
  let addedDevices = 0;
  for (const d of incomingDevices) {
    try {
      const exists = store.devices.some(
        cur => cur.id === d.id || (cur.name.toLowerCase() === String(d.name || '').trim().toLowerCase())
      );
      if (!exists) {
        const normalized = normalizeDeviceInput({ ...d, isLocal: false }, null, store.devices.length);
        store.devices.push(normalized);
        addedDevices++;
      }
    } catch (_) {}
  }

  const existingKeys = new Set(
    store.projects.map(p => `${p.deviceId}:${p.port}:${p.name.toLowerCase()}`)
  );
  let addedProjects = 0;
  for (const item of incomingProjects) {
    try {
      const normalized = normalizeProjectInput(item, store);
      const key = `${normalized.deviceId}:${normalized.port}:${normalized.name.toLowerCase()}`;
      if (!existingKeys.has(key)) {
        store.projects.push(normalized);
        existingKeys.add(key);
        addedProjects++;
      }
    } catch (_) {}
  }
  saveStore(store);
  return { count: addedProjects, devicesCount: addedDevices, mode };
}

function getSettings() {
  return loadStore().settings;
}

function updateSettings(partial) {
  const store = loadStore();
  if (Array.isArray(partial.scanDirs)) {
    store.settings.scanDirs = partial.scanDirs
      .map(d => String(d).trim())
      .filter(Boolean);
  }
  if (typeof partial.probeRemoteDevices === 'boolean') {
    store.settings.probeRemoteDevices = partial.probeRemoteDevices;
  }
  saveStore(store);
  return store.settings;
}

module.exports = {
  DATA_FILE,
  loadStore,
  getLocalDevice,
  listDevices,
  addDevice,
  updateDevice,
  deleteDevice,
  listProjects,
  addProject,
  addManyProjects,
  updateProject,
  deleteProject,
  importData,
  getSettings,
  updateSettings
};
