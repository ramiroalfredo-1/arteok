(function () {
  'use strict';

  var Engine = window.ArteOKEngine;
  var Samples = window.ArteOKSamples;
  var STORAGE_KEY = 'arteok_n1_session_v1';

  var state = null;
  var els = {};

  function cacheElements() {
    els.sampleButtons = document.getElementById('sampleButtons');
    els.feedbackBanner = document.getElementById('feedbackBanner');
    els.imageUploadInput = document.getElementById('imageUploadInput');
    els.jsonImportInput = document.getElementById('jsonImportInput');
    els.btnExportJson = document.getElementById('btnExportJson');
    els.btnResetSession = document.getElementById('btnResetSession');

    els.versionTabs = document.getElementById('versionTabs');
    els.btnNewVersion = document.getElementById('btnNewVersion');
    els.versionStatusBadge = document.getElementById('versionStatusBadge');
    els.artEmptyState = document.getElementById('artEmptyState');
    els.artFrame = document.getElementById('artFrame');
    els.artImage = document.getElementById('artImage');
    els.pinLayer = document.getElementById('pinLayer');
    els.canvasHint = document.getElementById('canvasHint');
    els.imageMetaInfo = document.getElementById('imageMetaInfo');

    els.metaWorkshop = document.getElementById('metaWorkshop');
    els.metaClient = document.getElementById('metaClient');
    els.metaJobSku = document.getElementById('metaJobSku');
    els.metaFinish = document.getElementById('metaFinish');

    els.countPending = document.getElementById('countPending');
    els.countFixed = document.getElementById('countFixed');
    els.pinEditorBox = document.getElementById('pinEditorBox');
    els.editorPinTitle = document.getElementById('editorPinTitle');
    els.editorPinCoords = document.getElementById('editorPinCoords');
    els.pinCategorySelect = document.getElementById('pinCategorySelect');
    els.pinStatusSelect = document.getElementById('pinStatusSelect');
    els.pinCommentInput = document.getElementById('pinCommentInput');
    els.btnDeletePin = document.getElementById('btnDeletePin');
    els.pinList = document.getElementById('pinList');
    els.pinListEmpty = document.getElementById('pinListEmpty');

    els.approvalFormBox = document.getElementById('approvalFormBox');
    els.chkText = document.getElementById('chkText');
    els.chkPrices = document.getElementById('chkPrices');
    els.chkSpecs = document.getElementById('chkSpecs');
    els.approverNameInput = document.getElementById('approverNameInput');
    els.pendingApproveWarning = document.getElementById('pendingApproveWarning');
    els.pendingApproveWarningText = document.getElementById('pendingApproveWarningText');
    els.btnConfirmApproveAnyway = document.getElementById('btnConfirmApproveAnyway');
    els.btnCancelApproveAnyway = document.getElementById('btnCancelApproveAnyway');
    els.btnApproveArt = document.getElementById('btnApproveArt');

    els.approvedSummaryBox = document.getElementById('approvedSummaryBox');
    els.approvedDateText = document.getElementById('approvedDateText');
    els.approvedByText = document.getElementById('approvedByText');
    els.approvedHashText = document.getElementById('approvedHashText');
    els.btnPrintCert = document.getElementById('btnPrintCert');
    els.btnUnlockVersion = document.getElementById('btnUnlockVersion');

    els.btnWhatsApp = document.getElementById('btnWhatsApp');
    els.btnCopyWhatsApp = document.getElementById('btnCopyWhatsApp');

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
    } catch (_) {
      // Ignore quota errors on large local images; session still works in memory
    }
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

  function renderSampleButtons() {
    els.sampleButtons.textContent = '';
    Samples.SAMPLES.forEach(function (sample) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-small' + (state.activeSampleId === sample.id ? ' btn-sample-active' : '');
      btn.textContent = sample.buttonLabel;
      btn.title = sample.description;
      btn.setAttribute('data-sample-id', sample.id);
      btn.addEventListener('click', function () {
        state = sample.buildState();
        els.chkText.checked = false;
        els.chkPrices.checked = false;
        els.chkSpecs.checked = false;
        els.pendingApproveWarning.hidden = true;
        saveToStorage();
        showFeedback('Ejemplo cargado: ' + sample.buttonLabel + '.', 'info');
        renderAll();
      });
      els.sampleButtons.appendChild(btn);
    });
  }

  function renderMeta() {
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
        els.pendingApproveWarning.hidden = true;
        saveToStorage();
        renderAll();
      });
      els.versionTabs.appendChild(btn);
    });
  }

  function renderCanvas() {
    var ver = Engine.getActiveVersion(state);
    var hasImage = Boolean(ver && ver.imageDataUrl);
    var isApproved = Boolean(ver && ver.approved);

    els.versionStatusBadge.textContent = isApproved ? 'Aprobado y bloqueado' : 'En revisión';
    els.versionStatusBadge.className = 'status-pill ' + (isApproved ? 'status-approved' : 'status-review');

    els.artEmptyState.hidden = hasImage;
    els.artFrame.hidden = !hasImage;
    els.artFrame.className = 'art-frame' + (isApproved ? ' is-locked' : '');

    if (!hasImage) {
      els.artImage.removeAttribute('src');
      els.pinLayer.textContent = '';
      els.canvasHint.textContent = 'Selecciona un ejemplo o sube una imagen PNG, JPG o WebP.';
      els.imageMetaInfo.textContent = '';
      return;
    }

    if (els.artImage.getAttribute('src') !== ver.imageDataUrl) {
      els.artImage.setAttribute('src', ver.imageDataUrl);
    }
    els.imageMetaInfo.textContent = ver.imageName ? ver.imageName : 'Imagen local';
    els.canvasHint.textContent = isApproved
      ? 'Versión aprobada y bloqueada contra ediciones accidentales.'
      : 'Toca o haz clic sobre el arte para colocar un pin numerado.';

    els.pinLayer.textContent = '';
    ver.pins.forEach(function (pin) {
      var pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = 'art-pin' +
        (pin.status === 'fixed' ? ' is-fixed' : '') +
        (pin.id === state.selectedPinId ? ' is-selected' : '');
      pinBtn.style.left = pin.xPct + '%';
      pinBtn.style.top = pin.yPct + '%';
      pinBtn.textContent = String(pin.number);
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
      if (id === state.selectedPinId) {
        nodes[i].classList.add('is-selected');
      } else {
        nodes[i].classList.remove('is-selected');
      }
    }
  }

  function renderPins() {
    var ver = Engine.getActiveVersion(state);
    var counts = Engine.getPinCounts(ver);
    els.countPending.textContent = counts.pending + (counts.pending === 1 ? ' pendiente' : ' pendientes');
    els.countFixed.textContent = counts.fixed + (counts.fixed === 1 ? ' corregido' : ' corregidos');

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
      els.pinStatusSelect.value = selectedPin.status;
      els.pinCommentInput.value = selectedPin.comment || '';

      var locked = Boolean(ver.approved);
      els.pinCategorySelect.disabled = locked;
      els.pinStatusSelect.disabled = locked;
      els.pinCommentInput.disabled = locked;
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

    els.approvalFormBox.hidden = isApproved;
    els.approvedSummaryBox.hidden = !isApproved;

    if (isApproved) {
      els.approvedByText.textContent = ver.approval.approverName;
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
    renderSampleButtons();
    renderMeta();
    renderVersionTabs();
    renderCanvas();
    renderPins();
    renderApprovalAndOutputs();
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
      showFeedback(res.error, 'error');
      return;
    }
    state = res.state;
    els.pendingApproveWarning.hidden = true;
    saveToStorage();
    showFeedback('Versión aprobada y bloqueada. Constancia con huella SHA-256 lista.', 'success');
    renderAll();
  }

  function bindEvents() {
    els.artImage.addEventListener('click', function (ev) {
      var ver = Engine.getActiveVersion(state);
      if (!ver || !ver.imageDataUrl) return;
      if (ver.approved) {
        showFeedback('Esta versión ya está aprobada y bloqueada. Crea una nueva versión para agregar pines.', 'info');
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
      els.pinCommentInput.focus();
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
        renderApprovalAndOutputs();
      });
    });

    els.pinCategorySelect.addEventListener('change', function () {
      if (!state.selectedPinId) return;
      var res = Engine.updatePin(state, state.selectedPinId, { category: els.pinCategorySelect.value });
      state = res.state;
      saveToStorage();
      renderPins();
      renderApprovalAndOutputs();
    });

    els.pinStatusSelect.addEventListener('change', function () {
      if (!state.selectedPinId) return;
      var res = Engine.updatePin(state, state.selectedPinId, { status: els.pinStatusSelect.value });
      state = res.state;
      saveToStorage();
      renderCanvas();
      renderPins();
      renderApprovalAndOutputs();
    });

    els.pinCommentInput.addEventListener('input', function () {
      if (!state.selectedPinId) return;
      var res = Engine.updatePin(state, state.selectedPinId, { comment: els.pinCommentInput.value });
      state = res.state;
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

    els.btnNewVersion.addEventListener('click', function () {
      state = Engine.createNewVersion(state);
      els.chkText.checked = false;
      els.chkPrices.checked = false;
      els.chkSpecs.checked = false;
      els.pendingApproveWarning.hidden = true;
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
        saveToStorage();
        showFeedback('Imagen "' + file.name + '" cargada en ' + active.label + '.', 'success');
        renderAll();
      };
      reader.onerror = function () {
        showFeedback('No se pudo leer la imagen seleccionada.', 'error');
      };
      reader.readAsDataURL(file);
    });

    els.btnApproveArt.addEventListener('click', function () {
      var check = Engine.canApproveVersion(state, getChecklistValues(), els.approverNameInput.value);
      if (!check.ok) {
        showFeedback(check.reason, 'error');
        return;
      }
      var ver = Engine.getActiveVersion(state);
      var counts = Engine.getPinCounts(ver);
      if (counts.pending > 0) {
        els.pendingApproveWarningText.textContent =
          'Atención: aún quedan ' + counts.pending + ' pin(es) en estado Pendiente. ¿Confirmas aprobar ' + ver.label + ' de todas formas?';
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
          showFeedback('Usa el botón verde "Enviar resumen por WhatsApp" para abrirlo directamente.', 'info');
        });
      } else {
        showFeedback('Usa el botón verde "Enviar resumen por WhatsApp" para abrirlo directamente.', 'info');
      }
    });

    els.btnExportJson.addEventListener('click', function () {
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
      showFeedback('Sesión exportada en archivo .json.', 'success');
    });

    els.jsonImportInput.addEventListener('change', function () {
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
        saveToStorage();
        showFeedback('Sesión importada correctamente.', 'success');
        renderAll();
      };
      reader.readAsText(file);
    });

    els.btnResetSession.addEventListener('click', function () {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      state = Engine.createInitialState();
      els.chkText.checked = false;
      els.chkPrices.checked = false;
      els.chkSpecs.checked = false;
      els.approverNameInput.value = '';
      els.pendingApproveWarning.hidden = true;
      showFeedback('Sesión limpiada. Elige un ejemplo o sube un arte nuevo.', 'info');
      renderAll();
    });
  }

  function init() {
    cacheElements();
    populateCategories();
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
