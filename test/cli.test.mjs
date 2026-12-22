import assert from 'node:assert/strict';
import test from 'node:test';
import {
  cleanEndpointUrl,
  maskSecret,
  parseClaudeSettingsText,
  parseCodexTomlText,
  parseDotEnvText,
  readEnvConfig,
} from '../lib/config-reader.mjs';
import { extractReportId, fetchPublicReport, pollVerificationJobs } from '../lib/client.mjs';
import { formatCompareTable, formatSingleReportText, summarizeReport } from '../lib/format.mjs';

test('config reader masks keys safely and parses env, Claude Code, Codex, and dotenv configs', () => {
  assert.equal(maskSecret('sk-abcdefgh12345678'), 'sk-a****5678');
  assert.equal(maskSecret('short'), 'sh****');
  assert.equal(cleanEndpointUrl('https://relay.example.com/v1/chat/completions'), 'https://relay.example.com/v1');
  assert.equal(cleanEndpointUrl('https://relay.example.com/v1/responses/'), 'https://relay.example.com/v1/responses');

  const envCfg = readEnvConfig({
    ANTHROPIC_BASE_URL: 'https://claude.relay.test/v1/messages',
    ANTHROPIC_AUTH_TOKEN: 'sk-ant-real-token-9999',
    ANTHROPIC_MODEL: 'claude-sonnet-5-5',
  });
  assert.deepEqual(envCfg, {
    source: 'env:anthropic',
    endpoint: 'https://claude.relay.test/v1',
    apiKey: 'sk-ant-real-token-9999',
    model: 'claude-sonnet-5-5',
  });

  const claudeCfg = parseClaudeSettingsText(JSON.stringify({
    env: {
      ANTHROPIC_BASE_URL: 'https://cc.example.com',
      ANTHROPIC_AUTH_TOKEN: 'sk-cc-secret-123456',
      ANTHROPIC_MODEL: 'claude-opus-5',
    },
  }));
  assert.equal(claudeCfg.endpoint, 'https://cc.example.com');
  assert.equal(claudeCfg.apiKey, 'sk-cc-secret-123456');
  assert.equal(claudeCfg.model, 'claude-opus-5');

  const codexCfg = parseCodexTomlText(`
    model = "gpt-6-astra"
    model_provider = "relay"

    [model_providers.relay]
    base_url = "https://codex.example.com/v1"
    env_key = "CUSTOM_CODEX_KEY"
    wire_api = "responses"
  `, { CUSTOM_CODEX_KEY: 'sk-codex-real-8888' });
  assert.equal(codexCfg.endpoint, 'https://codex.example.com/v1');
  assert.equal(codexCfg.apiKey, 'sk-codex-real-8888');
  assert.equal(codexCfg.protocol, 'responses');
  assert.equal(codexCfg.model, 'gpt-6-astra');

  const dot = parseDotEnvText('export GEMINI_API_KEY="AIza-test-12345678"\nGOOGLE_GEMINI_BASE_URL=https://g.example.com\n');
  assert.equal(dot.GEMINI_API_KEY, 'AIza-test-12345678');
  assert.equal(dot.GOOGLE_GEMINI_BASE_URL, 'https://g.example.com');
});

test('client extracts report IDs, polls jobs, and formats single + compare views', async () => {
  assert.equal(extractReportId('https://mozhenzhen.com/reports/MZZR20261223ABC'), 'MZZR20261223ABC');
  assert.equal(extractReportId('MZZR20261223XYZ'), 'MZZR20261223XYZ');

  let polls = 0;
  const fakeFetch = async (url) => {
    if (String(url).endsWith('/verification-jobs/status')) {
      polls += 1;
      const done = polls >= 2;
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({
          items: [{
            id: 1,
            model_code: 'claude-sonnet-5-5',
            state: done ? 'succeeded' : 'running',
            report_id: done ? 'MZZR20261223TEST1' : null,
            metadata_json: { progress_percent: done ? 100 : 40, current_step_label: done ? '完成' : '独立采样' },
          }],
        }),
      };
    }
    return {
      ok: true,
      status: 200,
      text: async () => JSON.stringify({
        item: {
          report_id: 'MZZR20261223TEST1',
          provider_name: 'RelayAlpha',
          model_name: 'Claude Sonnet 5.5',
          result_level: '身份一致',
          summary_json: {
            group_name: 'official',
            verification_plan: 'full',
            api_protocol: { resolved: 'chat_completions' },
            standardized_result: { identity_comparison: { verdict: 'passed', model_consistency: 99, brand_consistency: 100 } },
            prompt_integrity: {
              hidden_input: { status: 'detected', extra_tokens: 4100, cached_tokens: 3900 },
              output_purity: { status: 'clean', invisible_char_count: 0 },
              system_instruction: { status: 'passed' },
            },
            specialty_results: [
              { code: 'usage_cache', status: 'attention', cache_hit_rate: 0 },
              { code: 'context_truth', status: 'observed', label: '128K 通过' },
            ],
            client_compatibility: { results: [{ protocol: 'anthropic_messages', software: ['Claude Code'], state: 'passed' }] },
          },
        },
      }),
    };
  };

  const items = await pollVerificationJobs({ jobIds: [1], statusToken: 'tok', intervalMs: 1, fetchImpl: fakeFetch });
  assert.equal(items[0].state, 'succeeded');
  assert.equal(polls, 2);

  const report = await fetchPublicReport('MZZR20261223TEST1', { fetchImpl: fakeFetch });
  const summary = summarizeReport(report);
  const singleText = formatSingleReportText(summary);
  assert.ok(singleText.includes('MZZR20261223TEST1'));
  assert.ok(singleText.includes('+~4100 extra tokens'));
  assert.ok(singleText.includes('Claude Code: OK'));
  assert.ok(singleText.includes('https://mozhenzhen.com/reports/MZZR20261223TEST1'));

  const table = formatCompareTable([summary, { ...summary, reportId: 'MZZR20261223TEST2', provider: 'RelayBeta', cacheHitRate: 0.98, cacheStatus: 'normal' }]);
  assert.ok(table.includes('RelayAlpha'));
  assert.ok(table.includes('RelayBeta'));
  assert.ok(table.includes('https://mozhenzhen.com/reports/compare?ids=MZZR20261223TEST1,MZZR20261223TEST2'));
});
