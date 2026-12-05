(function () {
  'use strict';

  var Engine = window.ArteOKEngine;
  var Samples = window.ArteOKSamples;
  var STORAGE_KEY = 'arteok_n1_session_v2';
  var ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2];

  var state = null;
  var zoomScale = null; // null = Ajustar al lienzo
  var showBleedGuide = false;
  var els = {};

  function cacheElements() {
    els.sampleSelect = document.getElementById('sampleSelect');
    els.feedbackBanner = document.getElementById('feedbackBanner');
    els.imageUploadInput = document.getElementById('imageUploadInput');
    els.jsonImportInput = document.getElementById('jsonImportInput');
    els.btnExportJson = document.getElementById('btnExportJson');
    els.btnResetSession = document.getElementById('btnResetSession');
    els.btnMoreMenu = document.getElementById('btnMoreMenu');
    els.moreMenuDropdown = document.getElementById('moreMenuDropdown');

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

    els.orderSummarySku = document.getElementById('orderSummarySku');
    els.orderSummarySub = document.getElementById('orderSummarySub');
    els.btnToggleMeta = document.getElementById('btnToggleMeta');
    els.metaFormDrawer = document.getElementById('metaFormDrawer');
    els.metaWorkshop = document.getElementById('metaWorkshop');
    els.metaClient = document.getElementById('metaClient');
    els.metaJobSku = document.getElementById('metaJobSku');
    els.metaFinish = document.getElementById('metaFinish');

    els.countPending = document.getElementById('countPending');
    els.countFixed = document.getElementById('countFixed');
    els.pinEditorBox = document.getElementById('pinEditorBox');
    els.editorPinTitle = document.getElementById('editorPinTitle');
    els.editorPinCoords = document.getElementById('editorPinCoords');
    els.btnPinPending = document.getElementById('btnPinPending');
    els.btnPinFixed = document.getElementById('btnPinFixed');
    els.pinCategorySelect = document.getElementById('pinCategorySelect');
    els.pinCommentInput = document.getElementById('pinCommentInput');
    els.btnDeletePin = document.getElementById('btnDeletePin');
    els.pinList = document.getElementById('pinList');
    els.pinListEmpty = document.getElementById('pinListEmpty');

    els.dockUnapprovedBox = document.getElementById('dockUnapprovedBox');
    els.btnOpenApproveModal = document.getElementById('btnOpenApproveModal');
    els.approvedSummaryBox = document.getElementById('approvedSummaryBox');
    els.approvedDateText = document.getElementById('approvedDateText');
    els.approvedByText = document.getElementById('approvedByText');
    els.approvedHashText = document.getElementById('approvedHashText');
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

  function populateCategories() {
    els.pinCategorySelect.textContent = '';
    Engine.PIN_CATEGORIES.forEach(function (cat) {
      var opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      els.pinCategorySelect.appendChild(opt);
    });
  }

  function populateSampleSelect() {
    els.sampleSelect.textContent = '';
    var customOpt = document.createElement('option');
    customOpt.value = '';
    customOpt.textContent = 'Arte propio / personalizado';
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

  function renderMeta() {
    var sku = state.meta.jobSku || 'Trabajo sin código';
    var client = state.meta.client || 'Cliente por definir';
    var workshop = state.meta.workshop || 'Taller gráfico';
    els.orderSummarySku.textContent = sku;
    els.orderSummarySub.textContent = client + ' · ' + workshop;

    els.metaWorkshop.value = state.meta.workshop || '';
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
      els.canvasHint.textContent = 'Elige un ejemplo o sube una imagen PNG, JPG o WebP.';
      els.imageMetaInfo.textContent = '';
      return;
    }

    if (els.artImage.getAttribute('src') !== ver.imageDataUrl) {
      els.artImage.setAttribute('src', ver.imageDataUrl);
    }
    applyZoom();
    els.imageMetaInfo.textContent = ver.imageName ? ver.imageName : 'Imagen local';
    els.canvasHint.textContent = isApproved
      ? 'Versión aprobada y bloqueada contra ediciones.'
      : 'Haz clic sobre cualquier punto del arte para colocar un pin.';

    els.pinLayer.textContent = '';
    ver.pins.forEach(function (pin) {
      var pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = 'art-pin' +
        (pin.status === 'fixed' ? ' is-fixed' : '') +
        (pin.id === state.selectedPinId ? ' is-selected' : '');
      pinBtn.style.left = pin.xPct + '%';
      pinBtn.style.top = pin.yPct + '%';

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
      els.pinLayer.appendChild(pinBtn);
    });
  }

  function renderCanvasPinsSelection() {
    var nodes = els.pinLayer.querySelectorAll('.art-pin');
    for (var i = 0; i < nodes.length; i++) {
      var id = nodes[i].getAttribute('data-pin-id');
      nodes[i].classList.toggle('is-selected', id === state.selectedPinId);
    }
  }

  function renderPins() {
    var ver = Engine.getActiveVersion(state);
    var counts = Engine.getPinCounts(ver);
    els.countPending.textContent = counts.pending + (counts.pending === 1 ? ' pendiente' : ' pendientes');
    els.countFixed.textContent = counts.fixed + (counts.fixed === 1 ? ' corregido' : ' corregidos');
    els.mobileTabPinCount.textContent = String(counts.total);

    var selectedPin = null;
    if (ver && state.selectedPinId) {
      for (var i = 0; i < ver.pins.length; i++) {
        if (ver.pins[i].id === state.selectedPinId) {
          selectedPin = ver.pins[i];
          break;
        }
      }
    }

    if (selectedPin) {
      els.pinEditorBox.hidden = false;
      els.editorPinTitle.textContent = 'Pin #' + selectedPin.number;
      els.editorPinCoords.textContent = selectedPin.xPct + '%, ' + selectedPin.yPct + '%';
      els.pinCategorySelect.value = selectedPin.category;
      els.pinCommentInput.value = selectedPin.comment || '';

      els.btnPinPending.classList.toggle('is-active', selectedPin.status === 'pending');
      els.btnPinFixed.classList.toggle('is-active', selectedPin.status === 'fixed');

      var locked = Boolean(ver.approved);
      els.pinCategorySelect.disabled = locked;
      els.pinCommentInput.disabled = locked;
      els.btnPinPending.disabled = locked;
      els.btnPinFixed.disabled = locked;
      els.btnDeletePin.disabled = locked;
    } else {
      els.pinEditorBox.hidden = true;
    }

    els.pinList.textContent = '';
    if (!ver || ver.pins.length === 0) {
      els.pinListEmpty.hidden = false;
      return;
    }
    els.pinListEmpty.hidden = true;

    ver.pins.forEach(function (pin) {
      var li = document.createElement('li');
      var itemBtn = document.createElement('button');
      itemBtn.type = 'button';
      itemBtn.className = 'pin-list-item' + (pin.id === state.selectedPinId ? ' is-selected' : '');
      itemBtn.setAttribute('data-list-pin-id', pin.id);

      var badge = document.createElement('span');
      badge.className = 'pin-badge' + (pin.status === 'fixed' ? ' is-fixed' : '');
      badge.textContent = String(pin.number);

      var body = document.createElement('div');
      body.className = 'pin-item-body';

      var top = document.createElement('div');
      top.className = 'pin-item-top';

      var catSpan = document.createElement('span');
      catSpan.className = 'pin-item-cat';
      catSpan.textContent = pin.category;

      var statusSpan = document.createElement('span');
      statusSpan.className = 'pin-item-status ' + (pin.status === 'fixed' ? 'is-fixed' : 'is-pending');
      statusSpan.textContent = pin.status === 'fixed' ? 'Corregido' : 'Pendiente';

      top.appendChild(catSpan);
      top.appendChild(statusSpan);

      var commentP = document.createElement('p');
      commentP.className = 'pin-item-comment';
      commentP.textContent = pin.comment || '(Sin comentario todavía)';

      body.appendChild(top);
      body.appendChild(commentP);
      itemBtn.appendChild(badge);
      itemBtn.appendChild(body);

      itemBtn.addEventListener('click', function () {
        state.selectedPinId = pin.id;
        saveToStorage();
        renderPins();
        renderCanvasPinsSelection();
      });

      li.appendChild(itemBtn);
      els.pinList.appendChild(li);
    });
  }

  function renderApprovalAndOutputs() {
    var ver = Engine.getActiveVersion(state);
    var isApproved = Boolean(ver && ver.approved && ver.approval);
    var hasImage = Boolean(ver && ver.imageDataUrl);

    els.dockUnapprovedBox.hidden = isApproved;
    els.approvedSummaryBox.hidden = !isApproved;
    els.btnOpenApproveModal.disabled = !hasImage;

    if (isApproved) {
      els.approvedByText.textContent = 'Aprobado por ' + ver.approval.approverName;
      els.approvedDateText.textContent = Engine.formatLocalDate(ver.approval.approvedAtIso);
      els.approvedHashText.textContent = ver.approval.sha256;
      populatePrintCertificate(ver);
    }

    els.btnWhatsApp.setAttribute('href', Engine.buildWhatsAppUrl(state));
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

  function renderAll() {
    renderSampleSelect();
    renderMeta();
    renderVersionTabs();
    renderCanvas();
    renderPins();
    renderApprovalAndOutputs();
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

  function performApproval() {
    var checklist = getChecklistValues();
    var approver = els.approverNameInput.value;
    var res = Engine.approveVersion(state, checklist, approver);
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

  function setMoreMenuOpen(open) {
    els.moreMenuDropdown.hidden = !open;
    els.btnMoreMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function bindEvents() {
    // Sample dropdown
    els.sampleSelect.addEventListener('change', function () {
      var id = els.sampleSelect.value;
      if (!id) return;
      var sample = Samples.getSampleById(id);
      if (!sample) return;
      state = sample.buildState();
      zoomScale = null;
      els.chkText.checked = false;
      els.chkPrices.checked = false;
      els.chkSpecs.checked = false;
      saveToStorage();
      showFeedback('Arte cargado: ' + sample.buttonLabel + '.', 'info');
      renderAll();
    });

    // Overflow menu
    els.btnMoreMenu.addEventListener('click', function (ev) {
      ev.stopPropagation();
      setMoreMenuOpen(els.moreMenuDropdown.hidden);
    });

    document.addEventListener('click', function (ev) {
      if (!els.moreMenuDropdown.hidden && !els.moreMenuDropdown.contains(ev.target)) {
        setMoreMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        setMoreMenuOpen(false);
        if (!els.approvalModal.hidden) closeApprovalModal();
      }
    });

    // Mobile tabs
    for (var i = 0; i < els.mobileTabs.length; i++) {
      els.mobileTabs[i].addEventListener('click', function (ev) {
        var tab = ev.currentTarget.getAttribute('data-mobile-tab');
        els.workbench.setAttribute('data-active-mobile-tab', tab);
        for (var j = 0; j < els.mobileTabs.length; j++) {
          els.mobileTabs[j].classList.toggle('is-active', els.mobileTabs[j] === ev.currentTarget);
        }
      });
    }

    // Zoom controls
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

    // Place pin on image
    els.artImage.addEventListener('click', function (ev) {
      var ver = Engine.getActiveVersion(state);
      if (!ver || !ver.imageDataUrl) return;
      if (ver.approved) {
        showFeedback('Esta versión ya está aprobada y bloqueada. Crea una nueva versión para añadir pines.', 'info');
        return;
      }
      var rect = els.artImage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var xPct = ((ev.clientX - rect.left) / rect.width) * 100;
      var yPct = ((ev.clientY - rect.top) / rect.height) * 100;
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
      saveToStorage();
      showFeedback('', 'info');
      renderCanvas();
      renderPins();
      renderApprovalAndOutputs();
      if (window.innerWidth < 960) {
        els.workbench.setAttribute('data-active-mobile-tab', 'pins');
        for (var j = 0; j < els.mobileTabs.length; j++) {
          els.mobileTabs[j].classList.toggle('is-active', els.mobileTabs[j].getAttribute('data-mobile-tab') === 'pins');
        }
      }
      els.pinCommentInput.focus();
    });

    // Order metadata toggle
    els.btnToggleMeta.addEventListener('click', function () {
      var isHidden = els.metaFormDrawer.hidden;
      els.metaFormDrawer.hidden = !isHidden;
      els.btnToggleMeta.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      els.btnToggleMeta.textContent = isHidden ? 'Ocultar datos' : 'Editar datos';
    });

    [
      { el: els.metaWorkshop, key: 'workshop' },
      { el: els.metaClient, key: 'client' },
      { el: els.metaJobSku, key: 'jobSku' },
      { el: els.metaFinish, key: 'finish' }
    ].forEach(function (item) {
      item.el.addEventListener('input', function () {
        state.meta[item.key] = Engine.sanitizeText(item.el.value, 120);
        saveToStorage();
        renderMeta();
        renderApprovalAndOutputs();
      });
    });

    // Pin editor controls
    els.btnPinPending.addEventListener('click', function () {
      if (!state.selectedPinId) return;
      state = Engine.updatePin(state, state.selectedPinId, { status: 'pending' }).state;
      saveToStorage();
      renderCanvas();
      renderPins();
      renderApprovalAndOutputs();
    });

    els.btnPinFixed.addEventListener('click', function () {
      if (!state.selectedPinId) return;
      state = Engine.updatePin(state, state.selectedPinId, { status: 'fixed' }).state;
      saveToStorage();
      renderCanvas();
      renderPins();
      renderApprovalAndOutputs();
    });

    els.pinCategorySelect.addEventListener('change', function () {
      if (!state.selectedPinId) return;
      state = Engine.updatePin(state, state.selectedPinId, { category: els.pinCategorySelect.value }).state;
      saveToStorage();
      renderPins();
      renderApprovalAndOutputs();
    });

    els.pinCommentInput.addEventListener('input', function () {
      if (!state.selectedPinId) return;
      state = Engine.updatePin(state, state.selectedPinId, { comment: els.pinCommentInput.value }).state;
      saveToStorage();
      var activeItem = els.pinList.querySelector('[data-list-pin-id="' + state.selectedPinId + '"] .pin-item-comment');
      if (activeItem) {
        activeItem.textContent = els.pinCommentInput.value.trim() || '(Sin comentario todavía)';
      }
      renderApprovalAndOutputs();
    });

    els.btnDeletePin.addEventListener('click', function () {
      if (!state.selectedPinId) return;
      var res = Engine.deletePin(state, state.selectedPinId);
      if (res.error) {
        showFeedback(res.error, 'error');
        return;
      }
      state = res.state;
      saveToStorage();
      renderAll();
    });

    // Versions
    els.btnNewVersion.addEventListener('click', function () {
      state = Engine.createNewVersion(state);
      els.chkText.checked = false;
      els.chkPrices.checked = false;
      els.chkSpecs.checked = false;
      saveToStorage();
      showFeedback('Se creó la versión ' + state.activeVersionId + '.', 'info');
      renderAll();
    });

    // Upload image
    els.imageUploadInput.addEventListener('change', function () {
      var file = els.imageUploadInput.files && els.imageUploadInput.files[0];
      els.imageUploadInput.value = '';
      if (!file) return;

      var check = Engine.validateImageFile(file);
      if (!check.ok) {
        showFeedback(check.error, 'error');
        return;
      }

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

    // Approval modal flow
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

    els.btnCopyWhatsApp.addEventListener('click', function () {
      var txt = Engine.buildWhatsAppText(state);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          showFeedback('Resumen copiado al portapapeles para pegar en WhatsApp.', 'success');
        }, function () {
          showFeedback('Usa el botón verde "Enviar por WhatsApp" para abrirlo directamente.', 'info');
        });
      } else {
        showFeedback('Usa el botón verde "Enviar por WhatsApp" para abrirlo directamente.', 'info');
      }
    });

    // Export / Import / Reset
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
      els.chkText.checked = false;
      els.chkPrices.checked = false;
      els.chkSpecs.checked = false;
      els.approverNameInput.value = '';
      showFeedback('Mesa reiniciada. Elige un ejemplo o sube un arte nuevo.', 'info');
      renderAll();
    });
  }

  function init() {
    cacheElements();
    populateCategories();
    populateSampleSelect();
    var restored = loadFromStorage();
    if (restored) {
      state = restored;
    } else {
      state = Samples.SAMPLES[0].buildState();
      saveToStorage();
    }
    bindEvents();
    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
