#!/usr/bin/env node
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import {
  cleanEndpointUrl,
  maskSecret,
  readClaudeConfig,
  readCodexConfig,
  readEnvConfig,
  readGeminiConfig,
} from '../lib/config-reader.mjs';
import {
  createVerificationJobs,
  fetchPublicReport,
  fetchVerificationModels,
  pollVerificationJobs,
  resolveBases,
} from '../lib/client.mjs';
import { formatCompareTable, formatSingleReportText, summarizeReport } from '../lib/format.mjs';

function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '-h' || token === '--help') {
      flags.help = true;
    } else if (token === '-y' || token === '--yes') {
      flags.yes = true;
    } else if (token.startsWith('--')) {
      const eq = token.indexOf('=');
      if (token.startsWith('--yes=')) throw new Error('Use --yes without a value to confirm.');
      if (eq > 0) {
        flags[token.slice(2, eq)] = token.slice(eq + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (next !== undefined && !next.startsWith('-')) {
          flags[key] = next;
          i += 1;
        } else {
          flags[key] = true;
        }
      }
    } else {
      positionals.push(token);
    }
  }
  return { command: positionals[0] || '', args: positionals.slice(1), flags };
}

function printHelp() {
  console.log(`Mozhenzhen CLI (mzz) — Verify AI API relays from your terminal

Usage:
  mzz verify [options]                 Run model authenticity & checkup on an API endpoint
  mzz report <report-id-or-url>        Display summary of a public verification report
  mzz compare <id1> <id2> [id3]        Compare 2–3 verification reports side by side
  mzz compare --url-a <url> --key-a <k> --url-b <url> --key-b <k> --model <m>

Verify options:
  --url <url>             Relay base URL (or /v1/responses URL)
  --key <api-key>         API key to verify (or read via --from-env / --from-claude / --from-codex)
  --model <m1,m2>         Model code(s) to verify (comma-separated; omits to list available models)
  --full                  Run Full Checkup (prompt cache, context window, streaming/tools/JSON)
  --extended-context      Also test 400K / 1M context tiers (with --full)
  --no-compat             Skip Claude Code / Codex / Gemini CLI / chat-app compatibility checks
  --protocol <mode>       auto (default) | responses | chat_completions
  --group <name>          Optional relay group name
  --from-env              Auto-read endpoint & key from current shell environment
  --from-claude           Auto-read from ~/.claude/settings.json
  --from-codex            Auto-read from ~/.codex/config.toml + env key
  --from-gemini           Auto-read from ~/.gemini/.env + env key
  --yes, -y               Authorize key submission and provider charges without prompting
  --json                  Print raw JSON result to stdout
  --site <url>            Override Mozhenzhen site URL (default: https://mozhenzhen.com)

Privacy & isolation:
  Completely separate from Mozhenzhen's keyless read-only MCP (mozhenzhen-skill).
  Your key goes to the displayed API host for model discovery (if needed) and verification.
  Verification makes real API calls. Your provider may charge for usage.
  Public report lookups do not submit a key or start a verification.`);
}

async function confirmSend(connections, { apiBase, yes, full, contextExtended }, discovery = false) {
  if (!yes && !input.isTTY) {
    throw new Error('Refusing to send API key without confirmation in non-TTY mode. Pass --yes to confirm.');
  }
  const destination = new URL(apiBase).origin;
  const action = discovery ? 'model lookup' : 'verification';
  console.error(`Ready to submit ${action} to ${destination}:`);
  for (const { endpoint, apiKey, models, source } of connections) {
    if (!endpoint) throw new Error('Missing endpoint URL.');
    if (!apiKey) throw new Error('Missing API key.');
    if (source) console.error(`  Config source : ${source}`);
    console.error(`  Endpoint host : ${new URL(endpoint).host}`);
    console.error(`  API Key       : ${maskSecret(apiKey)} (masked preview)`);
    if (!discovery) console.error(`  Models        : ${models.join(', ')}`);
  }
  if (discovery) {
    console.error('Model lookup sends your key. Verification requires separate confirmation.');
  } else {
    console.error(`  Plan          : ${full ? 'Full Checkup' : 'Standard Verification'}${full && contextExtended ? ' + extended context' : ''}`);
    console.error('Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.');
  }
  if (yes) return;
  const rl = createInterface({ input, output: process.stderr });
  try {
    const answer = (await rl.question('Proceed? [y/N] ')).trim().toLowerCase();
    if (answer !== 'y' && answer !== 'yes') throw new Error('Aborted.');
  } finally {
    rl.close();
  }
}

