# MoZhenZhen CLI (`mozhenzhen-cli`)

[简体中文](./README.zh-CN.md) | **English**

Lightweight, zero-dependency command-line tool for **[MoZhenZhen (模真真)](https://mozhenzhen.com/en/verify)** AI model verification.

Verify whether an AI API relay serves the genuine model, check hidden system-prompt injection, invisible zero-width watermarks, prompt-cache billing, context window length, and Claude Code / Codex / Gemini CLI compatibility — straight from your terminal.

- **Zero external dependencies** (Node.js ≥ 18 built-in `fetch`)
- **Explicit masked confirmation** before sending any API key
- **Strict isolation from MoZhenZhen's keyless MCP**: MoZhenZhen's public MCP (`mozhenzhen/mozhenzhen-skill` / `https://mozhenzhen.com/api/mzz/mcp`) stays 100% keyless and read-only. This standalone CLI talks directly to `https://mozhenzhen.com/api/mzz/verification-jobs` only when you run it.
- **No key storage**: API keys are never written to disk, logged, or included in public reports.

---

## Quick Start

```bash
# Clone & run directly (no npm install required)
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# Or link globally
npm link
mzz --help
```

---

## Common Commands

### 1. Verify an API Endpoint

```bash
# Standard verification (14 checks: connectivity, API compliance, hidden input, watermark, system prompt, model authenticity)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-5-5

# Full Checkup (+ prompt cache billing, context window, streaming/tools/JSON, software compatibility)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-5-5 --full

# Auto-read your local Claude Code / Codex / Gemini CLI / shell config (asks for masked confirmation first)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Compare Reports or Two Relays Side by Side

```bash
# Compare 2–3 existing MoZhenZhen report IDs or URLs
mzz compare MZZR20261223AAA MZZR20261223BBB

# Verify two relays concurrently for the same model and output a side-by-side table + web compare URL
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-5-5 --full --yes
```

### 3. Read Any Public Report in the Terminal

```bash
mzz report MZZR20261223AAA
mzz report https://mozhenzhen.com/reports/MZZR20261223AAA --json
```

---

## Security & Privacy

- All verification requests go directly over HTTPS to `https://mozhenzhen.com/api/mzz/verification-jobs`.
- When using `--from-claude`, `--from-codex`, `--from-gemini`, or `--from-env`, the CLI displays the target host and a masked key preview (`sk-a****5678`) and waits for `[Y/n]` confirmation unless `--yes` is explicitly passed.
- Public verification reports redact API keys, raw endpoint paths, and raw prompts/responses.
- We still recommend using a disposable or low-balance test API key when verifying unfamiliar relays.

---

## Links

- Web Verification: <https://mozhenzhen.com/en/verify>
- Side-by-Side Report Comparison: <https://mozhenzhen.com/en/reports/compare>
- Keyless Read-Only MCP & Agent Skill: <https://github.com/mozhenzhen/mozhenzhen-skill>
