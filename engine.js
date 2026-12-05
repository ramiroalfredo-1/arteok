(function (root) {
  'use strict';

  var MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
  var ALLOWED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
  var ALLOWED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp'];
  var UNSUPPORTED_VECTOR_EXTS = ['.pdf', '.ai', '.cdr', '.psd', '.eps'];

  var PIN_CATEGORIES = [
    'Texto / ortografía',
    'Color / logo',
    'Medidas / corte',
    'Otro'
  ];

  /**
   * Pure JavaScript deterministic SHA-256 (UTF-8) so fingerprints work identically
   * over HTTP, HTTPS, and local file:// contexts without external dependencies.
   */
  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(String(str));
    }
    var utf8 = unescape(encodeURIComponent(String(str)));
    var arr = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) {
      arr[i] = utf8.charCodeAt(i);
    }
    return arr;
  }

  function rotr(n, x) {
    return (x >>> n) | (x << (32 - n));
  }

  function sha256Hex(message) {
    var K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    var H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];

    var bytes = utf8Bytes(message);
    var bitLen = bytes.length * 8;
    var withOneLen = bytes.length + 1;
    var padLen = (64 - ((withOneLen + 8) % 64)) % 64;
    var totalLen = withOneLen + padLen + 8;
    var padded = new Uint8Array(totalLen);
    padded.set(bytes, 0);
    padded[bytes.length] = 0x80;

    var highBits = Math.floor(bitLen / 0x100000000);
    var lowBits = bitLen >>> 0;
    padded[totalLen - 8] = (highBits >>> 24) & 0xff;
    padded[totalLen - 7] = (highBits >>> 16) & 0xff;
    padded[totalLen - 6] = (highBits >>> 8) & 0xff;
    padded[totalLen - 5] = highBits & 0xff;
    padded[totalLen - 4] = (lowBits >>> 24) & 0xff;
    padded[totalLen - 3] = (lowBits >>> 16) & 0xff;
    padded[totalLen - 2] = (lowBits >>> 8) & 0xff;
    padded[totalLen - 1] = lowBits & 0xff;

    var W = new Uint32Array(64);
    for (var offset = 0; offset < totalLen; offset += 64) {
      for (var t = 0; t < 16; t++) {
        var j = offset + t * 4;
        W[t] = ((padded[j] << 24) | (padded[j + 1] << 16) | (padded[j + 2] << 8) | padded[j + 3]) >>> 0;
      }
      for (var t2 = 16; t2 < 64; t2++) {
        var s0 = rotr(7, W[t2 - 15]) ^ rotr(18, W[t2 - 15]) ^ (W[t2 - 15] >>> 3);
        var s1 = rotr(17, W[t2 - 2]) ^ rotr(19, W[t2 - 2]) ^ (W[t2 - 2] >>> 10);
        W[t2] = (W[t2 - 16] + s0 + W[t2 - 7] + s1) >>> 0;
      }

      var a = H[0], b = H[1], c = H[2], d = H[3];
      var e = H[4], f = H[5], g = H[6], h = H[7];

      for (var r = 0; r < 64; r++) {
        var S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        var ch = (e & f) ^ ((~e) & g);
        var temp1 = (h + S1 + ch + K[r] + W[r]) >>> 0;
        var S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) >>> 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      H[0] = (H[0] + a) >>> 0;
      H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0;
      H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0;
      H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0;
      H[7] = (H[7] + h) >>> 0;
    }

    var out = '';
    for (var k = 0; k < 8; k++) {
      out += ('00000000' + H[k].toString(16)).slice(-8);
    }
    return out;
  }

  function clampPercent(value) {
    var num = Number(value);
    if (!Number.isFinite(num)) return 0;
    if (num < 0) num = 0;
    if (num > 100) num = 100;
    return Math.round(num * 100) / 100;
  }

  function sanitizeText(value, maxLen) {
    var str = value == null ? '' : String(value);
    str = str.replace(/\r\n/g, '\n').trim();
    if (maxLen && str.length > maxLen) {
      return str.slice(0, maxLen);
    }
    return str;
  }

  function getFileExtension(name) {
    var clean = String(name || '').trim().toLowerCase();
    var idx = clean.lastIndexOf('.');
    return idx >= 0 ? clean.slice(idx) : '';
  }

  function validateImageFile(file) {
    if (!file) {
      return { ok: false, error: 'No se seleccionó ningún archivo.' };
    }
    var ext = getFileExtension(file.name);
    var mime = String(file.type || '').toLowerCase();

    if (UNSUPPORTED_VECTOR_EXTS.indexOf(ext) !== -1) {
      return {
        ok: false,
        error: 'Formato ' + ext.toUpperCase() + ' no soportado en esta beta. Exporta tu arte como PNG, JPG o WebP (máx. 10 MB).'
      };
    }

    var validMime = ALLOWED_MIME_TYPES.indexOf(mime) !== -1;
    var validExt = ALLOWED_EXTENSIONS.indexOf(ext) !== -1;
    if (!validMime && !validExt) {
      return {
        ok: false,
        error: 'Formato no válido. Usa únicamente imágenes PNG, JPG o WebP.'
      };
    }

    if (typeof file.size === 'number' && file.size > MAX_IMAGE_BYTES) {
      var mb = (file.size / (1024 * 1024)).toFixed(1);
      return {
        ok: false,
        error: 'El archivo pesa ' + mb + ' MB y supera el límite de 10 MB.'
      };
    }

    if (typeof file.size === 'number' && file.size <= 0) {
      return {
        ok: false,
        error: 'El archivo está vacío (0 bytes).'
      };
    }

    return { ok: true, error: null };
  }

  function createEmptyVersion(id, label, imageName, imageDataUrl) {
    return {
      id: id,
      label: label || id,
      imageName: imageName || '',
      imageDataUrl: imageDataUrl || '',
      pins: [],
      approved: false,
      approval: null
    };
  }

  function createInitialState() {
    return {
      schemaVersion: 1,
      activeSampleId: null,
      meta: {
        workshop: 'Imprenta Gráfica Lima',
        client: '',
        jobSku: '',
        finish: ''
      },
      activeVersionId: 'v1',
      versionOrder: ['v1'],
      versions: {
        v1: createEmptyVersion('v1', 'v1', '', '')
      },
      selectedPinId: null
    };
  }

  function cloneState(state) {
    return JSON.parse(JSON.stringify(state));
  }

  function getActiveVersion(state) {
    if (!state || !state.versions) return null;
    return state.versions[state.activeVersionId] || state.versions[state.versionOrder[0]] || null;
  }

  function addPin(state, xPct, yPct, data) {
    var next = cloneState(state);
    var ver = getActiveVersion(next);
    if (!ver || ver.approved || !ver.imageDataUrl) {
      return { state: state, pin: null, error: ver && ver.approved ? 'La versión está aprobada y bloqueada.' : 'Carga un arte antes de colocar pines.' };
    }
    var nextNumber = ver.pins.reduce(function (max, p) {
      return Math.max(max, p.number || 0);
    }, 0) + 1;

    var category = data && PIN_CATEGORIES.indexOf(data.category) !== -1 ? data.category : PIN_CATEGORIES[0];
    var status = data && data.status === 'fixed' ? 'fixed' : 'pending';
    var pin = {
      id: 'pin-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      number: nextNumber,
      xPct: clampPercent(xPct),
      yPct: clampPercent(yPct),
      category: category,
      comment: sanitizeText(data && data.comment ? data.comment : '', 400),
      status: status
    };
    ver.pins.push(pin);
    next.selectedPinId = pin.id;
    return { state: next, pin: pin, error: null };
  }

  function updatePin(state, pinId, patch) {
    var next = cloneState(state);
    var ver = getActiveVersion(next);
    if (!ver || ver.approved) {
      return { state: state, error: 'La versión está aprobada y bloqueada.' };
    }
    var target = null;
    for (var i = 0; i < ver.pins.length; i++) {
      if (ver.pins[i].id === pinId) {
        target = ver.pins[i];
        break;
      }
    }
    if (!target) {
      return { state: state, error: 'Pin no encontrado.' };
    }
    if (patch.comment !== undefined) {
      target.comment = sanitizeText(patch.comment, 400);
    }
    if (patch.category !== undefined && PIN_CATEGORIES.indexOf(patch.category) !== -1) {
      target.category = patch.category;
    }
    if (patch.status === 'pending' || patch.status === 'fixed') {
      target.status = patch.status;
    }
    if (patch.xPct !== undefined) target.xPct = clampPercent(patch.xPct);
    if (patch.yPct !== undefined) target.yPct = clampPercent(patch.yPct);
    return { state: next, error: null };
  }

  function deletePin(state, pinId) {
    var next = cloneState(state);
    var ver = getActiveVersion(next);
    if (!ver || ver.approved) {
      return { state: state, error: 'La versión está aprobada y bloqueada.' };
    }
    ver.pins = ver.pins.filter(function (p) { return p.id !== pinId; });
    ver.pins.forEach(function (p, idx) {
      p.number = idx + 1;
    });
    if (next.selectedPinId === pinId) {
      next.selectedPinId = ver.pins.length ? ver.pins[0].id : null;
    }
    return { state: next, error: null };
  }

  function switchVersion(state, versionId) {
    if (!state.versions || !state.versions[versionId]) {
      return state;
    }
    var next = cloneState(state);
    next.activeVersionId = versionId;
    var ver = next.versions[versionId];
    next.selectedPinId = ver.pins.length ? ver.pins[0].id : null;
    return next;
  }

  function createNewVersion(state, customImageName, customImageDataUrl) {
    var next = cloneState(state);
    var currentVer = getActiveVersion(next);
    var nextIdx = next.versionOrder.length + 1;
    var newId = 'v' + nextIdx;
    while (next.versions[newId]) {
      nextIdx += 1;
      newId = 'v' + nextIdx;
    }
    var imgName = customImageName || (currentVer ? currentVer.imageName : '');
    var imgUrl = customImageDataUrl || (currentVer ? currentVer.imageDataUrl : '');
    next.versions[newId] = createEmptyVersion(newId, newId, imgName, imgUrl);
    next.versionOrder.push(newId);
    next.activeVersionId = newId;
    next.selectedPinId = null;
    return next;
  }

  function getPinCounts(versionObj) {
    if (!versionObj || !Array.isArray(versionObj.pins)) {
      return { total: 0, pending: 0, fixed: 0 };
    }
    var pending = 0;
    var fixed = 0;
    for (var i = 0; i < versionObj.pins.length; i++) {
      if (versionObj.pins[i].status === 'fixed') fixed++;
      else pending++;
    }
    return { total: versionObj.pins.length, pending: pending, fixed: fixed };
  }

  function computeArtFingerprint(state, versionId) {
    var ver = state && state.versions ? state.versions[versionId || state.activeVersionId] : null;
    if (!ver || !ver.imageDataUrl) return '';
    var canonical = JSON.stringify({
      workshop: sanitizeText(state.meta && state.meta.workshop, 120),
      client: sanitizeText(state.meta && state.meta.client, 120),
      jobSku: sanitizeText(state.meta && state.meta.jobSku, 120),
      finish: sanitizeText(state.meta && state.meta.finish, 120),
      versionId: ver.id,
      imageName: ver.imageName,
      imageDataUrl: ver.imageDataUrl,
      pins: ver.pins.map(function (p) {
        return {
          number: p.number,
          xPct: p.xPct,
          yPct: p.yPct,
          category: p.category,
          comment: p.comment,
          status: p.status
        };
      })
    });
    return sha256Hex(canonical);
  }

  function canApproveVersion(state, checklist, approverName) {
    var ver = getActiveVersion(state);
    if (!ver || !ver.imageDataUrl) {
      return { ok: false, reason: 'Carga o selecciona un arte primero.' };
    }
    if (ver.approved) {
      return { ok: false, reason: 'Esta versión ya está aprobada.' };
    }
    var checksOk = Boolean(
      checklist &&
      checklist.textChecked &&
      checklist.pricesChecked &&
      checklist.specsChecked
    );
    if (!checksOk) {
      return { ok: false, reason: 'Marca los 3 puntos del checklist antes de aprobar.' };
    }
    var cleanName = sanitizeText(approverName, 80);
    if (cleanName.length < 2) {
      return { ok: false, reason: 'Ingresa el nombre de quien aprueba.' };
    }
    return { ok: true, reason: null };
  }

  function approveVersion(state, checklist, approverName, timestampIso) {
    var validation = canApproveVersion(state, checklist, approverName);
    if (!validation.ok) {
      return { state: state, error: validation.reason };
    }
    var next = cloneState(state);
    var ver = getActiveVersion(next);
    var hash = computeArtFingerprint(next, ver.id);
    ver.approved = true;
    ver.approval = {
      approverName: sanitizeText(approverName, 80),
      approvedAtIso: timestampIso || new Date().toISOString(),
      sha256: hash,
      checklist: {
        textChecked: true,
        pricesChecked: true,
        specsChecked: true
      }
    };
    return { state: next, error: null };
  }

  function unlockVersion(state) {
    var next = cloneState(state);
    var ver = getActiveVersion(next);
    if (!ver) return next;
    ver.approved = false;
    ver.approval = null;
    return next;
  }

  function formatLocalDate(isoStr) {
    try {
      var d = isoStr ? new Date(isoStr) : new Date();
      return d.toLocaleString('es-PE', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (_) {
      return String(isoStr || '');
    }
  }

  function buildWhatsAppText(state) {
    var ver = getActiveVersion(state);
    if (!ver) return '';
    var meta = state.meta || {};
    var job = meta.jobSku || 'Arte sin código';
    var client = meta.client || 'Cliente por definir';
    var workshop = meta.workshop || 'Taller gráfico';
    var lines = [];

    if (ver.approved && ver.approval) {
      lines.push('*ARTE FINAL APROBADO — ' + workshop + '*');
      lines.push('Trabajo/SKU: ' + job);
      lines.push('Cliente: ' + client);
      lines.push('Versión aprobada: ' + ver.label);
      if (meta.finish) lines.push('Acabado/medidas: ' + meta.finish);
      lines.push('Aprobado por: ' + ver.approval.approverName);
      lines.push('Fecha/hora: ' + formatLocalDate(ver.approval.approvedAtIso));
      lines.push('Huella SHA-256: ' + ver.approval.sha256.slice(0, 16).toUpperCase() + '...');
      lines.push('Código completo: ' + ver.approval.sha256);
      var countsApproved = getPinCounts(ver);
      lines.push('Observaciones: ' + countsApproved.fixed + ' corregidas, ' + countsApproved.pending + ' pendientes.');
      lines.push('_Constancia generada con ArteOK (beta local N1)._');
    } else {
      var counts = getPinCounts(ver);
      lines.push('*REVISIÓN DE ARTE — ' + workshop + '*');
      lines.push('Trabajo/SKU: ' + job);
      lines.push('Cliente: ' + client);
      lines.push('Versión: ' + ver.label);
      if (meta.finish) lines.push('Acabado/medidas: ' + meta.finish);
      lines.push('Resumen: ' + counts.pending + ' pendiente(s) / ' + counts.fixed + ' corregido(s)');
      if (ver.pins.length > 0) {
        lines.push('');
        ver.pins.forEach(function (p) {
          var statusLabel = p.status === 'fixed' ? 'Corregido' : 'Pendiente';
          var note = p.comment || '(sin comentario)';
          lines.push('#' + p.number + ' [' + p.category + '] (' + statusLabel + '): ' + note);
        });
      } else {
        lines.push('Sin pines registrados todavía.');
      }
      lines.push('');
      lines.push('_Enviado desde ArteOK (beta local N1)._');
    }
    return lines.join('\n');
  }

  function buildWhatsAppUrl(state) {
    return 'https://wa.me/?text=' + encodeURIComponent(buildWhatsAppText(state));
  }

  function exportProjectJson(state) {
    return JSON.stringify(state, null, 2);
  }

  function importProjectJson(rawText) {
    try {
      var parsed = JSON.parse(String(rawText || ''));
      if (!parsed || typeof parsed !== 'object' || !parsed.versions || !Array.isArray(parsed.versionOrder)) {
        return { ok: false, state: null, error: 'El archivo JSON no corresponde a una sesión válida de ArteOK.' };
      }
      if (parsed.versionOrder.length === 0) {
        return { ok: false, state: null, error: 'La sesión importada no contiene versiones.' };
      }
      var clean = createInitialState();
      clean.activeSampleId = parsed.activeSampleId || null;
      clean.meta = {
        workshop: sanitizeText(parsed.meta && parsed.meta.workshop, 120),
        client: sanitizeText(parsed.meta && parsed.meta.client, 120),
        jobSku: sanitizeText(parsed.meta && parsed.meta.jobSku, 120),
        finish: sanitizeText(parsed.meta && parsed.meta.finish, 120)
      };
      clean.versionOrder = [];
      clean.versions = {};

      parsed.versionOrder.forEach(function (vid) {
        var src = parsed.versions[vid];
        if (!src || typeof src !== 'object') return;
        var cleanId = sanitizeText(vid, 24);
        if (!cleanId) return;
        var ver = createEmptyVersion(
          cleanId,
          sanitizeText(src.label || cleanId, 24),
          sanitizeText(src.imageName, 160),
          typeof src.imageDataUrl === 'string' ? src.imageDataUrl : ''
        );
        if (Array.isArray(src.pins)) {
          ver.pins = src.pins.map(function (p, idx) {
            return {
              id: sanitizeText(p.id || ('pin-' + idx), 40),
              number: idx + 1,
              xPct: clampPercent(p.xPct),
              yPct: clampPercent(p.yPct),
              category: PIN_CATEGORIES.indexOf(p.category) !== -1 ? p.category : PIN_CATEGORIES[0],
              comment: sanitizeText(p.comment, 400),
              status: p.status === 'fixed' ? 'fixed' : 'pending'
            };
          });
        }
        if (src.approved && src.approval) {
          ver.approved = true;
          ver.approval = {
            approverName: sanitizeText(src.approval.approverName, 80),
            approvedAtIso: sanitizeText(src.approval.approvedAtIso, 40),
            sha256: sanitizeText(src.approval.sha256, 64),
            checklist: {
              textChecked: Boolean(src.approval.checklist && src.approval.checklist.textChecked),
              pricesChecked: Boolean(src.approval.checklist && src.approval.checklist.pricesChecked),
              specsChecked: Boolean(src.approval.checklist && src.approval.checklist.specsChecked)
            }
          };
        }
        clean.versionOrder.push(cleanId);
        clean.versions[cleanId] = ver;
      });

      if (clean.versionOrder.length === 0) {
        return { ok: false, state: null, error: 'No se encontraron versiones válidas en el archivo.' };
      }
      clean.activeVersionId = clean.versions[parsed.activeVersionId] ? parsed.activeVersionId : clean.versionOrder[0];
      var activeVer = clean.versions[clean.activeVersionId];
      clean.selectedPinId = activeVer.pins.length ? activeVer.pins[0].id : null;
      return { ok: true, state: clean, error: null };
    } catch (_) {
      return { ok: false, state: null, error: 'No se pudo leer el archivo JSON. Verifica que no esté dañado.' };
    }
  }

  root.ArteOKEngine = {
    MAX_IMAGE_BYTES: MAX_IMAGE_BYTES,
    PIN_CATEGORIES: PIN_CATEGORIES,
    sha256Hex: sha256Hex,
    clampPercent: clampPercent,
    sanitizeText: sanitizeText,
    validateImageFile: validateImageFile,
    createInitialState: createInitialState,
    getActiveVersion: getActiveVersion,
    addPin: addPin,
    updatePin: updatePin,
    deletePin: deletePin,
    switchVersion: switchVersion,
    createNewVersion: createNewVersion,
    getPinCounts: getPinCounts,
    computeArtFingerprint: computeArtFingerprint,
    canApproveVersion: canApproveVersion,
    approveVersion: approveVersion,
    unlockVersion: unlockVersion,
    formatLocalDate: formatLocalDate,
    buildWhatsAppText: buildWhatsAppText,
    buildWhatsAppUrl: buildWhatsAppUrl,
    exportProjectJson: exportProjectJson,
    importProjectJson: importProjectJson
  };
})(typeof window !== 'undefined' ? window : globalThis);