function resolveConnectionFromFlags(flags) {
  let detected = null;
  if (flags['from-claude']) detected = readClaudeConfig();
  else if (flags['from-codex']) detected = readCodexConfig();
  else if (flags['from-gemini']) detected = readGeminiConfig();
  else if (flags['from-env']) detected = readEnvConfig();

  const endpoint = cleanEndpointUrl(flags.url || detected?.endpoint || '');
  const apiKey = String(flags.key || detected?.apiKey || '').trim();
  const modelRaw = flags.model || detected?.model || '';
  const models = String(modelRaw)
    .split(',')
    .map((m) => m.trim())
    .filter(Boolean);
  const protocol = String(flags.protocol || detected?.protocol || 'auto');
  return {
    source: detected?.source || '',
    endpoint,
    apiKey,
    models,
    protocol,
    manualModelEntry: models.length > 0,
  };
}

async function selectModels(connection, options) {
  const { endpoint, apiKey, models } = connection;
  if (models.length) return;
  await confirmSend([connection], options, true);
  const { apiBase, yes } = options;
  const catalog = await fetchVerificationModels({ endpointUrl: endpoint, apiKey, apiBase });
  const verifiable = (catalog?.items || []).filter((item) => item?.verifiable !== false && item?.model_code);
  if (!verifiable.length) {
    throw new Error('No verifiable models returned by endpoint. Pass --model <model_code> explicitly.');
  }
  if (!input.isTTY || yes) {
    console.error('Available verifiable models:');
    for (const item of verifiable.slice(0, 25)) {
      console.error(`  - ${item.model_code}`);
    }
    throw new Error('Specify --model <model_code> to start verification.');
  }
  const rl = createInterface({ input, output: process.stderr });
  try {
    verifiable.slice(0, 15).forEach((item, idx) => {
      console.error(`  [${idx + 1}] ${item.model_code}`);
    });
    const pick = (await rl.question('Choose model number or type model code: ')).trim();
    const index = Number(pick);
    if (Number.isInteger(index) && index >= 1 && index <= verifiable.length) {
      connection.models = [String(verifiable[index - 1].model_code)];
    } else if (pick) {
      connection.models = [pick];
      connection.manualModelEntry = true;
    } else {
      throw new Error('No model selected.');
    }
  } finally {
    rl.close();
  }
}

async function runVerifyOne({ endpoint, apiKey, models, manualModelEntry }, { full, contextExtended, clientCompat, protocol, groupName, siteBase, apiBase }) {
  const created = await createVerificationJobs({
    endpointUrl: endpoint,
    apiKey,
    models,
    full,
    contextExtended,
    clientCompat,
    apiProtocol: protocol,
    groupName,
    manualModelEntry,
    apiBase,
  });
  const jobs = Array.isArray(created?.items) ? created.items : (created?.item ? [created.item] : []);
  const jobIds = jobs.map((j) => Number(j.id)).filter((id) => id > 0);
  const statusToken = String(created?.status_token || '');
  if (!jobIds.length) throw new Error('Verification job did not return any job IDs.');

  let lastProgressKey = '';
  const finished = await pollVerificationJobs({
    jobIds,
    statusToken,
    apiBase,
    onProgress(items) {
      const line = items
        .map((job) => {
          const pct = Number(job?.metadata_json?.progress_percent || 0);
          const step = String(job?.metadata_json?.current_step_label || job?.state || 'queued');
          return `${job.model_code || job.id}: ${step} (${pct}%)`;
        })
        .join(' | ');
      if (line !== lastProgressKey) {
        console.error(`  ${line}`);
        lastProgressKey = line;
      }
    },
  });

  const reports = [];
  for (const job of finished) {
    if (job.report?.report_id) {
      reports.push({ job, report: job.report, summary: summarizeReport(job.report, siteBase) });
    } else if (job.report_id) {
      const fullReport = await fetchPublicReport(job.report_id, { apiBase, statusToken });
      reports.push({ job, report: fullReport, summary: summarizeReport(fullReport, siteBase) });
    } else {
      reports.push({ job, report: null, summary: null });
    }
  }
  return reports;
}

