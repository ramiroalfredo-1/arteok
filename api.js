(function (root) {
  'use strict';

  var API_BASE = 'https://ndqncmppxralngtyceqm.supabase.co/functions/v1/arteok-api';

  function parseErrorMessage(res, data) {
    if (data && typeof data.error === 'string' && data.error.trim()) {
      return data.error.trim();
    }
    if (res.status === 403) return 'No tienes permiso para realizar esta acción.';
    if (res.status === 404) return 'Pedido no encontrado o enlace vencido.';
    if (res.status === 413) return 'El archivo supera el límite de 10 MB.';
    if (res.status === 429) return 'Demasiadas solicitudes. Espera un momento e intenta de nuevo.';
    if (res.status === 507) return 'Cuota de almacenamiento temporal alcanzada.';
    return 'Error del servidor (' + res.status + ').';
  }

  async function request(path, options) {
    var opts = options || {};
    var headers = Object.assign({}, opts.headers || {});
    if (opts.token) {
      headers['X-Arteok-Token'] = opts.token;
    }

    var res;
    try {
      res = await fetch(API_BASE + path, {
        method: opts.method || 'GET',
        headers: headers,
        body: opts.body
      });
    } catch (_networkErr) {
      throw new Error(
        'No se pudo conectar con el servidor de ArteOK (puede estar reactivándose tras inactividad). Intenta nuevamente en unos segundos.'
      );
    }

    var data = null;
    try {
      data = await res.json();
    } catch (_jsonErr) {
      data = null;
    }

    if (!res.ok) {
      var err = new Error(parseErrorMessage(res, data));
      err.status = res.status;
      throw err;
    }

    return data;
  }

  function createProject(params) {
    var form = new FormData();
    form.append('file', params.file);
    form.append('workshop', params.workshop || '');
    form.append('workshop_whatsapp', params.workshopWhatsapp || '');
    form.append('client', params.client || '');
    form.append('job_sku', params.jobSku || '');
    form.append('finish', params.finish || '');
    return request('/projects', {
      method: 'POST',
      body: form
    });
  }

  function getProject(token) {
    return request('/project', {
      method: 'GET',
      token: token
    });
  }

  function updateProject(token, updates) {
    return request('/project', {
      method: 'PATCH',
      token: token,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
  }

  function uploadVersion(token, file) {
    var form = new FormData();
    form.append('file', file);
    return request('/versions', {
      method: 'POST',
      token: token,
      body: form
    });
  }

  function approveVersion(token, versionId, approvedBy, checklist) {
    return request('/versions/' + encodeURIComponent(versionId) + '/approve', {
      method: 'POST',
      token: token,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        approved_by: approvedBy,
        checklist: {
          text: Boolean(checklist.textChecked),
          prices: Boolean(checklist.pricesChecked),
          specs: Boolean(checklist.specsChecked)
        }
      })
    });
  }

  function unlockVersion(token, versionId) {
    return request('/versions/' + encodeURIComponent(versionId) + '/unlock', {
      method: 'POST',
      token: token
    });
  }

  function createPin(token, versionId, pinData) {
    return request('/versions/' + encodeURIComponent(versionId) + '/pins', {
      method: 'POST',
      token: token,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        x_pct: pinData.xPct,
        y_pct: pinData.yPct,
        category: pinData.category,
        comment: pinData.comment || ''
      })
    });
  }

  function updatePin(token, pinId, updates) {
    return request('/pins/' + encodeURIComponent(pinId), {
      method: 'PATCH',
      token: token,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
  }

  function deletePin(token, pinId) {
    return request('/pins/' + encodeURIComponent(pinId), {
      method: 'DELETE',
      token: token
    });
  }

  root.ArteOKApi = {
    API_BASE: API_BASE,
    createProject: createProject,
    getProject: getProject,
    updateProject: updateProject,
    uploadVersion: uploadVersion,
    approveVersion: approveVersion,
    unlockVersion: unlockVersion,
    createPin: createPin,
    updatePin: updatePin,
    deletePin: deletePin
  };
})(window);
