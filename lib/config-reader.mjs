import { existsSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export function maskSecret(secret) {
  const value = String(secret || '').trim();
  if (!value) return '(empty)';
  if (value.length <= 8) return `${value.slice(0, 2)}****`;
  return `${value.slice(0, 4)}****${value.slice(-4)}`;
}

export function cleanEndpointUrl(rawUrl) {
  const raw = String(rawUrl || '').trim().replace(/^["'`]+|["'`]+$/g, '');
  if (!raw) return '';
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return raw;
  }
  const pathname = parsed.pathname || '';
  // Preserve /responses so Mozhenzhen recognizes Responses-only relays cleanly.
  if (/\/responses\/?$/i.test(pathname)) {
    parsed.pathname = pathname.replace(/\/+$/, '');
    return parsed.toString();
  }
  parsed.pathname = pathname
    .replace(/\/(?:chat\/completions|completions|messages|models)\/?$/i, '')
    .replace(/\/+$/, '');
  return parsed.toString().replace(/\/+$/, '');
}

export function isPlaceholderKey(value) {
  const v = String(value || '').trim();
  if (!v || v.length < 6) return true;
  if (/^\$\{?[A-Z0-9_]+\}?$/i.test(v)) return true;
  if (/^(?:sk-)?(?:your|xxx|test|demo|placeholder|replace|api[_-]?key|\*+)/i.test(v)) return true;
  if (v.includes('***') || v.includes('你的')) return true;
  return false;
}

export function readEnvConfig(env = process.env) {
  const candidates = [
    {
      source: 'env:anthropic',
      endpoint: env.ANTHROPIC_BASE_URL,
      apiKey: env.ANTHROPIC_AUTH_TOKEN || env.ANTHROPIC_API_KEY,
      model: env.ANTHROPIC_MODEL,
    },
    {
      source: 'env:openai',
      endpoint: env.OPENAI_BASE_URL || env.OPENAI_API_BASE,
      apiKey: env.OPENAI_API_KEY,
      model: env.OPENAI_MODEL,
    },
    {
      source: 'env:gemini',
      endpoint: env.GOOGLE_GEMINI_BASE_URL || env.GEMINI_BASE_URL,
      apiKey: env.GEMINI_API_KEY || env.GOOGLE_API_KEY,
      model: env.GEMINI_MODEL,
    },
  ];
  for (const cand of candidates) {
    if (cand.endpoint && cand.apiKey && !isPlaceholderKey(cand.apiKey)) {
      return {
        source: cand.source,
        endpoint: cleanEndpointUrl(cand.endpoint),
        apiKey: String(cand.apiKey).trim(),
        model: String(cand.model || '').trim(),
      };
    }
  }
  return null;
}

export function parseClaudeSettingsText(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(String(rawText || ''));
  } catch {
    return null;
  }
  const env = parsed?.env && typeof parsed.env === 'object' ? parsed.env : parsed;
  const endpoint = env?.ANTHROPIC_BASE_URL || env?.OPENAI_BASE_URL || '';
  const apiKey = env?.ANTHROPIC_AUTH_TOKEN || env?.ANTHROPIC_API_KEY || env?.OPENAI_API_KEY || '';
  const model = env?.ANTHROPIC_MODEL || parsed?.model || '';
  if (!endpoint && !apiKey) return null;
  return {
    source: 'claude-settings',
    endpoint: cleanEndpointUrl(endpoint),
    apiKey: isPlaceholderKey(apiKey) ? '' : String(apiKey).trim(),
    model: String(model || '').trim(),
  };
}

export function readClaudeConfig(homeDir = os.homedir()) {
  const settingsPath = path.join(homeDir, '.claude', 'settings.json');
  if (!existsSync(settingsPath)) return null;
  const parsed = parseClaudeSettingsText(readFileSync(settingsPath, 'utf8'));
  return parsed ? { ...parsed, path: settingsPath } : null;
}

export function parseCodexTomlText(rawText, env = process.env) {
  const text = String(rawText || '');
  const modelMatch = text.match(/^\s*model\s*=\s*["']([^"']+)["']/m);
  const providerMatch = text.match(/^\s*model_provider\s*=\s*["']([^"']+)["']/m);
  const baseUrlMatch = text.match(/^\s*base_url\s*=\s*["']([^"']+)["']/m);
  const envKeyMatch = text.match(/^\s*env_key\s*=\s*["']([^"']+)["']/m);
  const wireApiMatch = text.match(/^\s*wire_api\s*=\s*["']([^"']+)["']/m);

  const envKeyName = envKeyMatch ? envKeyMatch[1].trim() : 'OPENAI_API_KEY';
  const apiKey = env[envKeyName] || '';
  const endpoint = baseUrlMatch ? cleanEndpointUrl(baseUrlMatch[1]) : '';
  const wireApi = wireApiMatch ? wireApiMatch[1].trim().toLowerCase() : '';
  if (!endpoint && !apiKey) return null;
  return {
    source: `codex-config${providerMatch ? `:${providerMatch[1]}` : ''}`,
    endpoint,
    apiKey: isPlaceholderKey(apiKey) ? '' : String(apiKey).trim(),
    model: modelMatch ? modelMatch[1].trim() : '',
    protocol: wireApi === 'responses' ? 'responses' : 'auto',
    envKeyName,
  };
}

export function readCodexConfig(homeDir = os.homedir(), env = process.env) {
  const configPath = path.join(homeDir, '.codex', 'config.toml');
  if (!existsSync(configPath)) return null;
  const parsed = parseCodexTomlText(readFileSync(configPath, 'utf8'), env);
  return parsed ? { ...parsed, path: configPath } : null;
}

export function parseDotEnvText(rawText) {
  const map = {};
  for (const rawLine of String(rawText || '').split(/\r?\n/)) {
    const line = rawLine.trim().replace(/^export\s+/i, '');
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    map[key] = val;
  }
  return map;
}

export function readGeminiConfig(homeDir = os.homedir(), env = process.env) {
  const envPath = path.join(homeDir, '.gemini', '.env');
  const merged = { ...env };
  if (existsSync(envPath)) {
    Object.assign(merged, parseDotEnvText(readFileSync(envPath, 'utf8')));
  }
  const endpoint = merged.GOOGLE_GEMINI_BASE_URL || merged.GEMINI_BASE_URL || '';
  const apiKey = merged.GEMINI_API_KEY || merged.GOOGLE_API_KEY || '';
  const model = merged.GEMINI_MODEL || '';
  if (!endpoint && !apiKey) return null;
  return {
    source: existsSync(envPath) ? 'gemini-env-file' : 'env:gemini',
    path: existsSync(envPath) ? envPath : undefined,
    endpoint: cleanEndpointUrl(endpoint),
    apiKey: isPlaceholderKey(apiKey) ? '' : String(apiKey).trim(),
    model: String(model || '').trim(),
  };
}