async function main() {
  const { command, args, flags } = parseArgs(process.argv.slice(2));
  if (flags.help || !command || command === 'help') {
    printHelp();
    return;
  }
  const { siteBase, apiBase } = resolveBases(flags.site);

  if (command === 'report') {
    const idOrUrl = args[0];
    if (!idOrUrl) throw new Error('Usage: mzz report <report-id-or-url>');
    const item = await fetchPublicReport(idOrUrl, { apiBase });
    const summary = summarizeReport(item, siteBase);
    if (flags.json) {
      console.log(JSON.stringify(summary, null, 2));
    } else {
      console.log(formatSingleReportText(summary));
    }
    return;
  }

  const options = {
    full: Boolean(flags.full),
    contextExtended: Boolean(flags['extended-context']),
    clientCompat: !flags['no-compat'],
    protocol: String(flags.protocol || 'auto'),
    yes: flags.yes === true,
    siteBase,
    apiBase,
  };

  if (command === 'verify') {
    const conn = resolveConnectionFromFlags(flags);
    options.protocol = conn.protocol;
    options.groupName = String(flags.group || '');
    await selectModels(conn, options);
    await confirmSend([conn], options);
    const results = await runVerifyOne(conn, options);
    if (flags.json) {
      console.log(JSON.stringify(results.map((r) => r.summary || { state: r.job.state, error: r.job?.metadata_json?.failure_reason }), null, 2));
      return;
    }
    for (const entry of results) {
      if (entry.summary) {
        console.log('');
        console.log(formatSingleReportText(entry.summary));
      } else {
        console.error(`\n[${entry.job.model_code}] Verification failed: ${entry.job?.metadata_json?.failure_reason || entry.job.state}`);
      }
    }
    if (results.filter((r) => r.summary?.reportId).length >= 2) {
      const ids = results.map((r) => r.summary?.reportId).filter(Boolean).slice(0, 3).map(encodeURIComponent).join(',');
      console.log(`\nSide-by-side compare: ${siteBase}/reports/compare?ids=${ids}`);
    }
    return;
  }

  if (command === 'compare') {
    if (flags['url-a'] && flags['url-b']) {
      const model = String(flags.model || '').trim();
      if (!model) throw new Error('Comparing two live endpoints requires --model <model_code>.');
      const connections = ['a', 'b'].map(side => ({
        endpoint: cleanEndpointUrl(flags[`url-${side}`]),
        apiKey: String(flags[`key-${side}`] || '').trim(),
        models: [model],
        manualModelEntry: true,
        source: `endpoint-${side}`,
      }));
      await confirmSend(connections, options);
      const [resA, resB] = await Promise.all(connections.map(conn => runVerifyOne(conn, options)));
      const summaries = [resA[0]?.summary, resB[0]?.summary].filter(Boolean);
      if (flags.json) console.log(JSON.stringify(summaries, null, 2));
      else console.log(`\n${formatCompareTable(summaries, siteBase)}`);
      return;
    }
    const ids = args.slice(0, 3);
    if (ids.length < 2) {
      throw new Error('Usage: mzz compare <report-id-1> <report-id-2> [report-id-3]');
    }
    const items = await Promise.all(ids.map((id) => fetchPublicReport(id, { apiBase })));
    const summaries = items.map((item) => summarizeReport(item, siteBase));
    if (flags.json) {
      console.log(JSON.stringify(summaries, null, 2));
    } else {
      console.log(formatCompareTable(summaries, siteBase));
    }
    return;
  }

  throw new Error(`Unknown command: ${command}. Run "mzz --help" for usage.`);
}

main().catch((err) => {
  console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
