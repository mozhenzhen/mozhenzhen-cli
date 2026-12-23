const DEFAULT_API_BASE = 'https://mozhenzhen.com/api/mzz';
const DEFAULT_SITE_BASE = 'https://mozhenzhen.com';

export function resolveBases(customSite) {
  const siteBase = String(customSite || process.env.MZZ_SITE_URL || DEFAULT_SITE_BASE).replace(/\/+$/, '');
  const apiBase = String(process.env.MZZ_API_BASE || `${siteBase}/api/mzz`).replace(/\/+$/, '');
  return { siteBase, apiBase };
}

export function extractReportId(raw) {
  const text = String(raw || '').trim();
  const match = text.match(/MZZ[A-Z0-9_-]{6,}/i);
  return match ? match[0] : text.replace(/[^a-zA-Z0-9_-]/g, '');
}

async function requestJson(url, { method = 'GET', body, headers = {}, fetchImpl = fetch } = {}) {
  const reqHeaders = {
    Accept: 'application/json',
    'User-Agent': 'mozhenzhen-cli/0.1.1',
    ...headers,
  };
  let payload;
  if (body !== undefined) {
    reqHeaders['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetchImpl(url, { method, headers: reqHeaders, body: payload });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  if (!res.ok) {
    const detail = json?.detail || json?.message || text.slice(0, 200) || `HTTP ${res.status}`;
    const err = new Error(`Mozhenzhen API error (${res.status}): ${detail}`);
    err.status = res.status;
    throw err;
  }
  return json;
}

export async function fetchVerificationModels({ endpointUrl, apiKey, apiBase = DEFAULT_API_BASE, fetchImpl = fetch }) {
  return requestJson(`${apiBase}/verification-models`, {
    method: 'POST',
    body: { endpoint_url: endpointUrl, api_key: apiKey },
    fetchImpl,
  });
}

export async function createVerificationJobs({
  endpointUrl,
  apiKey,
  models,
  full = false,
  contextExtended = false,
  clientCompat = true,
  apiProtocol = 'auto',
  groupName = '',
  manualModelEntry = false,
  apiBase = DEFAULT_API_BASE,
  fetchImpl = fetch,
}) {
  const addonChecks = full ? ['usage_cache', 'context_truth', 'capability'] : [];
  const body = {
    verification_mode: 'quick',
    endpoint_url: endpointUrl,
    api_key: apiKey,
    selected_model_codes: models,
    addon_checks: addonChecks,
    context_extended: Boolean(full && contextExtended),
    client_compat: Boolean(clientCompat),
    api_protocol: apiProtocol || 'auto',
    manual_model_entry: Boolean(manualModelEntry),
  };
  if (groupName) body.group_name = groupName;
  return requestJson(`${apiBase}/verification-jobs`, {
    method: 'POST',
    body,
    fetchImpl,
  });
}

export async function pollVerificationJobs({
  jobIds,
  statusToken,
  apiBase = DEFAULT_API_BASE,
  intervalMs = 3000,
  timeoutMs = 15 * 60 * 1000,
  onProgress,
  fetchImpl = fetch,
}) {
  const started = Date.now();
  while (true) {
    const data = await requestJson(`${apiBase}/verification-jobs/status`, {
      method: 'POST',
      body: { job_ids: jobIds, status_token: statusToken },
      fetchImpl,
    });
    const items = Array.isArray(data?.items) ? data.items : [];
    if (onProgress) onProgress(items);
    const done = items.length > 0 && items.every((job) => ['succeeded', 'failed', 'canceled'].includes(String(job.state || '')));
    if (done) return items;
    if (Date.now() - started > timeoutMs) {
      throw new Error('Timed out waiting for verification job to finish.');
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
}

export async function fetchPublicReport(reportIdOrUrl, { apiBase = DEFAULT_API_BASE, statusToken = '', fetchImpl = fetch } = {}) {
  const id = extractReportId(reportIdOrUrl);
  if (!id) throw new Error('Invalid report ID or URL.');
  const headers = statusToken ? { 'X-MZZ-Verification-Status-Token': statusToken } : {};
  const data = await requestJson(`${apiBase}/reports/${encodeURIComponent(id)}`, {
    method: 'GET',
    headers,
    fetchImpl,
  });
  return data?.item || data;
}
