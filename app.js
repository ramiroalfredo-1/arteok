(function () {
  'use strict';

  var Engine = window.ArteOKEngine;
  var Samples = window.ArteOKSamples;
  var Api = window.ArteOKApi;
  var STORAGE_KEY = 'arteok_n1_session_v2';
  var CLIENT_LINK_PREFIX = 'arteok_n2_client_link_';
  var POLL_INTERVAL_MS = 12000;
  var ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2];

  var state = null;
  var appMode = 'demo'; // 'demo' | 'taller' | 'cliente'
  var activeToken = null;
  var activeClientToken = null;
  var pendingDemoFile = null;
  var shareCreateFile = null;
  var pollTimerId = null;
  var commentSaveTimers = {};
  var metaSaveTimer = null;
  var isBusy = false;
  var zoomScale = null;
  var showBleedGuide = false;
  var pinFilter = 'all';
  var els = {};

  function cacheElements() {
    els.roleBadge = document.getElementById('roleBadge');
    els.sampleSelectWrap = document.getElementById('sampleSelectWrap');
    els.sampleSelect = document.getElementById('sampleSelect');
    els.topbarOrderTitle = document.getElementById('topbarOrderTitle');
    els.btnShareOrder = document.getElementById('btnShareOrder');
    els.btnShareOrderLabel = document.getElementById('btnShareOrderLabel');
    els.uploadArtLabel = document.getElementById('uploadArtLabel');
    els.moreMenuWrap = document.getElementById('moreMenuWrap');
    els.dockHonestNote = document.getElementById('dockHonestNote');

    els.feedbackBanner = document.getElementById('feedbackBanner');
    els.imageUploadInput = document.getElementById('imageUploadInput');
    els.jsonImportInput = document.getElementById('jsonImportInput');
    els.btnExportJson = document.getElementById('btnExportJson');
    els.btnResetSession = document.getElementById('btnResetSession');
    els.btnMoreMenu = document.getElementById('btnMoreMenu');
    els.moreMenuDropdown = document.getElementById('moreMenuDropdown');

    els.createShareModal = document.getElementById('createShareModal');
    els.btnCloseCreateShareModal = document.getElementById('btnCloseCreateShareModal');
    els.btnCancelCreateShareModal = document.getElementById('btnCancelCreateShareModal');
    els.shareWorkshopInput = document.getElementById('shareWorkshopInput');
    els.shareWorkshopWhatsappInput = document.getElementById('shareWorkshopWhatsappInput');
    els.shareClientInput = document.getElementById('shareClientInput');
    els.shareJobSkuInput = document.getElementById('shareJobSkuInput');
    els.shareFinishInput = document.getElementById('shareFinishInput');
    els.shareCreateFileInput = document.getElementById('shareCreateFileInput');
    els.shareSelectedFileName = document.getElementById('shareSelectedFileName');
    els.createShareError = document.getElementById('createShareError');
    els.btnSubmitCreateShare = document.getElementById('btnSubmitCreateShare');

    els.shareLinksModal = document.getElementById('shareLinksModal');
    els.btnCloseShareLinksModal = document.getElementById('btnCloseShareLinksModal');
    els.btnDoneShareLinksModal = document.getElementById('btnDoneShareLinksModal');
    els.shareClientLinkSection = document.getElementById('shareClientLinkSection');
    els.shareClientUrlInput = document.getElementById('shareClientUrlInput');
    els.btnCopyClientUrl = document.getElementById('btnCopyClientUrl');
    els.shareAdminUrlInput = document.getElementById('shareAdminUrlInput');
    els.btnCopyAdminUrl = document.getElementById('btnCopyAdminUrl');
    els.btnShareClientWhatsApp = document.getElementById('btnShareClientWhatsApp');

    els.topbarCenter = document.querySelector('.topbar-center');
    els.versionSegmented = document.querySelector('.version-segmented');
    els.mobileVersionMount = document.getElementById('mobileVersionMount');

    els.btnToggleOrderPopover = document.getElementById('btnToggleOrderPopover');
    els.btnCloseOrderPopover = document.getElementById('btnCloseOrderPopover');
    els.orderPopover = document.getElementById('orderPopover');
    els.mobileOrderMount = document.getElementById('mobileOrderMount');
    els.metaGrid = els.orderPopover.querySelector('.meta-grid');
    els.topbarSkuBadge = document.getElementById('topbarSkuBadge');

    els.workbench = document.querySelector('.workbench');
    els.mobileTabs = document.querySelectorAll('.mobile-tab');
    els.mobileTabPinCount = document.getElementById('mobileTabPinCount');

    els.versionTabs = document.getElementById('versionTabs');
    els.btnNewVersion = document.getElementById('btnNewVersion');
    els.versionStatusBadge = document.getElementById('versionStatusBadge');
    els.artEmptyState = document.getElementById('artEmptyState');
    els.artFrame = document.getElementById('artFrame');
    els.artImage = document.getElementById('artImage');
    els.bleedGuideLayer = document.getElementById('bleedGuideLayer');
    els.pinLayer = document.getElementById('pinLayer');
    els.canvasHint = document.getElementById('canvasHint');
    els.imageMetaInfo = document.getElementById('imageMetaInfo');

    els.btnZoomOut = document.getElementById('btnZoomOut');
    els.btnZoomIn = document.getElementById('btnZoomIn');
    els.btnZoomFit = document.getElementById('btnZoomFit');
    els.zoomLabel = document.getElementById('zoomLabel');
    els.btnToggleBleed = document.getElementById('btnToggleBleed');

    els.metaWorkshop = document.getElementById('metaWorkshop');
    els.metaWorkshopWhatsapp = document.getElementById('metaWorkshopWhatsapp');
    els.metaClient = document.getElementById('metaClient');
    els.metaJobSku = document.getElementById('metaJobSku');
    els.metaFinish = document.getElementById('metaFinish');
    els.saveStatusBadge = document.getElementById('saveStatusBadge');
    els.inspectorDock = document.getElementById('inspectorDock');
    els.btnWhatsAppLabel = document.getElementById('btnWhatsAppLabel');

    els.filterTabs = document.querySelectorAll('.filter-tab');
    els.filterCountAll = document.getElementById('filterCountAll');
    els.filterCountPending = document.getElementById('filterCountPending');
    els.filterCountFixed = document.getElementById('filterCountFixed');
    els.pinList = document.getElementById('pinList');
    els.pinListEmpty = document.getElementById('pinListEmpty');

    els.dockUnapprovedBox = document.getElementById('dockUnapprovedBox');
    els.btnOpenApproveModal = document.getElementById('btnOpenApproveModal');
    els.approvedSummaryBox = document.getElementById('approvedSummaryBox');
    els.approvedDateText = document.getElementById('approvedDateText');
    els.approvedByText = document.getElementById('approvedByText');
    els.approvedHashText = document.getElementById('approvedHashText');
    els.btnCopyHash = document.getElementById('btnCopyHash');
    els.btnPrintCert = document.getElementById('btnPrintCert');
    els.btnUnlockVersion = document.getElementById('btnUnlockVersion');

    els.btnWhatsApp = document.getElementById('btnWhatsApp');
    els.btnCopyWhatsApp = document.getElementById('btnCopyWhatsApp');

    els.approvalModal = document.getElementById('approvalModal');
    els.btnCloseApproveModal = document.getElementById('btnCloseApproveModal');
    els.btnCancelApproveModal = document.getElementById('btnCancelApproveModal');
    els.chkText = document.getElementById('chkText');
    els.chkPrices = document.getElementById('chkPrices');
    els.chkSpecs = document.getElementById('chkSpecs');
    els.approverNameInput = document.getElementById('approverNameInput');
    els.pendingApproveWarning = document.getElementById('pendingApproveWarning');
    els.pendingApproveWarningText = document.getElementById('pendingApproveWarningText');
    els.btnConfirmApproveAnyway = document.getElementById('btnConfirmApproveAnyway');
    els.btnCancelApproveAnyway = document.getElementById('btnCancelApproveAnyway');
    els.modalFeedback = document.getElementById('modalFeedback');
    els.btnApproveArt = document.getElementById('btnApproveArt');

    els.certJobTitle = document.getElementById('certJobTitle');
    els.certWorkshop = document.getElementById('certWorkshop');
    els.certClient = document.getElementById('certClient');
    els.certVersion = document.getElementById('certVersion');
    els.certFinish = document.getElementById('certFinish');
    els.certApprover = document.getElementById('certApprover');
    els.certDate = document.getElementById('certDate');
    els.certHash = document.getElementById('certHash');
    els.certImage = document.getElementById('certImage');
    els.certPinList = document.getElementById('certPinList');
  }

  function syncResponsiveMounts() {
    var isMobile = window.innerWidth < 960;
    if (isMobile) {
      if (els.versionSegmented.parentElement !== els.mobileVersionMount) {
        els.mobileVersionMount.appendChild(els.versionSegmented);
      }
      if (els.metaGrid.parentElement !== els.mobileOrderMount) {
        els.mobileOrderMount.appendChild(els.metaGrid);
      }
      els.orderPopover.hidden = true;
      els.btnToggleOrderPopover.setAttribute('aria-expanded', 'false');
    } else {
      if (els.versionSegmented.parentElement !== els.topbarCenter) {
        els.topbarCenter.appendChild(els.versionSegmented);
      }
      if (els.metaGrid.parentElement !== els.orderPopover) {
        els.orderPopover.appendChild(els.metaGrid);
      }
    }
  }

  function showFeedback(message, type) {
    if (!message) {
      els.feedbackBanner.hidden = true;
      els.feedbackBanner.textContent = '';
      return;
    }
    els.feedbackBanner.textContent = message;
    els.feedbackBanner.className = 'feedback-banner ' + (type === 'error' ? 'is-error' : type === 'success' ? 'is-success' : 'is-info');
    els.feedbackBanner.hidden = false;
  }

  function saveToStorage() {
    if (appMode !== 'demo') return;
    try {
      localStorage.setItem(STORAGE_KEY, Engine.exportProjectJson(state));
    } catch (_) {}
  }

  function loadFromStorage() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var res = Engine.importProjectJson(raw);
      return res.ok ? res.state : null;
    } catch (_) {
      return null;
    }
  }

  function parseRouteFromHash() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#taller=') === 0) {
      var t = decodeURIComponent(hash.slice(8)).trim();
      if (t) return { mode: 'taller', token: t };
    }
    if (hash.indexOf('#cliente=') === 0) {
      var c = decodeURIComponent(hash.slice(9)).trim();
      if (c) return { mode: 'cliente', token: c };
    }
    return { mode: 'demo', token: null };
  }

  function buildBasePageUrl() {
    return window.location.origin + window.location.pathname;
  }

  function buildRoleLink(role, token) {
    var prefix = role === 'taller' ? '#taller=' : '#cliente=';
    return buildBasePageUrl() + prefix + encodeURIComponent(token);
  }

  function saveClientTokenForProject(projectId, clientToken) {
    if (!projectId || !clientToken) return;
    try {
      localStorage.setItem(CLIENT_LINK_PREFIX + projectId, clientToken);
    } catch (_) {}
  }

  function loadClientTokenForProject(projectId) {
    if (!projectId) return null;
    try {
      return localStorage.getItem(CLIENT_LINK_PREFIX + projectId) || null;
    } catch (_) {
      return null;
    }
  }

  function applyServerPayload(payload, preserveActiveVersion) {
    var prevActiveId = preserveActiveVersion && state ? state.activeVersionId : null;
    var prevSelectedPinId = state ? state.selectedPinId : null;
    var proj = payload.project;
    var versionsMap = {};
    var versionOrder = [];

    (payload.versions || []).forEach(function (v) {
      var vid = v.label || ('v' + v.version_number);
      versionOrder.push(vid);
      versionsMap[vid] = {
        id: vid,
        serverId: v.id,
        versionNumber: v.version_number,
        label: vid,
        imageName: v.file_name,
        imageDataUrl: v.signed_url || '',
        sha256: v.sha256_hex || '',
        pins: (v.pins || []).map(function (p) {
          return {
            id: p.id,
            number: p.pin_number,
            xPct: Number(p.x_pct),
            yPct: Number(p.y_pct),
            category: p.category || 'Otro',
            comment: p.comment || '',
            status: p.status === 'resolved' ? 'fixed' : 'pending'
          };
        }),
        approved: v.status === 'approved',
        approval: v.status === 'approved' ? {
          approverName: v.approved_by || '',
          approvedAtIso: v.approved_at || '',
          sha256: v.sha256_hex || ''
        } : null
      };
    });

    var serverActiveId = 'v' + (proj.active_version_number || 1);
    var nextActiveId = (prevActiveId && versionsMap[prevActiveId])
      ? prevActiveId
      : (versionsMap[serverActiveId] ? serverActiveId : (versionOrder[versionOrder.length - 1] || 'v1'));

    var activeVer = versionsMap[nextActiveId];
    var stillHasPin = activeVer && prevSelectedPinId && activeVer.pins.some(function (p) {
      return p.id === prevSelectedPinId;
    });

    state = {
      schemaVersion: 1,
      serverProjectId: proj.id,
      serverExpiresAt: proj.expires_at,
      activeSampleId: null,
      activeVersionId: nextActiveId,
      selectedPinId: stillHasPin ? prevSelectedPinId : (activeVer && activeVer.pins[0] ? activeVer.pins[0].id : null),
      meta: {
        workshop: proj.workshop || '',
        workshopWhatsapp: proj.workshop_whatsapp || '',
        client: proj.client || '',
        jobSku: proj.job_sku || '',
        finish: proj.finish || ''
      },
      versionOrder: versionOrder,
      versions: versionsMap
    };

    if (!activeClientToken && proj.id) {
      activeClientToken = loadClientTokenForProject(proj.id);
    }
  }

  function renderModeChrome() {
    var isDemo = appMode === 'demo';
    var isTaller = appMode === 'taller';
    var isCliente = appMode === 'cliente';

    els.roleBadge.hidden = isDemo;
    if (isTaller) {
      els.roleBadge.textContent = 'Taller';
      els.roleBadge.className = 'role-chip is-taller';
    } else if (isCliente) {
      els.roleBadge.textContent = 'Cliente';
      els.roleBadge.className = 'role-chip is-cliente';
    }

    els.sampleSelectWrap.hidden = !isDemo;
    els.topbarOrderTitle.hidden = isDemo;
    if (!isDemo && state) {
      var titleParts = [state.meta.jobSku || 'Pedido'];
      if (isTaller && state.meta.client) titleParts.push(state.meta.client);
      if (isCliente && state.meta.workshop) titleParts.push(state.meta.workshop);
      els.topbarOrderTitle.textContent = titleParts.join(' · ');
    }

    els.btnShareOrder.hidden = isCliente;
    els.btnShareOrderLabel.textContent = isTaller ? 'Compartir' : 'Crear enlace';
    els.uploadArtLabel.hidden = isCliente;
    els.btnNewVersion.hidden = isCliente;
    els.moreMenuWrap.hidden = !isDemo;
    els.btnUnlockVersion.hidden = isCliente;

    els.metaWorkshop.readOnly = isCliente;
    els.metaWorkshopWhatsapp.readOnly = isCliente;
    els.metaClient.readOnly = isCliente;
    els.metaJobSku.readOnly = isCliente;
    els.metaFinish.readOnly = isCliente;
    if (isDemo) {
      els.saveStatusBadge.hidden = true;
    }

    els.dockHonestNote.textContent = isDemo
      ? 'Modo demo local en este navegador. Crea un pedido compartible para enviar enlaces reales.'
      : 'Enlace activo por 30 días. Constancia comercial de aprobación (no notarial).';
  }

  function populateSampleSelect() {
    els.sampleSelect.textContent = '';
    var customOpt = document.createElement('option');
    customOpt.value = '';
    customOpt.textContent = 'Arte personalizado';
    els.sampleSelect.appendChild(customOpt);

    Samples.SAMPLES.forEach(function (sample) {
      var opt = document.createElement('option');
      opt.value = sample.id;
      opt.textContent = sample.buttonLabel;
      els.sampleSelect.appendChild(opt);
    });
  }

  function renderSampleSelect() {
    els.sampleSelect.value = state.activeSampleId || '';
  }

  function setSaveStatus(status) {
    if (appMode === 'demo' || !els.saveStatusBadge) {
      if (els.saveStatusBadge) els.saveStatusBadge.hidden = true;
      return;
    }
    if (!status) {
      els.saveStatusBadge.hidden = true;
      els.saveStatusBadge.textContent = '';
      return;
    }
    els.saveStatusBadge.hidden = false;
    if (status === 'saving') {
      els.saveStatusBadge.className = 'save-status-badge is-saving';
      els.saveStatusBadge.textContent = 'Guardando…';
    } else if (status === 'saved') {
      els.saveStatusBadge.className = 'save-status-badge is-saved';
      els.saveStatusBadge.textContent = appMode === 'cliente' ? 'Guardado en el taller ✓' : 'Guardado ✓';
    } else if (status === 'error') {
      els.saveStatusBadge.className = 'save-status-badge is-error';
      els.saveStatusBadge.textContent = 'Error al guardar';
    }
  }

  function renderMeta() {
    var sku = state.meta.jobSku || 'Sin SKU';
    els.topbarSkuBadge.textContent = sku;
    els.metaWorkshop.value = state.meta.workshop || '';
    els.metaWorkshopWhatsapp.value = state.meta.workshopWhatsapp || '';
    els.metaClient.value = state.meta.client || '';
    els.metaJobSku.value = state.meta.jobSku || '';
    els.metaFinish.value = state.meta.finish || '';
  }

  function renderVersionTabs() {
    els.versionTabs.textContent = '';
    state.versionOrder.forEach(function (vid) {
      var v = state.versions[vid];
      if (!v) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'version-tab' + (vid === state.activeVersionId ? ' is-active' : '');
      btn.textContent = v.label + (v.approved ? ' ✓' : '');
      btn.setAttribute('data-version-id', vid);
      btn.addEventListener('click', function () {
        state = Engine.switchVersion(state, vid);
        saveToStorage();
        renderAll();
        if (appMode === 'taller' && activeToken) {
          Api.updateProject(activeToken, { active_version_number: v.versionNumber || 1 }).catch(function () {});
        }
      });
      els.versionTabs.appendChild(btn);
    });
  }

  function applyZoom() {
    if (zoomScale === null) {
      els.artFrame.classList.remove('is-zoomed');
      els.artImage.style.width = '';
      els.zoomLabel.textContent = 'Auto';
    } else {
      var baseW = els.artImage.naturalWidth || 800;
      els.artFrame.classList.add('is-zoomed');
      els.artImage.style.width = Math.round(baseW * zoomScale) + 'px';
      els.zoomLabel.textContent = Math.round(zoomScale * 100) + ' %';
    }
  }

  function renderCanvas() {
    var ver = Engine.getActiveVersion(state);
    var hasImage = Boolean(ver && ver.imageDataUrl);
    var isApproved = Boolean(ver && ver.approved);

    els.versionStatusBadge.textContent = isApproved ? 'Aprobado' : 'En revisión';
    els.versionStatusBadge.className = 'status-pill ' + (isApproved ? 'status-approved' : 'status-review');

    els.artEmptyState.hidden = hasImage;
    els.artFrame.hidden = !hasImage;
    els.artFrame.classList.toggle('is-locked', isApproved);
    els.bleedGuideLayer.hidden = !showBleedGuide;
    els.btnToggleBleed.setAttribute('aria-pressed', showBleedGuide ? 'true' : 'false');

    if (!hasImage) {
      els.artImage.removeAttribute('src');
      els.pinLayer.textContent = '';
      els.canvasHint.textContent = 'Elige un arte arriba';
      els.imageMetaInfo.textContent = '';
      return;
    }

    if (els.artImage.getAttribute('src') !== ver.imageDataUrl) {
      els.artImage.setAttribute('src', ver.imageDataUrl);
    }
    applyZoom();
    els.imageMetaInfo.textContent = ver.imageName ? ver.imageName : 'Imagen local';
    els.canvasHint.textContent = isApproved ? 'Versión bloqueada' : 'Clic en el arte para anotar';

    els.pinLayer.textContent = '';
    ver.pins.forEach(function (pin) {
      var wrap = document.createElement('div');
      wrap.className = 'art-pin-wrap';
      wrap.style.left = pin.xPct + '%';
      wrap.style.top = pin.yPct + '%';

      var pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = 'art-pin' +
        (pin.status === 'fixed' ? ' is-fixed' : '') +
        (pin.id === state.selectedPinId ? ' is-selected' : '');
      var numSpan = document.createElement('span');
      numSpan.textContent = String(pin.number);
      pinBtn.appendChild(numSpan);
      pinBtn.setAttribute('aria-label', 'Pin #' + pin.number + ': ' + (pin.comment || pin.category));
      pinBtn.setAttribute('data-pin-id', pin.id);
      pinBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        state.selectedPinId = pin.id;
        saveToStorage();
        renderPins();
        renderCanvasPinsSelection();
      });

      var tooltip = document.createElement('div');
      tooltip.className = 'pin-tooltip';
      var tipHead = document.createElement('span');
      tipHead.className = 'pin-tooltip-head';
      tipHead.textContent = '#' + pin.number + ' · ' + pin.category;
      var tipBody = document.createElement('span');
      tipBody.className = 'pin-tooltip-body';
      tipBody.textContent = pin.comment || '(Sin comentario)';
      tooltip.appendChild(tipHead);
      tooltip.appendChild(tipBody);

      wrap.appendChild(pinBtn);
      wrap.appendChild(tooltip);
      els.pinLayer.appendChild(wrap);
    });
  }

  function renderCanvasPinsSelection() {
    var nodes = els.pinLayer.querySelectorAll('.art-pin');
    for (var i = 0; i < nodes.length; i++) {
      var id = nodes[i].getAttribute('data-pin-id');
      nodes[i].classList.toggle('is-selected', id === state.selectedPinId);
    }
  }

  function createSvgIcon(pathD, size) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', String(size || 14));
    svg.setAttribute('height', String(size || 14));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', pathD);
    svg.appendChild(p);
    return svg;
  }

  function buildInlineEditor(pin, locked) {
    var box = document.createElement('div');
    box.className = 'pin-inline-editor';

    var controlsRow = document.createElement('div');
    controlsRow.className = 'pin-inline-controls';

    // Pendiente / Corregido switch (oculto para cliente; solo taller y demo)
    if (appMode !== 'cliente') {
      var statusSwitch = document.createElement('div');
      statusSwitch.className = 'pin-status-switch';
      statusSwitch.setAttribute('role', 'group');
      statusSwitch.setAttribute('aria-label', 'Estado del pin');

      var btnPending = document.createElement('button');
      btnPending.type = 'button';
      btnPending.className = 'status-switch-btn' + (pin.status === 'pending' ? ' is-active' : '');
      btnPending.setAttribute('data-status', 'pending');
      btnPending.textContent = 'Pendiente';
      btnPending.disabled = locked;
      btnPending.addEventListener('click', function () {
        handlePinStatusChange(pin.id, 'pending');
      });

      var btnFixed = document.createElement('button');
      btnFixed.type = 'button';
      btnFixed.className = 'status-switch-btn' + (pin.status === 'fixed' ? ' is-active' : '');
      btnFixed.setAttribute('data-status', 'fixed');
      btnFixed.textContent = 'Corregido';
      btnFixed.disabled = locked;
      btnFixed.addEventListener('click', function () {
        handlePinStatusChange(pin.id, 'fixed');
      });

      statusSwitch.appendChild(btnPending);
      statusSwitch.appendChild(btnFixed);
      controlsRow.appendChild(statusSwitch);
    } else {
      var roleStatusNote = document.createElement('span');
      roleStatusNote.className = 'pin-card-status ' + (pin.status === 'fixed' ? 'is-fixed' : 'is-pending');
      roleStatusNote.textContent = pin.status === 'fixed' ? 'Corregido por taller' : 'Pendiente';
      controlsRow.appendChild(roleStatusNote);
    }

    // Delete button
    var btnDel = document.createElement('button');
    btnDel.type = 'button';
    btnDel.className = 'btn-icon-subtle';
    btnDel.title = 'Eliminar pin';
    btnDel.setAttribute('aria-label', 'Eliminar pin');
    btnDel.disabled = locked;
    btnDel.appendChild(createSvgIcon('M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6', 14));
    btnDel.addEventListener('click', function () {
      handlePinDelete(pin.id);
    });

    controlsRow.appendChild(btnDel);

    // Custom category select + coords
    var metaRow = document.createElement('div');
    metaRow.className = 'pin-inline-meta-row';

    var selWrap = document.createElement('div');
    selWrap.className = 'select-wrap';
    var sel = document.createElement('select');
    sel.className = 'custom-select';
    sel.setAttribute('aria-label', 'Categoría del pin');
    sel.disabled = locked;
    Engine.PIN_CATEGORIES.forEach(function (cat) {
      var opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      sel.appendChild(opt);
    });
    sel.value = pin.category;
    sel.addEventListener('change', function () {
      state = Engine.updatePin(state, pin.id, { category: sel.value }).state;
      saveToStorage();
      renderCanvas();
      renderPins();
      renderApprovalAndOutputs();
      if (appMode !== 'demo' && activeToken) {
        setSaveStatus('saving');
        Api.updatePin(activeToken, pin.id, { category: sel.value }).then(function () {
          setSaveStatus('saved');
        }).catch(function (err) {
          setSaveStatus('error');
          showFeedback(err.message, 'error');
        });
      }
    });
    var chev = createSvgIcon('M6 9l6 6 6-6', 13);
    chev.classList.add('select-chevron');
    selWrap.appendChild(sel);
    selWrap.appendChild(chev);

    var coords = document.createElement('span');
    coords.className = 'mono-meta';
    coords.textContent = pin.xPct + '%, ' + pin.yPct + '%';

    metaRow.appendChild(selWrap);
    metaRow.appendChild(coords);

    // Comment textarea (no resize handle)
    var textarea = document.createElement('textarea');
    textarea.className = 'pin-textarea';
    textarea.rows = 2;
    textarea.maxLength = 400;
    textarea.placeholder = 'Describe qué corregir o confirmar...';
    textarea.value = pin.comment || '';
    textarea.disabled = locked;
    textarea.setAttribute('aria-label', 'Comentario del pin #' + pin.number);
    textarea.addEventListener('input', function () {
      state = Engine.updatePin(state, pin.id, { comment: textarea.value }).state;
      saveToStorage();
      var summaryP = box.parentElement.querySelector('.pin-card-comment');
      if (summaryP) {
        summaryP.textContent = textarea.value.trim() || '(Sin comentario todavía)';
      }
      var tooltipBody = els.pinLayer.querySelector('[data-pin-id="' + pin.id + '"] ~ .pin-tooltip .pin-tooltip-body');
      if (tooltipBody) {
        tooltipBody.textContent = textarea.value.trim() || '(Sin comentario)';
      }
      renderApprovalAndOutputs();
      if (appMode !== 'demo' && activeToken) {
        setSaveStatus('saving');
        clearTimeout(commentSaveTimers[pin.id]);
        var nextText = textarea.value;
        commentSaveTimers[pin.id] = setTimeout(function () {
          Api.updatePin(activeToken, pin.id, { comment: nextText }).then(function () {
            setSaveStatus('saved');
          }).catch(function (err) {
            setSaveStatus('error');
            showFeedback(err.message, 'error');
          });
        }, 450);
      }
    });

    box.appendChild(controlsRow);
    box.appendChild(metaRow);
    box.appendChild(textarea);
    return box;
  }

  function renderPins(focusTextarea) {
    var ver = Engine.getActiveVersion(state);
    var counts = Engine.getPinCounts(ver);
    els.filterCountAll.textContent = String(counts.total);
    els.filterCountPending.textContent = String(counts.pending);
    els.filterCountFixed.textContent = String(counts.fixed);
    els.mobileTabPinCount.textContent = String(counts.total);

    for (var f = 0; f < els.filterTabs.length; f++) {
      var tabFilter = els.filterTabs[f].getAttribute('data-filter');
      var isAct = tabFilter === pinFilter;
      els.filterTabs[f].classList.toggle('is-active', isAct);
      els.filterTabs[f].setAttribute('aria-selected', isAct ? 'true' : 'false');
    }

    els.pinList.textContent = '';
    var pins = ver ? ver.pins.filter(function (p) {
      if (pinFilter === 'pending') return p.status !== 'fixed';
      if (pinFilter === 'fixed') return p.status === 'fixed';
      return true;
    }) : [];

    if (pins.length === 0) {
      els.pinListEmpty.hidden = false;
      return;
    }
    els.pinListEmpty.hidden = true;

    var locked = Boolean(ver && ver.approved);

    pins.forEach(function (pin) {
      var isSelected = pin.id === state.selectedPinId;
      var li = document.createElement('li');
      li.className = 'pin-card' + (isSelected ? ' is-selected' : '');
      li.setAttribute('data-list-pin-id', pin.id);

      var row = document.createElement('div');
      row.className = 'pin-card-row';

      var sumBtn = document.createElement('button');
      sumBtn.type = 'button';
      sumBtn.className = 'pin-card-summary';

      var badge = document.createElement('span');
      badge.className = 'pin-badge' + (pin.status === 'fixed' ? ' is-fixed' : '');
      badge.textContent = String(pin.number);

      var main = document.createElement('div');
      main.className = 'pin-card-main';

      var meta = document.createElement('div');
      meta.className = 'pin-card-meta';
      var catSpan = document.createElement('span');
      catSpan.className = 'pin-card-cat';
      catSpan.textContent = pin.category;
      var statusSpan = document.createElement('span');
      statusSpan.className = 'pin-card-status ' + (pin.status === 'fixed' ? 'is-fixed' : 'is-pending');
      statusSpan.textContent = pin.status === 'fixed' ? 'Corregido' : 'Pendiente';
      meta.appendChild(catSpan);
      meta.appendChild(statusSpan);

      var commentP = document.createElement('p');
      commentP.className = 'pin-card-comment';
      commentP.textContent = pin.comment || '(Sin comentario todavía)';

      main.appendChild(meta);
      main.appendChild(commentP);
      sumBtn.appendChild(badge);
      sumBtn.appendChild(main);

      sumBtn.addEventListener('click', function () {
        state.selectedPinId = pin.id;
        saveToStorage();
        renderPins();
        renderCanvasPinsSelection();
      });

      row.appendChild(sumBtn);

      if (!locked && appMode !== 'cliente') {
        var quickBtn = document.createElement('button');
        quickBtn.type = 'button';
        quickBtn.className = 'pin-quick-check' + (pin.status === 'fixed' ? ' is-fixed' : '');
        quickBtn.title = pin.status === 'fixed' ? 'Marcar como pendiente' : 'Marcar como corregido';
        quickBtn.setAttribute('aria-label', quickBtn.title);
        quickBtn.appendChild(createSvgIcon('M20 6L9 17l-5-5', 13));
        quickBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var nextStatus = pin.status === 'fixed' ? 'pending' : 'fixed';
          handlePinStatusChange(pin.id, nextStatus);
        });
        row.appendChild(quickBtn);
      }

      li.appendChild(row);

      if (isSelected) {
        var editor = buildInlineEditor(pin, locked);
        li.appendChild(editor);
        if (focusTextarea) {
          setTimeout(function () {
            var ta = editor.querySelector('.pin-textarea');
            if (ta) ta.focus();
          }, 0);
        }
      }

      els.pinList.appendChild(li);
    });
  }

  function renderApprovalAndOutputs() {
    var ver = Engine.getActiveVersion(state);
    var isApproved = Boolean(ver && ver.approved && ver.approval);
    var hasImage = Boolean(ver && ver.imageDataUrl);
    var counts = Engine.getPinCounts(ver);
    var clientHasPending = appMode === 'cliente' && !isApproved && counts.pending > 0;

    els.dockUnapprovedBox.hidden = isApproved;
    els.approvedSummaryBox.hidden = !isApproved;
    els.btnOpenApproveModal.disabled = !hasImage;

    if (els.inspectorDock) {
      els.inspectorDock.classList.toggle('is-client-review-priority', clientHasPending);
    }

    if (clientHasPending) {
      els.btnOpenApproveModal.className = 'btn btn-secondary btn-block btn-approve-cta';
      els.btnWhatsApp.className = 'btn btn-dark btn-whatsapp-primary';
      els.btnWhatsAppLabel.textContent = 'Enviar observaciones por WhatsApp';
    } else {
      els.btnOpenApproveModal.className = 'btn btn-dark btn-block btn-approve-cta';
      els.btnWhatsApp.className = 'btn btn-whatsapp-secondary';
      if (appMode === 'taller') {
        if (isApproved) {
          els.btnWhatsAppLabel.textContent = 'Enviar constancia por WhatsApp';
        } else if (ver && ver.versionNumber > 1) {
          els.btnWhatsAppLabel.textContent = 'Avisar ' + ver.label + ' por WhatsApp';
        } else {
          els.btnWhatsAppLabel.textContent = 'Enviar al cliente por WhatsApp';
        }
      } else {
        els.btnWhatsAppLabel.textContent = 'Enviar por WhatsApp';
      }
    }

    if (isApproved) {
      els.approvedByText.textContent = 'Aprobado por ' + ver.approval.approverName;
      els.approvedDateText.textContent = Engine.formatLocalDate(ver.approval.approvedAtIso);
      els.approvedHashText.textContent = ver.approval.sha256;
      populatePrintCertificate(ver);
    }

    els.btnWhatsApp.setAttribute('href', buildContextualWhatsAppUrl());
  }

  function buildContextualWhatsAppText() {
    if (appMode === 'taller') {
      var ver = Engine.getActiveVersion(state);
      var verLabel = ver ? ver.label : 'v1';
      var sku = (state && state.meta && state.meta.jobSku) ? state.meta.jobSku : 'tu arte';
      var clientUrl = activeClientToken ? buildRoleLink('cliente', activeClientToken) : '';
      if (ver && ver.approved) {
        return Engine.buildWhatsAppText(state);
      }
      if (ver && ver.versionNumber > 1) {
        return 'Hola, ya subimos la nueva versión (' + verLabel + ') de ' + sku + ' en el mismo enlace para tu revisión' +
          (clientUrl ? ': ' + clientUrl : '.');
      }
      return 'Hola, te comparto el arte (' + verLabel + ') de ' + sku + ' para revisión y aprobación' +
        (clientUrl ? ': ' + clientUrl : '.');
    }
    return Engine.buildWhatsAppText(state);
  }

  function buildContextualWhatsAppUrl() {
    var text = encodeURIComponent(buildContextualWhatsAppText());
    if (appMode === 'cliente' && state && state.meta && state.meta.workshopWhatsapp) {
      var digits = String(state.meta.workshopWhatsapp).replace(/[^0-9]/g, '');
      if (digits.length >= 7) {
        return 'https://wa.me/' + digits + '?text=' + text;
      }
    }
    return 'https://wa.me/?text=' + text;
  }

  function populatePrintCertificate(ver) {
    if (!ver || !ver.approval) return;
    var meta = state.meta || {};
    els.certJobTitle.textContent = meta.jobSku || 'Arte sin código';
    els.certWorkshop.textContent = meta.workshop || 'Taller gráfico';
    els.certClient.textContent = meta.client || 'Cliente por definir';
    els.certVersion.textContent = ver.label;
    els.certFinish.textContent = meta.finish || 'No especificado';
    els.certApprover.textContent = ver.approval.approverName;
    els.certDate.textContent = Engine.formatLocalDate(ver.approval.approvedAtIso);
    els.certHash.textContent = ver.approval.sha256;
    els.certImage.setAttribute('src', ver.imageDataUrl);

    els.certPinList.textContent = '';
    if (ver.pins.length === 0) {
      var emptyLi = document.createElement('li');
      emptyLi.textContent = 'Sin observaciones registradas en esta versión.';
      els.certPinList.appendChild(emptyLi);
    } else {
      ver.pins.forEach(function (p) {
        var li = document.createElement('li');
        var statusTxt = p.status === 'fixed' ? 'Corregido' : 'Pendiente';
        li.textContent = '#' + p.number + ' [' + p.category + '] (' + statusTxt + '): ' + (p.comment || '(sin comentario)');
        els.certPinList.appendChild(li);
      });
    }
  }

  function renderAll(focusTextarea) {
    renderModeChrome();
    renderSampleSelect();
    renderMeta();
    renderVersionTabs();
    renderCanvas();
    renderPins(focusTextarea);
    renderApprovalAndOutputs();
  }

  function setMoreMenuOpen(open) {
    els.moreMenuDropdown.hidden = !open;
    els.btnMoreMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function setOrderPopoverOpen(open) {
    els.orderPopover.hidden = !open;
    els.btnToggleOrderPopover.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function openApprovalModal() {
    var ver = Engine.getActiveVersion(state);
    if (!ver || !ver.imageDataUrl) {
      showFeedback('Carga o selecciona un arte antes de aprobar.', 'error');
      return;
    }
    els.modalFeedback.hidden = true;
    els.pendingApproveWarning.hidden = true;
    els.approvalModal.hidden = false;
    els.chkText.focus();
  }

  function closeApprovalModal() {
    els.approvalModal.hidden = true;
    els.modalFeedback.hidden = true;
    els.pendingApproveWarning.hidden = true;
  }

  function getChecklistValues() {
    return {
      textChecked: els.chkText.checked,
      pricesChecked: els.chkPrices.checked,
      specsChecked: els.chkSpecs.checked
    };
  }

  function handlePinStatusChange(pinId, nextStatus) {
    state = Engine.updatePin(state, pinId, { status: nextStatus }).state;
    saveToStorage();
    renderCanvas();
    renderPins();
    renderApprovalAndOutputs();

    if (appMode !== 'demo' && activeToken) {
      setSaveStatus('saving');
      var apiStatus = nextStatus === 'fixed' ? 'resolved' : 'open';
      Api.updatePin(activeToken, pinId, { status: apiStatus }).then(function (payload) {
        applyServerPayload(payload, true);
        setSaveStatus('saved');
        renderAll();
      }).catch(function (err) {
        setSaveStatus('error');
        showFeedback(err.message, 'error');
      });
    }
  }

  function handlePinDelete(pinId) {
    if (appMode !== 'demo' && activeToken) {
      if (isBusy) return;
      isBusy = true;
      setSaveStatus('saving');
      Api.deletePin(activeToken, pinId).then(function (payload) {
        applyServerPayload(payload, true);
        setSaveStatus('saved');
        renderAll();
      }).catch(function (err) {
        setSaveStatus('error');
        showFeedback(err.message, 'error');
      }).finally(function () {
        isBusy = false;
      });
      return;
    }

    var res = Engine.deletePin(state, pinId);
    if (res.error) {
      showFeedback(res.error, 'error');
      return;
    }
    state = res.state;
    saveToStorage();
    renderAll();
  }

  function openCreateShareModal() {
    els.createShareError.hidden = true;
    els.shareWorkshopInput.value = (state && state.meta && state.meta.workshop) || '';
    els.shareWorkshopWhatsappInput.value = (state && state.meta && state.meta.workshopWhatsapp) || '';
    els.shareClientInput.value = (state && state.meta && state.meta.client) || '';
    els.shareJobSkuInput.value = (state && state.meta && state.meta.jobSku) || '';
    els.shareFinishInput.value = (state && state.meta && state.meta.finish) || '';
    shareCreateFile = pendingDemoFile || null;
    els.shareSelectedFileName.textContent = shareCreateFile
      ? shareCreateFile.name
      : 'Ningún archivo PNG/JPG/WebP seleccionado';
    els.createShareModal.hidden = false;
    els.shareWorkshopInput.focus();
  }

  function closeCreateShareModal() {
    els.createShareModal.hidden = true;
    els.createShareError.hidden = true;
  }

  function openShareLinksModal() {
    var adminUrl = activeToken ? buildRoleLink('taller', activeToken) : '';
    var clientUrl = activeClientToken ? buildRoleLink('cliente', activeClientToken) : '';

    els.shareAdminUrlInput.value = adminUrl;
    if (clientUrl) {
      els.shareClientLinkSection.hidden = false;
      els.shareClientUrlInput.value = clientUrl;
    } else {
      els.shareClientLinkSection.hidden = true;
      els.shareClientUrlInput.value = '';
    }
    els.btnShareClientWhatsApp.setAttribute('href', buildContextualWhatsAppUrl());
    els.shareLinksModal.hidden = false;
  }

  function closeShareLinksModal() {
    els.shareLinksModal.hidden = true;
  }

  function syncFromServer(silent) {
    if (appMode === 'demo' || !activeToken) return Promise.resolve();
    var activeEl = document.activeElement;
    if (silent && activeEl && (activeEl.classList.contains('pin-textarea') || activeEl.closest('.meta-grid'))) {
      return Promise.resolve();
    }
    return Api.getProject(activeToken).then(function (payload) {
      applyServerPayload(payload, true);
      renderAll();
    }).catch(function (err) {
      if (!silent) {
        showFeedback(err.message, 'error');
        if (err.status === 404) {
          stopPolling();
          state = Engine.createInitialState();
          renderAll();
        }
      }
    });
  }

  function startPolling() {
    stopPolling();
    if (appMode === 'demo' || !activeToken) return;
    pollTimerId = setInterval(function () {
      if (!document.hidden) {
        syncFromServer(true);
      }
    }, POLL_INTERVAL_MS);
  }

  function stopPolling() {
    if (pollTimerId !== null) {
      clearInterval(pollTimerId);
      pollTimerId = null;
    }
  }

  function performApproval() {
    if (appMode !== 'demo' && activeToken) {
      var ver = Engine.getActiveVersion(state);
      var check = Engine.canApproveVersion(state, getChecklistValues(), els.approverNameInput.value);
      if (!check.ok) {
        els.modalFeedback.textContent = check.reason;
        els.modalFeedback.hidden = false;
        return;
      }
      if (!ver || !ver.serverId) return;
      els.btnApproveArt.disabled = true;
      els.btnConfirmApproveAnyway.disabled = true;
      Api.approveVersion(activeToken, ver.serverId, els.approverNameInput.value.trim(), getChecklistValues())
        .then(function (payload) {
          applyServerPayload(payload, true);
          closeApprovalModal();
          showFeedback('Versión aprobada y bloqueada en servidor. Constancia con huella SHA-256 lista.', 'success');
          renderAll();
        })
        .catch(function (err) {
          els.modalFeedback.textContent = err.message;
          els.modalFeedback.hidden = false;
        })
        .finally(function () {
          els.btnApproveArt.disabled = false;
          els.btnConfirmApproveAnyway.disabled = false;
        });
      return;
    }

    var res = Engine.approveVersion(state, getChecklistValues(), els.approverNameInput.value);
    if (res.error) {
      els.modalFeedback.textContent = res.error;
      els.modalFeedback.hidden = false;
      return;
    }
    state = res.state;
    saveToStorage();
    closeApprovalModal();
    showFeedback('Versión aprobada y bloqueada. Constancia con huella SHA-256 lista.', 'success');
    renderAll();
  }

  function bindEvents() {
    window.addEventListener('resize', syncResponsiveMounts);

    els.sampleSelect.addEventListener('change', function () {
      var id = els.sampleSelect.value;
      if (!id) return;
      var sample = Samples.getSampleById(id);
      if (!sample) return;
      state = sample.buildState();
      zoomScale = null;
      pinFilter = 'all';
      els.chkText.checked = false;
      els.chkPrices.checked = false;
      els.chkSpecs.checked = false;
      saveToStorage();
      showFeedback('Arte cargado: ' + sample.buttonLabel + '.', 'info');
      renderAll();
    });

    els.btnToggleOrderPopover.addEventListener('click', function (ev) {
      ev.stopPropagation();
      setMoreMenuOpen(false);
      setOrderPopoverOpen(els.orderPopover.hidden);
    });

    els.btnCloseOrderPopover.addEventListener('click', function () {
      setOrderPopoverOpen(false);
    });

    els.btnMoreMenu.addEventListener('click', function (ev) {
      ev.stopPropagation();
      setOrderPopoverOpen(false);
      setMoreMenuOpen(els.moreMenuDropdown.hidden);
    });

    document.addEventListener('click', function (ev) {
      if (!els.moreMenuDropdown.hidden && !els.moreMenuDropdown.contains(ev.target)) {
        setMoreMenuOpen(false);
      }
      if (!els.orderPopover.hidden && !els.orderPopover.contains(ev.target) && !els.btnToggleOrderPopover.contains(ev.target)) {
        setOrderPopoverOpen(false);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        setMoreMenuOpen(false);
        setOrderPopoverOpen(false);
        if (!els.approvalModal.hidden) closeApprovalModal();
        if (!els.createShareModal.hidden) closeCreateShareModal();
        if (!els.shareLinksModal.hidden) closeShareLinksModal();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && appMode !== 'demo' && activeToken) {
        syncFromServer(true);
      }
    });

    window.addEventListener('hashchange', function () {
      bootstrapRoute();
    });

    els.btnShareOrder.addEventListener('click', function () {
      if (appMode === 'taller') {
        openShareLinksModal();
      } else if (appMode === 'demo') {
        openCreateShareModal();
      }
    });

    els.btnCloseCreateShareModal.addEventListener('click', closeCreateShareModal);
    els.btnCancelCreateShareModal.addEventListener('click', closeCreateShareModal);

    els.shareCreateFileInput.addEventListener('change', function () {
      var file = els.shareCreateFileInput.files && els.shareCreateFileInput.files[0];
      els.shareCreateFileInput.value = '';
      if (!file) return;
      var check = Engine.validateImageFile(file);
      if (!check.ok) {
        els.createShareError.textContent = check.error;
        els.createShareError.hidden = false;
        return;
      }
      els.createShareError.hidden = true;
      shareCreateFile = file;
      els.shareSelectedFileName.textContent = file.name;
    });

    els.btnSubmitCreateShare.addEventListener('click', function () {
      if (!shareCreateFile) {
        els.createShareError.textContent = 'Selecciona una imagen PNG, JPG o WebP (máx. 10 MB) para subir.';
        els.createShareError.hidden = false;
        return;
      }
      els.createShareError.hidden = true;
      els.btnSubmitCreateShare.disabled = true;
      els.btnSubmitCreateShare.textContent = 'Subiendo...';

      Api.createProject({
        file: shareCreateFile,
        workshop: Engine.sanitizeText(els.shareWorkshopInput.value, 120),
        workshopWhatsapp: Engine.sanitizeText(els.shareWorkshopWhatsappInput.value, 24),
        client: Engine.sanitizeText(els.shareClientInput.value, 120),
        jobSku: Engine.sanitizeText(els.shareJobSkuInput.value, 120),
        finish: Engine.sanitizeText(els.shareFinishInput.value, 120)
      }).then(function (payload) {
        var tokens = payload.tokens || {};
        activeToken = tokens.admin_token;
        activeClientToken = tokens.client_token;
        appMode = 'taller';
        if (payload.project && payload.project.id && activeClientToken) {
          saveClientTokenForProject(payload.project.id, activeClientToken);
        }
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#taller=' + encodeURIComponent(activeToken));
        } else {
          window.location.hash = '#taller=' + encodeURIComponent(activeToken);
        }
        applyServerPayload(payload, false);
        zoomScale = null;
        pinFilter = 'all';
        closeCreateShareModal();
        renderAll();
        startPolling();
        openShareLinksModal();
        showFeedback('Pedido compartible creado. Guarda tu enlace privado de taller.', 'success');
      }).catch(function (err) {
        els.createShareError.textContent = err.message;
        els.createShareError.hidden = false;
      }).finally(function () {
        els.btnSubmitCreateShare.disabled = false;
        els.btnSubmitCreateShare.textContent = 'Generar 2 enlaces';
      });
    });

    els.btnCloseShareLinksModal.addEventListener('click', closeShareLinksModal);
    els.btnDoneShareLinksModal.addEventListener('click', closeShareLinksModal);

    els.btnCopyClientUrl.addEventListener('click', function () {
      if (els.shareClientUrlInput.value && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(els.shareClientUrlInput.value).then(function () {
          showFeedback('Enlace de cliente copiado al portapapeles.', 'success');
        });
      }
    });

    els.btnCopyAdminUrl.addEventListener('click', function () {
      if (els.shareAdminUrlInput.value && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(els.shareAdminUrlInput.value).then(function () {
          showFeedback('Enlace privado de taller copiado. Guárdalo en un lugar seguro.', 'success');
        });
      }
    });

    for (var i = 0; i < els.mobileTabs.length; i++) {
      els.mobileTabs[i].addEventListener('click', function (ev) {
        var tab = ev.currentTarget.getAttribute('data-mobile-tab');
        els.workbench.setAttribute('data-active-mobile-tab', tab);
        for (var j = 0; j < els.mobileTabs.length; j++) {
          els.mobileTabs[j].classList.toggle('is-active', els.mobileTabs[j] === ev.currentTarget);
        }
      });
    }

    for (var f = 0; f < els.filterTabs.length; f++) {
      els.filterTabs[f].addEventListener('click', function (ev) {
        pinFilter = ev.currentTarget.getAttribute('data-filter');
        renderPins();
      });
    }

    els.btnZoomIn.addEventListener('click', function () {
      var current = zoomScale === null ? 1 : zoomScale;
      var next = ZOOM_STEPS[ZOOM_STEPS.length - 1];
      for (var k = 0; k < ZOOM_STEPS.length; k++) {
        if (ZOOM_STEPS[k] > current + 0.01) {
          next = ZOOM_STEPS[k];
          break;
        }
      }
      zoomScale = next;
      applyZoom();
    });

    els.btnZoomOut.addEventListener('click', function () {
      var current = zoomScale === null ? 1 : zoomScale;
      var next = ZOOM_STEPS[0];
      for (var k = ZOOM_STEPS.length - 1; k >= 0; k--) {
        if (ZOOM_STEPS[k] < current - 0.01) {
          next = ZOOM_STEPS[k];
          break;
        }
      }
      zoomScale = next;
      applyZoom();
    });

    els.btnZoomFit.addEventListener('click', function () {
      zoomScale = null;
      applyZoom();
    });

    els.btnToggleBleed.addEventListener('click', function () {
      showBleedGuide = !showBleedGuide;
      els.bleedGuideLayer.hidden = !showBleedGuide;
      els.btnToggleBleed.setAttribute('aria-pressed', showBleedGuide ? 'true' : 'false');
    });

    els.artImage.addEventListener('click', function (ev) {
      var ver = Engine.getActiveVersion(state);
      if (!ver || !ver.imageDataUrl) return;
      if (ver.approved) {
        showFeedback('Esta versión ya está aprobada y bloqueada. Crea una nueva versión para añadir pines.', 'info');
        return;
      }
      var rect = els.artImage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var xPct = Math.round(((ev.clientX - rect.left) / rect.width) * 10000) / 100;
      var yPct = Math.round(((ev.clientY - rect.top) / rect.height) * 10000) / 100;

      if (appMode !== 'demo' && activeToken) {
        if (!ver.serverId || isBusy) return;
        isBusy = true;
        setSaveStatus('saving');
        Api.createPin(activeToken, ver.serverId, {
          xPct: xPct,
          yPct: yPct,
          category: Engine.PIN_CATEGORIES[0],
          comment: ''
        }).then(function (payload) {
          applyServerPayload(payload, true);
          if (payload.created_pin_id) {
            state.selectedPinId = payload.created_pin_id;
          }
          pinFilter = 'all';
          showFeedback('', 'info');
          setSaveStatus('saved');
          renderAll(true);
          if (window.innerWidth < 960) {
            els.workbench.setAttribute('data-active-mobile-tab', 'pins');
            for (var j = 0; j < els.mobileTabs.length; j++) {
              els.mobileTabs[j].classList.toggle('is-active', els.mobileTabs[j].getAttribute('data-mobile-tab') === 'pins');
            }
          }
        }).catch(function (err) {
          setSaveStatus('error');
          showFeedback(err.message, 'error');
        }).finally(function () {
          isBusy = false;
        });
        return;
      }

      var res = Engine.addPin(state, xPct, yPct, {
        category: Engine.PIN_CATEGORIES[0],
        comment: '',
        status: 'pending'
      });
      if (res.error) {
        showFeedback(res.error, 'error');
        return;
      }
      state = res.state;
      pinFilter = 'all';
      saveToStorage();
      showFeedback('', 'info');
      renderCanvas();
      renderPins(true);
      renderApprovalAndOutputs();
      if (window.innerWidth < 960) {
        els.workbench.setAttribute('data-active-mobile-tab', 'pins');
        for (var j = 0; j < els.mobileTabs.length; j++) {
          els.mobileTabs[j].classList.toggle('is-active', els.mobileTabs[j].getAttribute('data-mobile-tab') === 'pins');
        }
      }
    });

    [
      { el: els.metaWorkshop, key: 'workshop', apiKey: 'workshop', max: 120 },
      { el: els.metaWorkshopWhatsapp, key: 'workshopWhatsapp', apiKey: 'workshop_whatsapp', max: 24 },
      { el: els.metaClient, key: 'client', apiKey: 'client', max: 120 },
      { el: els.metaJobSku, key: 'jobSku', apiKey: 'job_sku', max: 120 },
      { el: els.metaFinish, key: 'finish', apiKey: 'finish', max: 120 }
    ].forEach(function (item) {
      item.el.addEventListener('input', function () {
        if (appMode === 'cliente') return;
        state.meta[item.key] = Engine.sanitizeText(item.el.value, item.max);
        saveToStorage();
        els.topbarSkuBadge.textContent = state.meta.jobSku || 'Sin SKU';
        if (appMode === 'taller') {
          var titleParts = [state.meta.jobSku || 'Pedido'];
          if (state.meta.client) titleParts.push(state.meta.client);
          els.topbarOrderTitle.textContent = titleParts.join(' · ');
          setSaveStatus('saving');
          clearTimeout(metaSaveTimer);
          metaSaveTimer = setTimeout(function () {
            Api.updateProject(activeToken, {
              workshop: state.meta.workshop,
              workshop_whatsapp: state.meta.workshopWhatsapp,
              client: state.meta.client,
              job_sku: state.meta.jobSku,
              finish: state.meta.finish
            }).then(function (payload) {
              if (payload && payload.project) {
                state.meta.workshopWhatsapp = payload.project.workshop_whatsapp || '';
              }
              setSaveStatus('saved');
              renderApprovalAndOutputs();
            }).catch(function (err) {
              setSaveStatus('error');
              showFeedback(err.message, 'error');
            });
          }, 500);
        }
        renderApprovalAndOutputs();
      });
    });

    els.btnNewVersion.addEventListener('click', function () {
      if (appMode === 'cliente') return;
      if (appMode === 'taller') {
        showFeedback('Selecciona la imagen PNG, JPG o WebP para subir la nueva versión.', 'info');
        els.imageUploadInput.click();
        return;
      }
      state = Engine.createNewVersion(state);
      els.chkText.checked = false;
      els.chkPrices.checked = false;
      els.chkSpecs.checked = false;
      saveToStorage();
      showFeedback('Se creó la versión ' + state.activeVersionId + '.', 'info');
      renderAll();
    });

    els.imageUploadInput.addEventListener('change', function () {
      var file = els.imageUploadInput.files && els.imageUploadInput.files[0];
      els.imageUploadInput.value = '';
      if (!file) return;

      var check = Engine.validateImageFile(file);
      if (!check.ok) {
        showFeedback(check.error, 'error');
        return;
      }

      if (appMode === 'taller' && activeToken) {
        showFeedback('Subiendo nueva versión al servidor...', 'info');
        Api.uploadVersion(activeToken, file).then(function (payload) {
          applyServerPayload(payload, false);
          zoomScale = null;
          els.chkText.checked = false;
          els.chkPrices.checked = false;
          els.chkSpecs.checked = false;
          showFeedback('Nueva versión "' + file.name + '" publicada en el mismo enlace.', 'success');
          renderAll();
        }).catch(function (err) {
          showFeedback(err.message, 'error');
        });
        return;
      }

      pendingDemoFile = file;
      var ver = Engine.getActiveVersion(state);
      if (ver && ver.approved) {
        state = Engine.createNewVersion(state, file.name, '');
      }

      var reader = new FileReader();
      reader.onload = function () {
        var active = Engine.getActiveVersion(state);
        active.imageName = file.name;
        active.imageDataUrl = String(reader.result || '');
        state.activeSampleId = null;
        zoomScale = null;
        saveToStorage();
        showFeedback('Arte "' + file.name + '" cargado en ' + active.label + '.', 'success');
        renderAll();
      };
      reader.onerror = function () {
        showFeedback('No se pudo leer la imagen seleccionada.', 'error');
      };
      reader.readAsDataURL(file);
    });

    els.btnOpenApproveModal.addEventListener('click', openApprovalModal);
    els.btnCloseApproveModal.addEventListener('click', closeApprovalModal);
    els.btnCancelApproveModal.addEventListener('click', closeApprovalModal);

    els.btnApproveArt.addEventListener('click', function () {
      var check = Engine.canApproveVersion(state, getChecklistValues(), els.approverNameInput.value);
      if (!check.ok) {
        els.modalFeedback.textContent = check.reason;
        els.modalFeedback.hidden = false;
        return;
      }
      els.modalFeedback.hidden = true;
      var ver = Engine.getActiveVersion(state);
      var counts = Engine.getPinCounts(ver);
      if (counts.pending > 0) {
        els.pendingApproveWarningText.textContent =
          'Aún quedan ' + counts.pending + ' pin(es) en estado Pendiente. ¿Confirmas aprobar ' + ver.label + ' de todas formas?';
        els.pendingApproveWarning.hidden = false;
        return;
      }
      performApproval();
    });

    els.btnConfirmApproveAnyway.addEventListener('click', performApproval);
    els.btnCancelApproveAnyway.addEventListener('click', function () {
      els.pendingApproveWarning.hidden = true;
    });

    els.btnUnlockVersion.addEventListener('click', function () {
      if (appMode === 'cliente') return;
      if (appMode === 'taller' && activeToken) {
        var ver = Engine.getActiveVersion(state);
        if (!ver || !ver.serverId) return;
        Api.unlockVersion(activeToken, ver.serverId).then(function (payload) {
          applyServerPayload(payload, true);
          showFeedback('Versión desbloqueada en servidor para nuevas ediciones.', 'info');
          renderAll();
        }).catch(function (err) {
          showFeedback(err.message, 'error');
        });
        return;
      }
      state = Engine.unlockVersion(state);
      saveToStorage();
      showFeedback('Versión desbloqueada para nuevas ediciones.', 'info');
      renderAll();
    });

    els.btnPrintCert.addEventListener('click', function () {
      var ver = Engine.getActiveVersion(state);
      if (ver && ver.approved) {
        populatePrintCertificate(ver);
        window.print();
      }
    });

    els.btnCopyHash.addEventListener('click', function () {
      var ver = Engine.getActiveVersion(state);
      if (ver && ver.approval && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ver.approval.sha256).then(function () {
          showFeedback('Huella SHA-256 copiada al portapapeles.', 'success');
        });
      }
    });

    els.btnCopyWhatsApp.addEventListener('click', function () {
      var txt = buildContextualWhatsAppText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          showFeedback('Resumen copiado al portapapeles para pegar en WhatsApp.', 'success');
        }, function () {
          showFeedback('Usa el botón "Enviar por WhatsApp" para abrirlo directamente.', 'info');
        });
      } else {
        showFeedback('Usa el botón "Enviar por WhatsApp" para abrirlo directamente.', 'info');
      }
    });

    els.btnExportJson.addEventListener('click', function () {
      setMoreMenuOpen(false);
      var json = Engine.exportProjectJson(state);
      var blob = new Blob([json], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var sku = (state.meta.jobSku || 'sesion').replace(/[^a-zA-Z0-9_-]+/g, '-');
      a.href = url;
      a.download = 'arteok-' + sku + '-' + state.activeVersionId + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showFeedback('Respaldo de sesión descargado en .json.', 'success');
    });

    els.jsonImportInput.addEventListener('change', function () {
      setMoreMenuOpen(false);
      var file = els.jsonImportInput.files && els.jsonImportInput.files[0];
      els.jsonImportInput.value = '';
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = Engine.importProjectJson(String(reader.result || ''));
        if (!res.ok) {
          showFeedback(res.error, 'error');
          return;
        }
        state = res.state;
        zoomScale = null;
        pinFilter = 'all';
        saveToStorage();
        showFeedback('Respaldo cargado correctamente.', 'success');
        renderAll();
      };
      reader.readAsText(file);
    });

    els.btnResetSession.addEventListener('click', function () {
      setMoreMenuOpen(false);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      state = Engine.createInitialState();
      zoomScale = null;
      pinFilter = 'all';
      els.chkText.checked = false;
      els.chkPrices.checked = false;
      els.chkSpecs.checked = false;
      els.approverNameInput.value = '';
      showFeedback('Mesa reiniciada. Elige un ejemplo o sube un arte nuevo.', 'info');
      renderAll();
    });
  }

  function bootstrapRoute() {
    var route = parseRouteFromHash();
    appMode = route.mode;
    activeToken = route.token;
    activeClientToken = null;
    zoomScale = null;
    pinFilter = 'all';

    if (appMode === 'demo') {
      stopPolling();
      var restored = loadFromStorage();
      if (restored) {
        state = restored;
      } else {
        state = Samples.SAMPLES[0].buildState();
        saveToStorage();
      }
      renderAll();
      return;
    }

    state = Engine.createInitialState();
    renderAll();
    showFeedback('Cargando pedido compartido...', 'info');
    Api.getProject(activeToken).then(function (payload) {
      appMode = payload.role === 'admin' ? 'taller' : 'cliente';
      applyServerPayload(payload, false);
      showFeedback('', 'info');
      renderAll();
      startPolling();
    }).catch(function (err) {
      stopPolling();
      showFeedback(err.message || 'No se pudo cargar el pedido.', 'error');
    });
  }

  function init() {
    cacheElements();
    populateSampleSelect();
    syncResponsiveMounts();
    bindEvents();
    bootstrapRoute();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
