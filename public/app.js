(() => {
  const I18N = {
    ar: {
      appTitle: 'منافذ — جدول المشاريع والأجهزة والمنافذ',
      addProject: 'إضافة مشروع / منفذ',
      editProject: 'تعديل المشروع / المنفذ',
      addDevice: 'إضافة جهاز',
      editDevice: 'تعديل بيانات الجهاز',
      addDeviceShort: '+ جهاز جديد',
      allDevices: 'كل الأجهزة',
      localBadge: 'الجهاز الحالي',
      suggestPortBtn: 'اقترح منفذ فاضي',
      refresh: 'تحديث',
      autoRefreshOn: 'تلقائي: يعمل',
      autoRefreshOff: 'تلقائي: متوقف',
      exportImport: 'تصدير / استيراد ▾',
      copyMarkdown: 'نسخ كجدول Markdown',
      downloadCsv: 'تنزيل CSV (Excel)',
      downloadJson: 'تنزيل نسخة JSON',
      importJson: 'استيراد ملف JSON',
      statReserved: 'المنافذ المحجوزة',
      statReservedSub: 'إجمالي المشاريع بالجدول',
      statRunning: 'شغّال حالياً',
      statRunningSub: 'مشاريع محجوزة وتعمل الآن',
      statStopped: 'متوقف',
      statStoppedSub: 'محجوز وغير مشغّل حالياً',
      statUnregistered: 'شغّال غير مسجل',
      statUnregisteredSub: 'على الجهاز المحلي — اضغط لعرضها',
      statConflicts: 'تعارضات',
      statConflictsSub: 'منافذ مكررة على نفس الجهاز',
      tabRegistry: 'جدول المشاريع والمنافذ المحجوزة',
      tabDevices: 'الأجهزة والسيرفرات',
      tabLive: 'المنافذ الشغّالة محلياً (مباشر)',
      tabDiscover: 'اكتشاف من المجلدات',
      importAllUnregistered: 'استيراد الشغّال غير المسجل',
      reviewLivePorts: 'مراجعة المنافذ الشغّالة',
      searchRegistry: 'ابحث باسم المشروع، رقم المنفذ، اسم الجهاز، المسار، أو الملاحظات...',
      searchLive: 'ابحث بالمنفذ، اسم العملية، أو اسم حاوية Docker...',
      filterAll: 'الكل',
      filterRunning: 'شغّال',
      filterStopped: 'متوقف',
      filterConflict: 'تعارض',
      allCategories: 'كل التصنيفات',
      sortPortAsc: 'الترتيب: المنفذ (تصاعدي)',
      sortPortDesc: 'الترتيب: المنفذ (تنازلي)',
      sortStatus: 'الترتيب: الشغّال أولاً',
      sortName: 'الترتيب: الاسم',
      sortDevice: 'الترتيب: الجهاز',
      groupByDevice: 'تجميع حسب الجهاز',
      colStatus: 'الحالة',
      colPort: 'المنفذ',
      colDevice: 'الجهاز',
      colProject: 'المشروع',
      colCategory: 'التصنيف',
      colRuntime: 'العملية / الحاوية',
      colPathCmd: 'المسار / أمر التشغيل',
      colActions: 'إجراءات',
      colRegStatus: 'حالة التسجيل',
      colDetectedService: 'المشروع / الحاوية المكتشفة',
      colProcessPid: 'العملية / PID',
      colAddress: 'العنوان',
      colStack: 'التقنيات',
      colSourceFile: 'المصدر المكتشف',
      emptyRegistry: 'لا توجد مشاريع مطابقة للبحث الحالي.',
      emptyLive: 'لا توجد منافذ شغّالة مطابقة للفلتر.',
      unregisteredOnly: 'غير المسجلة فقط',
      showSystemPorts: 'إظهار منافذ النظام والخلفية',
      devicesTitle: 'إدارة الأجهزة والسيرفرات',
      devicesDesc: 'قسّم مشاريعك حسب الأجهزة (جهازك الشخصي، سيرفر الإنتاج، VPS، لابتوب آخر...). التعارضات تُحسب لكل جهاز بشكل مستقل، والأجهزة البعيدة ذات عنوان IP يتم فحص منافذها تلقائياً عبر الشبكة.',
      probeRemoteLabel: 'فحص حالة الأجهزة البعيدة (TCP)',
      discoverTitle: 'فحص مجلدات المشاريع تلقائياً',
      discoverDesc: 'يفحص ملفات docker-compose.yml و .env و package.json وملفات Python/Node لاكتشاف المنافذ المستخدمة في مشاريعك.',
      scanNow: 'فحص المجلدات الآن',
      addSelected: 'إضافة المحدد للجدول',
      scanDirsLabel: 'مجلدات المشاريع (مسار واحد في كل سطر):',
      saveDirs: 'حفظ المسارات',
      discoverPrompt: 'اضغط على "فحص المجلدات الآن" لاكتشاف المنافذ في مشاريعك المحفوظة.',
      labelDevice: 'الجهاز *',
      labelName: 'اسم المشروع *',
      labelPort: 'رقم المنفذ *',
      suggestShort: 'اقترح',
      labelCategory: 'التصنيف',
      labelProtocol: 'البروتوكول',
      labelHost: 'العنوان (Host / IP)',
      labelPath: 'مسار مجلد المشروع (اختياري)',
      labelCommand: 'أمر التشغيل (اختياري)',
      labelSource: 'بيئة التشغيل',
      labelExpectedProc: 'العملية المتوقعة (اختياري)',
      labelNotes: 'ملاحظات',
      devLabelName: 'اسم الجهاز *',
      devLabelHost: 'عنوان IP أو Hostname',
      devLabelType: 'نوع الجهاز',
      devLabelOs: 'نظام التشغيل',
      devLabelColor: 'لون التمييز',
      devLabelIsLocal: 'هذا هو الجهاز الحالي الذي تعمل عليه اللوحة (للفحص المباشر)',
      cancel: 'إلغاء',
      save: 'حفظ',
      suggestModalTitle: 'اقتراح منفذ فاضي ومتاح',
      suggestModalDesc: 'اختر النطاق المناسب وسنجد لك أول منفذ غير محجوز على هذا الجهاز.',
      findFreePort: 'ابحث',
      availablePortLabel: 'المنفذ المتاح:',
      copy: 'نسخ',
      reserveThisPort: '+ حجز هذا المنفذ',
      statusRunning: 'شغّال',
      statusStopped: 'متوقف',
      statusUnknown: 'بدون IP',
      statusConflictDup: 'تعارض (مكرر)',
      statusConflictProc: 'تعارض عملية',
      remoteReachable: 'متصل عبر الشبكة',
      remoteUnreachable: 'غير متصل (TCP)',
      registered: 'مسجّل',
      unregistered: 'غير مسجّل',
      alreadyReserved: 'محجوز مسبقاً',
      newDiscovery: 'جديد',
      registerBtn: '+ حجز في الجدول',
      viewProjects: 'عرض المشاريع',
      addProjectHere: '+ مشروع هنا',
      projectsLabel: 'المشاريع',
      runningLabel: 'شغّال',
      conflictsLabel: 'تعارضات',
      edit: 'تعديل',
      delete: 'حذف',
      stop: 'إيقاف',
      openFolder: 'فتح المجلد',
      copied: 'تم النسخ',
      lastScanPrefix: 'آخر فحص:',
      onboardingTitle: (n) => `تم اكتشاف ${n} منافذ شغّالة على جهازك المحلي وغير مسجلة بعد في الجدول`,
      onboardingSub: 'يمكنك تسجيلها دفعة واحدة لتكوين جدولك فوراً أو مراجعتها واحداً تلو الآخر.',
      confirmDelete: (name, port) => `هل تريد حذف المشروع "${name}" (المنفذ ${port}) من الجدول؟`,
      confirmDeleteDevice: (name, count) =>
        count > 0
          ? `الجهاز "${name}" يحتوي على ${count} مشاريع. سيتم نقل مشاريعه للجهاز المحلي عند الحذف. هل تريد المتابعة؟`
          : `هل تريد حذف الجهاز "${name}"؟`,
      confirmKill: (proc, pid, port) => `هل أنت متأكد من إيقاف العملية ${proc} (PID: ${pid}) على المنفذ ${port}؟`,
      confirmDockerStop: (name, port) => `هل تريد إيقاف حاوية Docker "${name}" (المنفذ ${port})؟`,
      portBusyHint: (who) => `تنبيه: هذا المنفذ قيد التشغيل حالياً محلياً بواسطة (${who})`,
      portDupHint: (who) => `تنبيه: هذا المنفذ محجوز مسبقاً على نفس الجهاز لمشروع (${who})`,
      portFreeHint: 'هذا المنفذ متاح وغير محجوز على هذا الجهاز.'
    },
    en: {
      appTitle: 'Port Registry — Multi-Device Projects & Ports',
      addProject: 'Add Project / Port',
      editProject: 'Edit Project / Port',
      addDevice: 'Add Device',
      editDevice: 'Edit Device',
      addDeviceShort: '+ New Device',
      allDevices: 'All Devices',
      localBadge: 'Local Host',
      suggestPortBtn: 'Suggest Free Port',
      refresh: 'Refresh',
      autoRefreshOn: 'Auto: ON',
      autoRefreshOff: 'Auto: OFF',
      exportImport: 'Export / Import ▾',
      copyMarkdown: 'Copy Markdown Table',
      downloadCsv: 'Download CSV (Excel)',
      downloadJson: 'Download JSON Backup',
      importJson: 'Import JSON File',
      statReserved: 'Reserved Ports',
      statReservedSub: 'Total projects in view',
      statRunning: 'Running Now',
      statRunningSub: 'Reserved & currently active',
      statStopped: 'Stopped',
      statStoppedSub: 'Reserved & currently idle',
      statUnregistered: 'Unregistered Live',
      statUnregisteredSub: 'On local host — click to review',
      statConflicts: 'Conflicts',
      statConflictsSub: 'Duplicate ports on same device',
      tabRegistry: 'Projects & Reserved Ports',
      tabDevices: 'Devices & Servers',
      tabLive: 'Local Live Ports',
      tabDiscover: 'Discover From Folders',
      importAllUnregistered: 'Import All Unregistered Live',
      reviewLivePorts: 'Review Live Ports',
      searchRegistry: 'Search by project, port, device, path, or notes...',
      searchLive: 'Search by port, process name, or Docker container...',
      filterAll: 'All',
      filterRunning: 'Running',
      filterStopped: 'Stopped',
      filterConflict: 'Conflicts',
      allCategories: 'All Categories',
      sortPortAsc: 'Sort: Port (Asc)',
      sortPortDesc: 'Sort: Port (Desc)',
      sortStatus: 'Sort: Running First',
      sortName: 'Sort: Name',
      sortDevice: 'Sort: Device',
      groupByDevice: 'Group by Device',
      colStatus: 'Status',
      colPort: 'Port',
      colDevice: 'Device',
      colProject: 'Project',
      colCategory: 'Category',
      colRuntime: 'Process / Container',
      colPathCmd: 'Path / Start Command',
      colActions: 'Actions',
      colRegStatus: 'Registry',
      colDetectedService: 'Detected Service / Container',
      colProcessPid: 'Process / PID',
      colAddress: 'Address',
      colStack: 'Stack',
      colSourceFile: 'Detected In',
      emptyRegistry: 'No projects match the current filter.',
      emptyLive: 'No live listening ports match the filter.',
      unregisteredOnly: 'Unregistered only',
      showSystemPorts: 'Show System / Background ports',
      devicesTitle: 'Manage Devices & Servers',
      devicesDesc: 'Organize your projects across machines (workstation, production server, VPS, laptops). Port conflicts are scoped per device, and remote devices with an IP/hostname are automatically TCP-probed.',
      probeRemoteLabel: 'Probe Remote Devices (TCP)',
      discoverTitle: 'Auto-Discover Projects From Folders',
      discoverDesc: 'Scans docker-compose.yml, .env, package.json, and Python/Node entry files to detect configured ports.',
      scanNow: 'Scan Folders Now',
      addSelected: 'Add Selected to Registry',
      scanDirsLabel: 'Project root directories (one path per line):',
      saveDirs: 'Save Paths',
      discoverPrompt: 'Click "Scan Folders Now" to discover ports across your local project folders.',
      labelDevice: 'Device *',
      labelName: 'Project Name *',
      labelPort: 'Port Number *',
      suggestShort: 'Suggest',
      labelCategory: 'Category',
      labelProtocol: 'Protocol',
      labelHost: 'Host / IP',
      labelPath: 'Project Folder Path (optional)',
      labelCommand: 'Start Command (optional)',
      labelSource: 'Runtime Source',
      labelExpectedProc: 'Expected Process (optional)',
      labelNotes: 'Notes',
      devLabelName: 'Device Name *',
      devLabelHost: 'IP Address or Hostname',
      devLabelType: 'Device Type',
      devLabelOs: 'Operating System',
      devLabelColor: 'Accent Color',
      devLabelIsLocal: 'This is the current local host running Port Registry',
      cancel: 'Cancel',
      save: 'Save',
      suggestModalTitle: 'Suggest Available Port',
      suggestModalDesc: 'Pick a range to find the first free port on the selected device.',
      findFreePort: 'Find',
      availablePortLabel: 'Available Port:',
      copy: 'Copy',
      reserveThisPort: '+ Reserve This Port',
      statusRunning: 'Running',
      statusStopped: 'Stopped',
      statusUnknown: 'No IP',
      statusConflictDup: 'Conflict (Dup)',
      statusConflictProc: 'Mismatch',
      remoteReachable: 'Reachable (TCP)',
      remoteUnreachable: 'Unreachable (TCP)',
      registered: 'Registered',
      unregistered: 'Unregistered',
      alreadyReserved: 'Reserved',
      newDiscovery: 'New',
      registerBtn: '+ Reserve',
      viewProjects: 'View Projects',
      addProjectHere: '+ Add Project',
      projectsLabel: 'Projects',
      runningLabel: 'Running',
      conflictsLabel: 'Conflicts',
      edit: 'Edit',
      delete: 'Delete',
      stop: 'Stop',
      openFolder: 'Open Folder',
      copied: 'Copied',
      lastScanPrefix: 'Last scan:',
      onboardingTitle: (n) => `${n} live ports are running on your local host and not yet registered`,
      onboardingSub: 'Import them in one click to populate your table or review them individually.',
      confirmDelete: (name, port) => `Delete "${name}" (port ${port}) from the registry?`,
      confirmDeleteDevice: (name, count) =>
        count > 0
          ? `Device "${name}" has ${count} project(s). Deleting it will reassign them to the local device. Continue?`
          : `Delete device "${name}"?`,
      confirmKill: (proc, pid, port) => `Stop process ${proc} (PID: ${pid}) on port ${port}?`,
      confirmDockerStop: (name, port) => `Stop Docker container "${name}" (port ${port})?`,
      portBusyHint: (who) => `Note: Port is currently listening locally (${who})`,
      portDupHint: (who) => `Warning: Port is already reserved on this device for (${who})`,
      portFreeHint: 'This port is free on this device.'
    }
  };

  const DEVICE_ICONS = {
    local: '💻',
    laptop: '💻',
    server: '🖥️',
    vps: '☁️',
    'docker-host': '🐳',
    other: '📦'
  };

  const state = {
    lang: localStorage.getItem('pr_lang') || 'ar',
    theme: localStorage.getItem('pr_theme') || 'dark',
    activeTab: 'registry',
    selectedDeviceId: localStorage.getItem('pr_device') || 'all',
    groupByDevice: localStorage.getItem('pr_group_dev') === '1',
    autoRefresh: true,
    refreshTimer: null,
    overview: null,
    discovered: [],
    filters: {
      registrySearch: '',
      status: 'all',
      category: 'all',
      sort: 'port-asc',
      liveSearch: '',
      unregisteredOnly: false,
      showSystem: false
    },
    editingProjectId: null,
    editingDeviceId: null,
    selectedDeviceColor: '#6366f1',
    suggestedPort: null,
    suggestedDeviceId: null
  };

  const $ = (id) => document.getElementById(id);
  const t = (key, ...args) => {
    const val = I18N[state.lang][key] ?? I18N.ar[key] ?? key;
    return typeof val === 'function' ? val(...args) : val;
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    $('toastContainer').appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(String(text));
      showToast(`${t('copied')}: ${text}`, 'success');
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = String(text);
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(`${t('copied')}: ${text}`, 'success');
    }
  }

  async function api(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    return data;
  }

  function getSelectedDevice() {
    if (!state.overview || state.selectedDeviceId === 'all') return null;
    return state.overview.devices.find(d => d.id === state.selectedDeviceId) || null;
  }

  function applyThemeAndLang() {
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    $('btnLang').textContent = state.lang === 'ar' ? 'EN' : 'عربي';
    $('btnTheme').textContent = state.theme === 'dark' ? '☀' : '☾';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    $('btnAutoRefresh').textContent = state.autoRefresh ? t('autoRefreshOn') : t('autoRefreshOff');
    $('chkGroupByDevice').checked = state.groupByDevice;
    renderAll();
  }

  async function fetchOverview(showSpinner = false) {
    if (showSpinner) $('refreshSpinner').classList.add('spin');
    try {
      const data = await api('/api/overview');
      state.overview = data;
      // Validate selectedDeviceId still exists
      if (state.selectedDeviceId !== 'all' && !data.devices.some(d => d.id === state.selectedDeviceId)) {
        state.selectedDeviceId = 'all';
        localStorage.setItem('pr_device', 'all');
      }
      if (!$('scanDirsInput').dataset.dirty && data.settings?.scanDirs) {
        $('scanDirsInput').value = data.settings.scanDirs.join('\n');
      }
      $('chkProbeRemote').checked = data.settings?.probeRemoteDevices !== false;
      populateDeviceSelects();
      renderAll();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      $('refreshSpinner').classList.remove('spin');
    }
  }

  function populateDeviceSelects() {
    const devices = state.overview?.devices || [];
    const optionsHtml = devices.map(d => {
      const tag = d.isLocal ? ` (${t('localBadge')})` : (d.host ? ` — ${d.host}` : '');
      return `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)}${escapeHtml(tag)}</option>`;
    }).join('');

    const curProjDev = $('fieldDeviceId').value;
    $('fieldDeviceId').innerHTML = optionsHtml;
    if (curProjDev && devices.some(d => d.id === curProjDev)) {
      $('fieldDeviceId').value = curProjDev;
    }

    const curSugDev = $('suggestDeviceSelect').value;
    $('suggestDeviceSelect').innerHTML = optionsHtml;
    if (curSugDev && devices.some(d => d.id === curSugDev)) {
      $('suggestDeviceSelect').value = curSugDev;
    }
  }

  function formatTime(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleTimeString(state.lang === 'ar' ? 'ar-SA' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch (_) {
      return iso;
    }
  }

  function buildOpenUrl(protocol, host, port) {
    if (protocol !== 'http' && protocol !== 'https') return null;
    const h = host || 'localhost';
    return `${protocol}://${h}:${port}`;
  }

  function renderDeviceStrip() {
    const ov = state.overview;
    if (!ov) return;
    const bar = $('devicePillsBar');
    const allActive = state.selectedDeviceId === 'all';

    const pills = [
      `<button class="device-pill ${allActive ? 'active' : ''}" data-select-device="all">
        <span>🌐</span>
        <span>${escapeHtml(t('allDevices'))}</span>
        <span class="device-pill-count">${ov.projects.length}</span>
      </button>`
    ];

    for (const dev of ov.devices) {
      const isActive = state.selectedDeviceId === dev.id;
      const icon = DEVICE_ICONS[dev.type] || '🖥️';
      const hostHint = dev.host ? `<span class="device-pill-host">${escapeHtml(dev.host)}</span>` : '';
      pills.push(`
        <button class="device-pill ${isActive ? 'active' : ''}" data-select-device="${escapeHtml(dev.id)}" title="${escapeHtml(dev.notes || dev.host || dev.name)}">
          <span class="device-dot" style="background:${escapeHtml(dev.color || '#6366f1')}"></span>
          <span>${icon} ${escapeHtml(dev.name)}</span>
          ${hostHint}
          <span class="device-pill-count">${dev.projectCount}</span>
        </button>
      `);
    }

    bar.innerHTML = pills.join('');
  }

  function renderStats() {
    const ov = state.overview;
    if (!ov) return;

    const scopedProjects = state.selectedDeviceId === 'all'
      ? ov.projects
      : ov.projects.filter(p => p.deviceId === state.selectedDeviceId);

    const runningCount = scopedProjects.filter(
      p => p.status === 'running' || (p.status === 'conflict' && (p.live || p.remoteReachable))
    ).length;
    const stoppedCount = scopedProjects.filter(p => p.status === 'stopped' || p.status === 'unknown').length;
    const conflictsCount = scopedProjects.filter(p => p.status === 'conflict').length;

    $('statTotalReserved').textContent = scopedProjects.length;
    $('statRunning').textContent = runningCount;
    $('statStopped').textContent = stoppedCount;
    $('statUnregistered').textContent = ov.stats.unregisteredLive;
    $('statConflicts').textContent = conflictsCount;

    const selectedDev = getSelectedDevice();
    $('statReservedScope').textContent = selectedDev ? selectedDev.name : t('statReservedSub');

    $('badgeTabRegistry').textContent = scopedProjects.length;
    $('badgeTabDevices').textContent = ov.devices.length;
    $('badgeTabLive').textContent = ov.stats.liveTotal;
    $('lastScanText').textContent = `${t('lastScanPrefix')} ${formatTime(ov.scannedAt)}`;
    $('dataFileFooter').textContent = ov.dataFile || '';

    const dockerBadge = $('dockerBadge');
    if (ov.dockerAvailable) {
      dockerBadge.classList.remove('hidden');
      dockerBadge.textContent = `Docker: ${ov.dockerContainersCount}`;
    } else {
      dockerBadge.classList.add('hidden');
    }

    const banner = $('onboardingBanner');
    const showBanner = ov.stats.unregisteredLive > 0 && (!selectedDev || selectedDev.isLocal);
    if (showBanner) {
      banner.classList.remove('hidden');
      $('onboardingTitle').textContent = t('onboardingTitle', ov.stats.unregisteredLive);
      $('onboardingSub').textContent = t('onboardingSub');
    } else {
      banner.classList.add('hidden');
    }
  }

  function getFilteredProjects() {
    if (!state.overview) return [];
    const q = state.filters.registrySearch.trim().toLowerCase();
    let list = [...state.overview.projects];

    if (state.selectedDeviceId !== 'all') {
      list = list.filter(p => p.deviceId === state.selectedDeviceId);
    }

    if (state.filters.status !== 'all') {
      if (state.filters.status === 'stopped') {
        list = list.filter(p => p.status === 'stopped' || p.status === 'unknown');
      } else {
        list = list.filter(p => p.status === state.filters.status);
      }
    }

    if (state.filters.category !== 'all') {
      list = list.filter(p => p.category === state.filters.category);
    }

    if (q) {
      list = list.filter(p => {
        const hay = [
          p.name,
          String(p.port),
          p.deviceName,
          p.deviceHost,
          p.host,
          p.category,
          p.path,
          p.command,
          p.notes,
          p.live?.processName,
          p.live?.docker?.name,
          p.live?.docker?.image
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    }

    switch (state.filters.sort) {
      case 'port-desc':
        list.sort((a, b) => b.port - a.port);
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'device':
        list.sort((a, b) => (a.deviceName || '').localeCompare(b.deviceName || '') || a.port - b.port);
        break;
      case 'status': {
        const rank = { conflict: 0, running: 1, stopped: 2, unknown: 3 };
        list.sort((a, b) => (rank[a.status] ?? 9) - (rank[b.status] ?? 9) || a.port - b.port);
        break;
      }
      default:
        list.sort((a, b) => a.port - b.port);
    }
    return list;
  }

  function renderProjectRow(p) {
    let statusHtml = '';
    if (p.status === 'conflict') {
      const label = p.conflictReason === 'duplicate_reservation' ? t('statusConflictDup') : t('statusConflictProc');
      statusHtml = `<span class="status-badge status-conflict"><span class="dot dot-red"></span>${escapeHtml(label)}</span>`;
    } else if (p.status === 'running') {
      statusHtml = `<span class="status-badge status-running"><span class="dot dot-green"></span>${escapeHtml(t('statusRunning'))}</span>`;
    } else if (p.status === 'unknown') {
      statusHtml = `<span class="status-badge status-unknown"><span class="dot dot-muted"></span>${escapeHtml(t('statusUnknown'))}</span>`;
    } else {
      statusHtml = `<span class="status-badge status-stopped"><span class="dot dot-muted"></span>${escapeHtml(t('statusStopped'))}</span>`;
    }

    const effectiveHost = p.host || p.deviceHost || 'localhost';
    const openUrl = buildOpenUrl(p.protocol, effectiveHost, p.port);
    const urlLink = openUrl
      ? `<a class="port-link" href="${escapeHtml(openUrl)}" target="_blank" rel="noopener" title="${escapeHtml(openUrl)}">↗</a>`
      : '';

    const sourceBadge = p.source === 'docker' || p.live?.docker
      ? `<span class="source-tag docker">Docker</span>`
      : `<span class="source-tag">Local</span>`;

    let runtimeHtml = `<span class="muted">—</span>`;
    if (p.live?.docker) {
      runtimeHtml = `
        <div class="mono" style="font-size:0.82rem;font-weight:600">${escapeHtml(p.live.docker.name)}</div>
        <div class="sub-line mono">${escapeHtml(p.live.docker.image)}</div>
        <div class="sub-line">${escapeHtml(p.live.docker.status)}</div>
      `;
    } else if (p.live) {
      runtimeHtml = `
        <div class="mono" style="font-size:0.82rem;font-weight:600">${escapeHtml(p.live.processName)}</div>
        ${p.live.pid ? `<div class="sub-line mono">PID: ${p.live.pid}</div>` : ''}
      `;
    } else if (!p.deviceIsLocal) {
      if (p.remoteReachable === true) {
        runtimeHtml = `<div class="sub-line" style="color:var(--green)">✓ ${escapeHtml(t('remoteReachable'))}</div><div class="sub-line mono">${escapeHtml(effectiveHost)}</div>`;
      } else if (p.remoteReachable === false) {
        runtimeHtml = `<div class="sub-line">${escapeHtml(t('remoteUnreachable'))}</div><div class="sub-line mono">${escapeHtml(effectiveHost)}</div>`;
      } else if (effectiveHost) {
        runtimeHtml = `<div class="sub-line mono">${escapeHtml(effectiveHost)}</div>`;
      }
    }

    const pathChips = [];
    if (p.path) {
      const openBtn = p.deviceIsLocal && state.overview?.platform === 'win32'
        ? `<button class="icon-action" data-open-folder="${escapeHtml(p.path)}" title="${escapeHtml(t('openFolder'))}">📂</button>`
        : '';
      pathChips.push(`
        <div style="display:flex;gap:4px;align-items:center;max-width:100%">
          <button class="code-chip mono" data-copy="${escapeHtml(p.path)}" title="${escapeHtml(p.path)}">
            <span>📁 ${escapeHtml(p.path)}</span>
          </button>
          ${openBtn}
        </div>
      `);
    }
    if (p.command) {
      pathChips.push(`
        <button class="code-chip mono" data-copy="${escapeHtml(p.command)}" title="${escapeHtml(p.command)}">
          <span>$ ${escapeHtml(p.command)}</span>
        </button>
      `);
    }

    let stopBtn = '';
    if (p.live && !p.live.isSelf) {
      if (p.live.docker) {
        stopBtn = `<button class="icon-action danger" data-docker-stop="${escapeHtml(p.live.docker.name)}" data-port="${p.port}" title="${escapeHtml(t('stop'))}">■</button>`;
      } else if (!p.live.isSystem && p.live.pid > 0) {
        stopBtn = `<button class="icon-action danger" data-kill-pid="${p.live.pid}" data-proc="${escapeHtml(p.live.processName)}" data-port="${p.port}" title="${escapeHtml(t('stop'))}">■</button>`;
      }
    }

    return `
      <tr class="${p.status === 'conflict' ? 'row-conflict' : ''}">
        <td>${statusHtml}</td>
        <td>
          <div class="port-cell">
            <button class="port-badge" data-copy="${p.port}" title="${escapeHtml(t('copy'))}">${p.port}</button>
            ${urlLink}
          </div>
          <div class="sub-line mono" style="font-size:0.71rem">${escapeHtml(p.protocol.toUpperCase())}</div>
        </td>
        <td>
          <button class="device-chip" data-select-device="${escapeHtml(p.deviceId)}" title="${escapeHtml(p.deviceHost || p.deviceName)}">
            <span class="device-dot" style="background:${escapeHtml(p.deviceColor || '#6366f1')}"></span>
            <span>${escapeHtml(p.deviceName)}</span>
          </button>
          ${p.deviceHost ? `<div class="sub-line mono" style="font-size:0.71rem">${escapeHtml(p.deviceHost)}</div>` : ''}
        </td>
        <td>
          <div class="project-name-main">${escapeHtml(p.name)}${sourceBadge}</div>
          ${p.notes ? `<div class="sub-line">${escapeHtml(p.notes)}</div>` : ''}
        </td>
        <td><span class="cat-badge cat-${escapeHtml(p.category)}">${escapeHtml(p.category)}</span></td>
        <td>${runtimeHtml}</td>
        <td><div class="path-stack">${pathChips.length ? pathChips.join('') : '<span class="muted">—</span>'}</div></td>
        <td>
          <div class="actions-cell">
            <button class="icon-action" data-edit-id="${escapeHtml(p.id)}">${escapeHtml(t('edit'))}</button>
            ${stopBtn}
            <button class="icon-action danger" data-delete-id="${escapeHtml(p.id)}">${escapeHtml(t('delete'))}</button>
          </div>
        </td>
      </tr>
    `;
  }

  function renderRegistryTable() {
    const tbody = $('registryTbody');
    const empty = $('registryEmpty');
    const items = getFilteredProjects();

    if (items.length === 0) {
      tbody.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    if (state.groupByDevice && state.selectedDeviceId === 'all' && state.overview) {
      const byDevice = new Map();
      for (const dev of state.overview.devices) {
        byDevice.set(dev.id, { dev, rows: [] });
      }
      for (const item of items) {
        if (!byDevice.has(item.deviceId)) {
          byDevice.set(item.deviceId, {
            dev: { id: item.deviceId, name: item.deviceName, host: item.deviceHost, color: item.deviceColor, type: 'other' },
            rows: []
          });
        }
        byDevice.get(item.deviceId).rows.push(item);
      }

      const htmlParts = [];
      for (const { dev, rows } of byDevice.values()) {
        if (rows.length === 0) continue;
        const icon = DEVICE_ICONS[dev.type] || '🖥️';
        htmlParts.push(`
          <tr class="group-header-row">
            <td colspan="8">
              <div class="group-header-inner">
                <span class="group-header-title">
                  <span class="device-dot" style="background:${escapeHtml(dev.color || '#6366f1')}"></span>
                  <span>${icon} ${escapeHtml(dev.name)}</span>
                  ${dev.host ? `<span class="source-tag mono">${escapeHtml(dev.host)}</span>` : ''}
                  ${dev.isLocal ? `<span class="source-tag docker">${escapeHtml(t('localBadge'))}</span>` : ''}
                  <span class="tab-badge">${rows.length}</span>
                </span>
                <button class="btn btn-secondary btn-sm" data-add-on-device="${escapeHtml(dev.id)}">${escapeHtml(t('addProjectHere'))}</button>
              </div>
            </td>
          </tr>
        `);
        for (const p of rows) {
          htmlParts.push(renderProjectRow(p));
        }
      }
      tbody.innerHTML = htmlParts.join('');
      return;
    }

    tbody.innerHTML = items.map(renderProjectRow).join('');
  }

  function renderDevicesTab() {
    const grid = $('devicesGrid');
    const devices = state.overview?.devices || [];
    grid.innerHTML = devices.map(dev => {
      const icon = DEVICE_ICONS[dev.type] || '🖥️';
      const canDelete = devices.length > 1;
      return `
        <article class="device-card" style="border-top-color:${escapeHtml(dev.color || '#6366f1')}">
          <div class="device-card-head">
            <div>
              <div class="device-card-title">
                <span class="device-dot" style="background:${escapeHtml(dev.color || '#6366f1')}"></span>
                <span>${icon} ${escapeHtml(dev.name)}</span>
              </div>
              <div class="device-card-meta">
                ${dev.isLocal ? `<span class="status-badge status-running">${escapeHtml(t('localBadge'))}</span>` : ''}
                <span class="source-tag">${escapeHtml(dev.os || 'OS')}</span>
                <span class="source-tag">${escapeHtml(dev.type)}</span>
                ${dev.host ? `<button class="source-tag mono" style="cursor:pointer;background:transparent" data-copy="${escapeHtml(dev.host)}" title="${escapeHtml(t('copy'))}">${escapeHtml(dev.host)}</button>` : ''}
              </div>
            </div>
          </div>

          ${dev.notes ? `<div class="sub-line">${escapeHtml(dev.notes)}</div>` : ''}

          <div class="device-card-stats">
            <div class="device-card-stat">
              <strong>${dev.projectCount}</strong>
              <span>${escapeHtml(t('projectsLabel'))}</span>
            </div>
            <div class="device-card-stat">
              <strong style="color:var(--green)">${dev.runningCount}</strong>
              <span>${escapeHtml(t('runningLabel'))}</span>
            </div>
            <div class="device-card-stat">
              <strong style="color:${dev.conflictCount > 0 ? 'var(--red)' : 'var(--text-muted)'}">${dev.conflictCount}</strong>
              <span>${escapeHtml(t('conflictsLabel'))}</span>
            </div>
          </div>

          <div class="device-card-actions">
            <button class="btn btn-primary btn-sm" data-view-device="${escapeHtml(dev.id)}">${escapeHtml(t('viewProjects'))}</button>
            <button class="btn btn-secondary btn-sm" data-add-on-device="${escapeHtml(dev.id)}">${escapeHtml(t('addProjectHere'))}</button>
            <button class="icon-action" data-edit-device="${escapeHtml(dev.id)}">${escapeHtml(t('edit'))}</button>
            ${canDelete ? `<button class="icon-action danger" data-delete-device="${escapeHtml(dev.id)}">${escapeHtml(t('delete'))}</button>` : ''}
          </div>
        </article>
      `;
    }).join('');
  }

  function getFilteredLivePorts() {
    if (!state.overview) return [];
    const q = state.filters.liveSearch.trim().toLowerCase();
    return state.overview.livePorts.filter(lp => {
      if (!state.filters.showSystem && lp.isSystem) return false;
      if (state.filters.unregisteredOnly && lp.registered) return false;
      if (q) {
        const hay = [
          String(lp.port),
          lp.processName,
          lp.suggestedName,
          lp.commandLine,
          lp.docker?.name,
          lp.docker?.image,
          ...(lp.registeredProjects || []).map(r => r.name)
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }

  function renderLiveTable() {
    const tbody = $('liveTbody');
    const empty = $('liveEmpty');
    const items = getFilteredLivePorts();

    if (items.length === 0) {
      tbody.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    tbody.innerHTML = items.map(lp => {
      const regBadge = lp.registered
        ? `<span class="status-badge status-running">✓ ${escapeHtml(t('registered'))}</span>
           <div class="sub-line">${escapeHtml(lp.registeredProjects.map(r => r.name).join(', '))}</div>`
        : `<span class="status-badge status-unregistered">● ${escapeHtml(t('unregistered'))}</span>`;

      const openUrl = lp.suggestedProtocol === 'http' || lp.suggestedProtocol === 'https'
        ? `${lp.suggestedProtocol}://localhost:${lp.port}`
        : null;

      const serviceInfo = lp.docker
        ? `
          <div class="project-name-main">${escapeHtml(lp.docker.name)} <span class="source-tag docker">Docker</span></div>
          <div class="sub-line mono">${escapeHtml(lp.docker.image)} — ${escapeHtml(lp.docker.status)}</div>
        `
        : `
          <div class="project-name-main">${escapeHtml(lp.suggestedName)} ${lp.isSystem ? '<span class="source-tag">System</span>' : ''}</div>
          ${lp.detectedPath ? `<div class="sub-line mono" dir="ltr">${escapeHtml(lp.detectedPath)}</div>` : ''}
        `;

      let stopBtn = '';
      if (!lp.isSelf) {
        if (lp.docker) {
          stopBtn = `<button class="icon-action danger" data-docker-stop="${escapeHtml(lp.docker.name)}" data-port="${lp.port}">${escapeHtml(t('stop'))}</button>`;
        } else if (!lp.isSystem && lp.pid > 0) {
          stopBtn = `<button class="icon-action danger" data-kill-pid="${lp.pid}" data-proc="${escapeHtml(lp.processName)}" data-port="${lp.port}">${escapeHtml(t('stop'))}</button>`;
        }
      }

      return `
        <tr>
          <td>
            <div class="port-cell">
              <button class="port-badge" data-copy="${lp.port}">${lp.port}</button>
              ${openUrl ? `<a class="port-link" href="${escapeHtml(openUrl)}" target="_blank" rel="noopener">↗</a>` : ''}
            </div>
          </td>
          <td>${regBadge}</td>
          <td>${serviceInfo}</td>
          <td>
            <div class="mono" style="font-size:0.82rem">${escapeHtml(lp.processName)}</div>
            ${lp.pid ? `<div class="sub-line mono">PID: ${lp.pid}</div>` : ''}
          </td>
          <td><span class="mono sub-line">${escapeHtml(lp.addresses.join(', '))}</span></td>
          <td>
            <div class="actions-cell">
              ${!lp.registered ? `<button class="btn btn-primary btn-sm" data-register-live="${lp.port}">${escapeHtml(t('registerBtn'))}</button>` : ''}
              ${stopBtn}
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderDiscoverTable() {
    const tbody = $('discoverTbody');
    const empty = $('discoverEmpty');
    const flatRows = [];
    for (const proj of state.discovered) {
      for (const p of proj.ports) {
        flatRows.push({ proj, p });
      }
    }

    const badge = $('badgeTabDiscover');
    if (flatRows.length > 0) {
      badge.classList.remove('hidden');
      badge.textContent = flatRows.length;
    } else {
      badge.classList.add('hidden');
    }

    if (flatRows.length === 0) {
      tbody.innerHTML = '';
      empty.classList.remove('hidden');
      $('btnImportSelectedDiscovered').classList.add('hidden');
      return;
    }

    empty.classList.add('hidden');
    $('btnImportSelectedDiscovered').classList.remove('hidden');

    tbody.innerHTML = flatRows.map((row, idx) => {
      const { proj, p } = row;
      const statusBadge = p.alreadyReserved
        ? `<span class="status-badge status-running">${escapeHtml(t('alreadyReserved'))}</span>`
        : `<span class="status-badge status-unregistered">${escapeHtml(t('newDiscovery'))}</span>`;

      return `
        <tr>
          <td><input type="checkbox" class="chk-discover-row" data-idx="${idx}" ${p.alreadyReserved ? 'disabled' : 'checked'} /></td>
          <td><span class="port-badge">${p.port}</span></td>
          <td>
            <div class="project-name-main">${escapeHtml(proj.name)}</div>
            <div class="sub-line mono" dir="ltr">${escapeHtml(proj.path)}</div>
          </td>
          <td>${proj.stack.map(s => `<span class="source-tag">${escapeHtml(s)}</span>`).join(' ')}</td>
          <td>
            <div class="mono" style="font-size:0.8rem">${escapeHtml(p.sources.join(', '))}</div>
            ${p.command ? `<div class="sub-line mono">$ ${escapeHtml(p.command)}</div>` : ''}
          </td>
          <td>${statusBadge}</td>
          <td>
            ${!p.alreadyReserved ? `<button class="btn btn-secondary btn-sm" data-add-discovered="${idx}">${escapeHtml(t('registerBtn'))}</button>` : '—'}
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderAll() {
    renderDeviceStrip();
    renderStats();
    renderRegistryTable();
    renderDevicesTab();
    renderLiveTable();
    renderDiscoverTable();
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `panel-${tabName}`);
    });
  }

  function selectDevice(deviceId) {
    state.selectedDeviceId = deviceId;
    localStorage.setItem('pr_device', deviceId);
    renderDeviceStrip();
    renderStats();
    renderRegistryTable();
  }

  // Modals
  function openModal(id) {
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  function updatePortValidationHint() {
    const port = Number($('fieldPort').value);
    const deviceId = $('fieldDeviceId').value;
    const hint = $('portValidationHint');
    if (!port || !state.overview) {
      hint.classList.add('hidden');
      return;
    }
    const existing = state.overview.projects.find(
      p => p.port === port && p.deviceId === deviceId && p.id !== state.editingProjectId
    );
    if (existing) {
      hint.className = 'field-hint warn';
      hint.textContent = t('portDupHint', existing.name);
      return;
    }
    const dev = state.overview.devices.find(d => d.id === deviceId);
    if (dev?.isLocal) {
      const live = state.overview.livePorts.find(lp => lp.port === port);
      if (live) {
        hint.className = 'field-hint warn';
        hint.textContent = t('portBusyHint', live.docker?.name || live.processName);
        return;
      }
    }
    hint.className = 'field-hint ok';
    hint.textContent = t('portFreeHint');
  }

  function openAddProjectModal(prefill = {}) {
    populateDeviceSelects();
    state.editingProjectId = null;
    $('modalTitle').textContent = t('addProject');
    $('fieldId').value = '';

    const defaultDevId = prefill.deviceId
      || (state.selectedDeviceId !== 'all' ? state.selectedDeviceId : state.overview?.localDeviceId);
    if (defaultDevId) {
      $('fieldDeviceId').value = defaultDevId;
    }
    const devObj = state.overview?.devices.find(d => d.id === $('fieldDeviceId').value);

    $('fieldName').value = prefill.name || '';
    $('fieldPort').value = prefill.port || '';
    $('fieldCategory').value = prefill.category || 'backend';
    $('fieldProtocol').value = prefill.protocol || 'http';
    $('fieldHost').value = prefill.host || devObj?.host || 'localhost';
    $('fieldPath').value = prefill.path || '';
    $('fieldCommand').value = prefill.command || '';
    $('fieldSource').value = prefill.source || 'local';
    $('fieldExpectedProcess').value = prefill.expectedProcess || '';
    $('fieldNotes').value = prefill.notes || '';
    updatePortValidationHint();
    openModal('projectModal');
    setTimeout(() => $('fieldName').focus(), 40);
  }

  function openEditProjectModal(id) {
    populateDeviceSelects();
    const project = state.overview?.projects.find(p => p.id === id);
    if (!project) return;
    state.editingProjectId = id;
    $('modalTitle').textContent = t('editProject');
    $('fieldId').value = project.id;
    $('fieldDeviceId').value = project.deviceId;
    $('fieldName').value = project.name;
    $('fieldPort').value = project.port;
    $('fieldCategory').value = project.category;
    $('fieldProtocol').value = project.protocol;
    $('fieldHost').value = project.host || project.deviceHost || 'localhost';
    $('fieldPath').value = project.path || '';
    $('fieldCommand').value = project.command || '';
    $('fieldSource').value = project.source || 'local';
    $('fieldExpectedProcess').value = project.expectedProcess || '';
    $('fieldNotes').value = project.notes || '';
    updatePortValidationHint();
    openModal('projectModal');
  }

  function setDeviceColorSelection(color) {
    state.selectedDeviceColor = color || '#6366f1';
    document.querySelectorAll('#deviceColorPicker .swatch').forEach(sw => {
      sw.classList.toggle('active', sw.dataset.color === state.selectedDeviceColor);
    });
  }

  function openAddDeviceModal() {
    state.editingDeviceId = null;
    $('deviceModalTitle').textContent = t('addDevice');
    $('devFieldId').value = '';
    $('devFieldName').value = '';
    $('devFieldHost').value = '';
    $('devFieldType').value = 'server';
    $('devFieldOs').value = 'Linux';
    $('devFieldIsLocal').checked = false;
    $('devFieldNotes').value = '';
    const palette = ['#10b981', '#06b6d4', '#f59e0b', '#a855f7', '#ec4899', '#3b82f6', '#6366f1'];
    const nextColor = palette[(state.overview?.devices.length || 0) % palette.length];
    setDeviceColorSelection(nextColor);
    openModal('deviceModal');
    setTimeout(() => $('devFieldName').focus(), 40);
  }

  function openEditDeviceModal(id) {
    const dev = state.overview?.devices.find(d => d.id === id);
    if (!dev) return;
    state.editingDeviceId = id;
    $('deviceModalTitle').textContent = t('editDevice');
    $('devFieldId').value = dev.id;
    $('devFieldName').value = dev.name;
    $('devFieldHost').value = dev.host || '';
    $('devFieldType').value = dev.type || 'server';
    $('devFieldOs').value = dev.os || 'Linux';
    $('devFieldIsLocal').checked = Boolean(dev.isLocal);
    $('devFieldNotes').value = dev.notes || '';
    setDeviceColorSelection(dev.color || '#6366f1');
    openModal('deviceModal');
  }

  async function importAllUnregisteredLive() {
    if (!state.overview) return;
    const targets = state.overview.livePorts.filter(lp => !lp.isSystem && !lp.registered);
    if (targets.length === 0) {
      showToast(state.lang === 'ar' ? 'كل المنافذ الشغّالة مسجلة بالفعل!' : 'All live ports are already registered!', 'info');
      return;
    }
    const localId = state.overview.localDeviceId;
    const payload = targets.map(lp => ({
      deviceId: localId,
      name: lp.suggestedName,
      port: lp.port,
      protocol: lp.suggestedProtocol,
      host: 'localhost',
      category: lp.suggestedCategory,
      path: lp.detectedPath || '',
      command: lp.docker ? `docker start ${lp.docker.name}` : '',
      source: lp.source,
      expectedProcess: lp.docker ? lp.docker.name : lp.processName,
      notes: lp.docker ? `Docker image: ${lp.docker.image}` : `Auto-imported (${lp.processName})`,
      skipIfPortExists: true
    }));

    try {
      const res = await api('/api/projects/bulk', {
        method: 'POST',
        body: JSON.stringify({ projects: payload })
      });
      showToast(
        state.lang === 'ar' ? `تم تسجيل ${res.count} مشروع/منفذ على الجهاز المحلي` : `Registered ${res.count} projects`,
        'success'
      );
      await fetchOverview();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function runDiscover() {
    const btn = $('btnRunDiscover');
    btn.disabled = true;
    try {
      const dirs = $('scanDirsInput').value
        .split(/\r?\n/)
        .map(s => s.trim())
        .filter(Boolean);
      await api('/api/settings', { method: 'PUT', body: JSON.stringify({ scanDirs: dirs }) });
      $('scanDirsInput').dataset.dirty = '';
      const res = await api('/api/discover');
      state.discovered = res.discovered || [];
      renderDiscoverTable();
      showToast(
        state.lang === 'ar'
          ? `تم اكتشاف ${state.discovered.length} مشاريع تحتوي على منافذ`
          : `Discovered ${state.discovered.length} projects with ports`,
        'success'
      );
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      btn.disabled = false;
    }
  }

  function getFlatDiscovered() {
    const rows = [];
    for (const proj of state.discovered) {
      for (const p of proj.ports) {
        rows.push({ proj, p });
      }
    }
    return rows;
  }

  async function runPortSuggest(start, end, deviceId) {
    try {
      const devId = deviceId || $('suggestDeviceSelect').value || state.overview?.localDeviceId || '';
      const res = await api(
        `/api/suggest-port?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}&deviceId=${encodeURIComponent(devId)}`
      );
      if (!res.port) {
        showToast(state.lang === 'ar' ? 'لا يوجد منفذ فاضي في هذا النطاق' : 'No free port in this range', 'error');
        return null;
      }
      state.suggestedPort = res.port;
      state.suggestedDeviceId = res.deviceId;
      $('suggestedPortValue').textContent = res.port;
      $('suggestResultBox').classList.remove('hidden');
      return res.port;
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  }

  // Exports
  function exportMarkdown() {
    const list = getFilteredProjects();
    const header = '| Device | Port | Project | Status | Category | Host | Path | Command |\n|---|---:|---|---|---|---|---|---|';
    const rows = list.map(p => {
      return `| ${p.deviceName} | ${p.port} | ${p.name} | ${p.status} | ${p.category} | ${p.host || p.deviceHost || '-'} | ${p.path || '-'} | ${p.command || '-'} |`;
    });
    copyText([header, ...rows].join('\n'));
  }

  function exportCsv() {
    const list = state.overview?.projects || [];
    const cols = ['deviceName', 'deviceHost', 'port', 'name', 'status', 'category', 'protocol', 'host', 'source', 'path', 'command', 'notes'];
    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [cols.join(','), ...list.map(p => cols.map(c => esc(p[c])).join(','))];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    triggerDownload(blob, `ports-registry-${new Date().toISOString().slice(0, 10)}.csv`);
  }

  function exportJson() {
    const devices = (state.overview?.devices || []).map(({ projectCount, runningCount, conflictCount, ...rest }) => rest);
    const projects = (state.overview?.projects || []).map(
      ({ live, status, isDuplicate, conflictReason, deviceName, deviceHost, deviceColor, deviceIsLocal, remoteReachable, ...rest }) => rest
    );
    const blob = new Blob(
      [JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), devices, projects }, null, 2)],
      { type: 'application/json' }
    );
    triggerDownload(blob, `ports-registry-${new Date().toISOString().slice(0, 10)}.json`);
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function bindEvents() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // KPI stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
      card.addEventListener('click', () => {
        if (card.dataset.statTab) {
          switchTab(card.dataset.statTab);
          if (card.dataset.statTab === 'live') {
            $('chkUnregisteredOnly').checked = true;
            state.filters.unregisteredOnly = true;
            renderLiveTable();
          }
          return;
        }
        if (card.dataset.statFilter) {
          switchTab('registry');
          state.filters.status = card.dataset.statFilter;
          document.querySelectorAll('#statusFilterPills .pill').forEach(p => {
            p.classList.toggle('active', p.dataset.status === state.filters.status);
          });
          renderRegistryTable();
        }
      });
    });

    // Registry filters
    $('registrySearch').addEventListener('input', e => {
      state.filters.registrySearch = e.target.value;
      renderRegistryTable();
    });
    document.querySelectorAll('#statusFilterPills .pill').forEach(pill => {
      pill.addEventListener('click', () => {
        state.filters.status = pill.dataset.status;
        document.querySelectorAll('#statusFilterPills .pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        renderRegistryTable();
      });
    });
    $('categoryFilter').addEventListener('change', e => {
      state.filters.category = e.target.value;
      renderRegistryTable();
    });
    $('sortSelect').addEventListener('change', e => {
      state.filters.sort = e.target.value;
      renderRegistryTable();
    });
    $('chkGroupByDevice').addEventListener('change', e => {
      state.groupByDevice = e.target.checked;
      localStorage.setItem('pr_group_dev', state.groupByDevice ? '1' : '0');
      renderRegistryTable();
    });

    // Remote probe setting toggle
    $('chkProbeRemote').addEventListener('change', async e => {
      try {
        await api('/api/settings', {
          method: 'PUT',
          body: JSON.stringify({ probeRemoteDevices: e.target.checked })
        });
        await fetchOverview(true);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    // Live filters
    $('liveSearch').addEventListener('input', e => {
      state.filters.liveSearch = e.target.value;
      renderLiveTable();
    });
    $('chkUnregisteredOnly').addEventListener('change', e => {
      state.filters.unregisteredOnly = e.target.checked;
      renderLiveTable();
    });
    $('chkShowSystem').addEventListener('change', e => {
      state.filters.showSystem = e.target.checked;
      renderLiveTable();
    });

    // Topbar actions
    $('btnAddProject').addEventListener('click', () => openAddProjectModal());
    $('btnEmptyAdd').addEventListener('click', () => openAddProjectModal());
    $('btnAddDeviceTop').addEventListener('click', openAddDeviceModal);
    $('btnStripAddDevice').addEventListener('click', openAddDeviceModal);
    $('btnAddDeviceTab').addEventListener('click', openAddDeviceModal);
    $('btnRefresh').addEventListener('click', () => fetchOverview(true));

    $('btnAutoRefresh').addEventListener('click', () => {
      state.autoRefresh = !state.autoRefresh;
      $('btnAutoRefresh').classList.toggle('active', state.autoRefresh);
      $('btnAutoRefresh').textContent = state.autoRefresh ? t('autoRefreshOn') : t('autoRefreshOff');
    });

    $('btnLang').addEventListener('click', () => {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('pr_lang', state.lang);
      applyThemeAndLang();
    });

    $('btnTheme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('pr_theme', state.theme);
      applyThemeAndLang();
    });

    // Export dropdown
    $('btnExportMenu').addEventListener('click', (e) => {
      e.stopPropagation();
      $('exportDropdown').classList.toggle('hidden');
    });
    document.addEventListener('click', () => $('exportDropdown').classList.add('hidden'));
    $('exportDropdown').addEventListener('click', (e) => {
      const action = e.target.dataset.action;
      if (!action) return;
      $('exportDropdown').classList.add('hidden');
      if (action === 'export-md') exportMarkdown();
      if (action === 'export-csv') exportCsv();
      if (action === 'export-json') exportJson();
      if (action === 'import-json') $('importFileInput').click();
    });

    $('importFileInput').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const body = Array.isArray(parsed)
          ? { projects: parsed, mode: 'merge' }
          : { devices: parsed.devices || [], projects: parsed.projects || [], mode: 'merge' };
        const res = await api('/api/import', {
          method: 'POST',
          body: JSON.stringify(body)
        });
        showToast(
          state.lang === 'ar'
            ? `تم استيراد ${res.count} مشروع و ${res.devicesCount || 0} جهاز`
            : `Imported ${res.count} projects and ${res.devicesCount || 0} devices`,
          'success'
        );
        await fetchOverview();
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        e.target.value = '';
      }
    });

    // Banner & bulk live import
    $('btnBannerImportLive').addEventListener('click', importAllUnregisteredLive);
    $('btnBulkRegisterLive').addEventListener('click', importAllUnregisteredLive);
    $('btnBannerGoLive').addEventListener('click', () => {
      switchTab('live');
      $('chkUnregisteredOnly').checked = true;
      state.filters.unregisteredOnly = true;
      renderLiveTable();
    });

    // Discover actions
    $('scanDirsInput').addEventListener('input', () => {
      $('scanDirsInput').dataset.dirty = '1';
    });
    $('btnSaveScanDirs').addEventListener('click', async () => {
      const dirs = $('scanDirsInput').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
      try {
        await api('/api/settings', { method: 'PUT', body: JSON.stringify({ scanDirs: dirs }) });
        $('scanDirsInput').dataset.dirty = '';
        showToast(state.lang === 'ar' ? 'تم حفظ المسارات' : 'Paths saved', 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });
    $('btnRunDiscover').addEventListener('click', runDiscover);
    $('chkSelectAllDiscovered').addEventListener('change', (e) => {
      document.querySelectorAll('.chk-discover-row:not(:disabled)').forEach(cb => {
        cb.checked = e.target.checked;
      });
    });
    $('btnImportSelectedDiscovered').addEventListener('click', async () => {
      const flat = getFlatDiscovered();
      const selected = [];
      const localId = state.overview?.localDeviceId;
      document.querySelectorAll('.chk-discover-row:checked').forEach(cb => {
        const row = flat[Number(cb.dataset.idx)];
        if (row) {
          selected.push({
            deviceId: localId,
            name: row.proj.name,
            port: row.p.port,
            protocol: [5432, 3306, 6379, 27017].includes(row.p.port) ? 'tcp' : 'http',
            category: row.p.category || row.proj.defaultCategory || 'other',
            path: row.proj.path,
            command: row.p.command || row.proj.defaultCommand || '',
            source: row.proj.stack.includes('Docker') ? 'docker' : 'local',
            notes: `Detected in ${row.p.sources.join(', ')}`,
            skipIfPortExists: true
          });
        }
      });
      if (selected.length === 0) return;
      try {
        const res = await api('/api/projects/bulk', {
          method: 'POST',
          body: JSON.stringify({ projects: selected })
        });
        showToast(
          state.lang === 'ar' ? `تمت إضافة ${res.count} مشروع للجدول` : `Added ${res.count} projects`,
          'success'
        );
        await fetchOverview();
        await runDiscover();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach(bd => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.add('hidden');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('projectModal');
        closeModal('deviceModal');
        closeModal('suggestModal');
      }
    });

    // Project Form interactions
    $('fieldPort').addEventListener('input', updatePortValidationHint);
    $('fieldDeviceId').addEventListener('change', () => {
      const dev = state.overview?.devices.find(d => d.id === $('fieldDeviceId').value);
      if (dev && dev.host) {
        $('fieldHost').value = dev.host;
      }
      updatePortValidationHint();
    });

    $('btnInlineSuggest').addEventListener('click', async () => {
      const cat = $('fieldCategory').value;
      const rangeMap = {
        frontend: [3000, 3999],
        backend: [8000, 8999],
        ai: [8000, 8999],
        database: [5400, 5999],
        docker: [4000, 4999],
        mobile: [5000, 5999],
        tool: [4000, 4999],
        other: [4000, 4999]
      };
      const [s, e] = rangeMap[cat] || [3000, 3999];
      const free = await runPortSuggest(s, e, $('fieldDeviceId').value);
      if (free) {
        $('fieldPort').value = free;
        updatePortValidationHint();
      }
    });

    $('projectForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        deviceId: $('fieldDeviceId').value,
        name: $('fieldName').value.trim(),
        port: Number($('fieldPort').value),
        category: $('fieldCategory').value,
        protocol: $('fieldProtocol').value,
        host: $('fieldHost').value.trim() || 'localhost',
        path: $('fieldPath').value.trim(),
        command: $('fieldCommand').value.trim(),
        source: $('fieldSource').value,
        expectedProcess: $('fieldExpectedProcess').value.trim(),
        notes: $('fieldNotes').value.trim()
      };

      try {
        if (state.editingProjectId) {
          await api(`/api/projects/${encodeURIComponent(state.editingProjectId)}`, {
            method: 'PUT',
            body: JSON.stringify(payload)
          });
          showToast(state.lang === 'ar' ? 'تم تحديث المشروع' : 'Project updated', 'success');
        } else {
          await api('/api/projects', {
            method: 'POST',
            body: JSON.stringify(payload)
          });
          showToast(state.lang === 'ar' ? 'تمت إضافة المشروع للجدول' : 'Project added', 'success');
        }
        closeModal('projectModal');
        await fetchOverview();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    // Device Form interactions
    $('deviceColorPicker').addEventListener('click', e => {
      const sw = e.target.closest('.swatch');
      if (sw) setDeviceColorSelection(sw.dataset.color);
    });

    $('deviceForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: $('devFieldName').value.trim(),
        host: $('devFieldHost').value.trim(),
        type: $('devFieldType').value,
        os: $('devFieldOs').value,
        color: state.selectedDeviceColor,
        isLocal: $('devFieldIsLocal').checked,
        notes: $('devFieldNotes').value.trim()
      };
      try {
        if (state.editingDeviceId) {
          await api(`/api/devices/${encodeURIComponent(state.editingDeviceId)}`, {
            method: 'PUT',
            body: JSON.stringify(payload)
          });
          showToast(state.lang === 'ar' ? 'تم تحديث بيانات الجهاز' : 'Device updated', 'success');
        } else {
          await api('/api/devices', {
            method: 'POST',
            body: JSON.stringify(payload)
          });
          showToast(state.lang === 'ar' ? 'تمت إضافة الجهاز بنجاح' : 'Device added', 'success');
        }
        closeModal('deviceModal');
        await fetchOverview();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    // Suggest Modal
    $('btnSuggestModal').addEventListener('click', () => {
      populateDeviceSelects();
      if (state.selectedDeviceId !== 'all') {
        $('suggestDeviceSelect').value = state.selectedDeviceId;
      }
      $('suggestResultBox').classList.add('hidden');
      openModal('suggestModal');
      runPortSuggest(
        Number($('suggestStartInput').value) || 3000,
        Number($('suggestEndInput').value) || 3999,
        $('suggestDeviceSelect').value
      );
    });
    $('suggestDeviceSelect').addEventListener('change', () => {
      runPortSuggest(
        Number($('suggestStartInput').value) || 3000,
        Number($('suggestEndInput').value) || 3999,
        $('suggestDeviceSelect').value
      );
    });
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $('suggestStartInput').value = btn.dataset.start;
        $('suggestEndInput').value = btn.dataset.end;
        runPortSuggest(Number(btn.dataset.start), Number(btn.dataset.end), $('suggestDeviceSelect').value);
      });
    });
    $('btnRunSuggest').addEventListener('click', () => {
      runPortSuggest(Number($('suggestStartInput').value), Number($('suggestEndInput').value), $('suggestDeviceSelect').value);
    });
    $('btnCopySuggested').addEventListener('click', () => {
      if (state.suggestedPort) copyText(state.suggestedPort);
    });
    $('btnReserveSuggested').addEventListener('click', () => {
      const p = state.suggestedPort;
      const devId = state.suggestedDeviceId;
      closeModal('suggestModal');
      openAddProjectModal({ port: p, deviceId: devId });
    });

    // Delegated clicks
    document.body.addEventListener('click', async (e) => {
      const selDevBtn = e.target.closest('[data-select-device]');
      if (selDevBtn) {
        selectDevice(selDevBtn.dataset.selectDevice);
        return;
      }

      const viewDevBtn = e.target.closest('[data-view-device]');
      if (viewDevBtn) {
        selectDevice(viewDevBtn.dataset.viewDevice);
        switchTab('registry');
        return;
      }

      const addOnDevBtn = e.target.closest('[data-add-on-device]');
      if (addOnDevBtn) {
        openAddProjectModal({ deviceId: addOnDevBtn.dataset.addOnDevice });
        return;
      }

      const editDevBtn = e.target.closest('[data-edit-device]');
      if (editDevBtn) {
        openEditDeviceModal(editDevBtn.dataset.editDevice);
        return;
      }

      const delDevBtn = e.target.closest('[data-delete-device]');
      if (delDevBtn) {
        const dev = state.overview?.devices.find(d => d.id === delDevBtn.dataset.deleteDevice);
        if (!dev) return;
        if (!confirm(t('confirmDeleteDevice', dev.name, dev.projectCount))) return;
        try {
          await api(`/api/devices/${encodeURIComponent(dev.id)}`, { method: 'DELETE' });
          if (state.selectedDeviceId === dev.id) {
            state.selectedDeviceId = 'all';
            localStorage.setItem('pr_device', 'all');
          }
          showToast(state.lang === 'ar' ? 'تم حذف الجهاز' : 'Device deleted', 'success');
          await fetchOverview();
        } catch (err) {
          showToast(err.message, 'error');
        }
        return;
      }

      const copyBtn = e.target.closest('[data-copy]');
      if (copyBtn) {
        copyText(copyBtn.dataset.copy);
        return;
      }

      const openFolderBtn = e.target.closest('[data-open-folder]');
      if (openFolderBtn) {
        try {
          await api('/api/actions/open-folder', {
            method: 'POST',
            body: JSON.stringify({ path: openFolderBtn.dataset.openFolder })
          });
        } catch (err) {
          showToast(err.message, 'error');
        }
        return;
      }

      const editBtn = e.target.closest('[data-edit-id]');
      if (editBtn) {
        openEditProjectModal(editBtn.dataset.editId);
        return;
      }

      const delBtn = e.target.closest('[data-delete-id]');
      if (delBtn) {
        const proj = state.overview?.projects.find(p => p.id === delBtn.dataset.deleteId);
        if (!proj) return;
        if (!confirm(t('confirmDelete', proj.name, proj.port))) return;
        try {
          await api(`/api/projects/${encodeURIComponent(proj.id)}`, { method: 'DELETE' });
          showToast(state.lang === 'ar' ? 'تم حذف المشروع' : 'Project deleted', 'success');
          await fetchOverview();
        } catch (err) {
          showToast(err.message, 'error');
        }
        return;
      }

      const killBtn = e.target.closest('[data-kill-pid]');
      if (killBtn) {
        const pid = Number(killBtn.dataset.killPid);
        const proc = killBtn.dataset.proc;
        const port = killBtn.dataset.port;
        if (!confirm(t('confirmKill', proc, pid, port))) return;
        try {
          await api('/api/actions/kill', { method: 'POST', body: JSON.stringify({ pid }) });
          showToast(state.lang === 'ar' ? `تم إيقاف العملية ${proc}` : `Stopped ${proc}`, 'success');
          await fetchOverview();
        } catch (err) {
          showToast(err.message, 'error');
        }
        return;
      }

      const dockerStopBtn = e.target.closest('[data-docker-stop]');
      if (dockerStopBtn) {
        const container = dockerStopBtn.dataset.dockerStop;
        const port = dockerStopBtn.dataset.port;
        if (!confirm(t('confirmDockerStop', container, port))) return;
        try {
          await api('/api/actions/docker-stop', { method: 'POST', body: JSON.stringify({ container }) });
          showToast(state.lang === 'ar' ? `تم إيقاف حاوية ${container}` : `Stopped container ${container}`, 'success');
          await fetchOverview();
        } catch (err) {
          showToast(err.message, 'error');
        }
        return;
      }

      const regLiveBtn = e.target.closest('[data-register-live]');
      if (regLiveBtn) {
        const port = Number(regLiveBtn.dataset.registerLive);
        const lp = state.overview?.livePorts.find(item => item.port === port);
        if (!lp) return;
        openAddProjectModal({
          deviceId: state.overview.localDeviceId,
          name: lp.suggestedName,
          port: lp.port,
          category: lp.suggestedCategory,
          protocol: lp.suggestedProtocol,
          path: lp.detectedPath || '',
          command: lp.docker ? `docker start ${lp.docker.name}` : '',
          source: lp.source,
          expectedProcess: lp.docker ? lp.docker.name : lp.processName,
          notes: lp.docker ? `Docker: ${lp.docker.image}` : ''
        });
        return;
      }

      const addDiscBtn = e.target.closest('[data-add-discovered]');
      if (addDiscBtn) {
        const flat = getFlatDiscovered();
        const row = flat[Number(addDiscBtn.dataset.addDiscovered)];
        if (!row) return;
        openAddProjectModal({
          deviceId: state.overview.localDeviceId,
          name: row.proj.name,
          port: row.p.port,
          category: row.p.category || row.proj.defaultCategory || 'other',
          path: row.proj.path,
          command: row.p.command || row.proj.defaultCommand || '',
          source: row.proj.stack.includes('Docker') ? 'docker' : 'local',
          notes: `Detected in ${row.p.sources.join(', ')}`
        });
      }
    });
  }

  function startPolling() {
    if (state.refreshTimer) clearInterval(state.refreshTimer);
    state.refreshTimer = setInterval(() => {
      if (state.autoRefresh && !document.hidden) {
        fetchOverview(false);
      }
    }, 10000);
  }

  bindEvents();
  applyThemeAndLang();
  fetchOverview(true);
  startPolling();
})();
