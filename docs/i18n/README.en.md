<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Command-line verification tool for AI models and API relay providers" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Before you buy AI, check Mozhenzhen — a zero-dependency CLI tool for verifying AI models and API relay providers</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <a href="../../README.md">简体中文</a> ·
  <a href="README.zh-hant.md">繁體中文</a> ·
  <strong>English</strong> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.vi.md">Tiếng Việt</a> ·
  <a href="README.th.md">ไทย</a> ·
  <a href="README.id.md">Bahasa Indonesia</a>
</p>
<!-- mzz:lang-switcher:end -->

<p align="center">
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/mozhenzhen/mozhenzhen-cli/ci.yml?branch=main&style=flat-square&label=CI&labelColor=1f2129&color=0f7a49" /></a>
  <a href="../../package.json"><img alt="Node >=18" src="https://img.shields.io/badge/Node-%3E%3D18-ffcc32?style=flat-square&labelColor=1f2129&color=ffcc32" /></a>
  <a href="../../package.json"><img alt="Zero Dependencies" src="https://img.shields.io/badge/Dependencies-0-0f7a49?style=flat-square&labelColor=1f2129&color=0f7a49" /></a>
  <a href="../../LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-4b4f57?style=flat-square&labelColor=1f2129&color=4b4f57" /></a>
  <a href="README.en.md"><img alt="13 Languages" src="https://img.shields.io/badge/Languages-13-4b4f57?style=flat-square&labelColor=1f2129&color=4b4f57" /></a>
</p>

<p align="center">
  <a href="https://mozhenzhen.com/en">Official site mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">GitHub profile</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Public pricing data repository</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill and MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI verification tool</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/en/verify)** is the official lightweight open-source CLI verification tool (commands: `mzz` / `mozhenzhen`). With zero third-party dependencies and built on Node.js ≥ 18 native `fetch`, you can start model verification, a full inspection, and side-by-side comparison of multi-provider reports for an AI API relay provider with a single terminal command.

> **Neutral stance**: Free for users · We do not sell AI services ourselves · Rankings are not paid for · Sources are verifiable

> **Mozhenzhen charges no verification fee. Live checks use your API quota and your provider may charge you. Full and extended checks use more tokens. Comparing two live endpoints uses both accounts.**
>
> Without a selected model, confirm sending your key to list models, then confirm verification separately. Enter cancels. Use `--yes` only to authorize these steps in advance.

---

## Why use CLI verification

| Zero external dependencies, transparent source | Automatic local config detection | Explicit redacted confirmation before sending | Full inspection and side-by-side comparison |
| :--- | :--- | :--- | :--- |
| No third-party npm packages are introduced; only the Node.js ≥ 18 built-in standard library is used. All logic is clearly distributed across `bin/` and `lib/`, so you can read and audit it directly before use. | Optionally reads the current environment variables, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`), and Gemini CLI (`~/.gemini/.env`), and automatically filters out placeholder keys. | Before sending, displays the target domain and a redacted preview (e.g. `sk-a****5678`) in the terminal and waits for `[y/N]` confirmation; in non-interactive environments, it refuses to send directly if `--yes` is not passed. | Supports multi-round independent sampling against official reference baselines, hidden-input and invisible-watermark checks, cache billing and context-length testing, coding-tool compatibility detection, and concurrent side-by-side comparison of two providers. |

---

## Quick start

> **Installation note**: This tool is distributed directly via the GitHub repository (zero external dependencies). You can install and run it using any of the following methods.

### 1. Install (choose one, Node.js ≥ 18 required)

```bash
# Option A: Install globally directly from GitHub (recommended; automatically registers the mzz and mozhenzhen commands)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# Option B: Clone the source and run directly or link locally
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# To use the mzz command globally
npm link
```

### 2. Start verification and sample terminal output

```bash
# Read local Claude Code configuration and start a full check (shows redacted info and waits for confirmation before sending)
mzz verify --from-claude --full
```

The terminal output below is illustrative.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: Sampling (40%)
  claude-sonnet-4-6: Done (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : Identity Matched (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K Passed
Thinking : Signature OK
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## Data flow and security boundaries

```mermaid
flowchart LR
    A["Read local parameters or configuration<br/>--url/--key or --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Local redacted preview and confirmation<br/>Shows host and sk-a****5678, no disk writes, no logs"]
    B -->|"Direct HTTPS after user confirms [y/N]"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Mozhenzhen verification engine<br/>Multiple rounds of independent sampling against official baseline samples"]
    D -->|"Poll progress using only status_token"| E["Structured terminal summary and redacted public report<br/>https://mozhenzhen.com/reports/..."]
```

---

## Common command reference

### 1. Start model verification (`mzz verify`)

```bash
# Standard verification: connectivity, API specification, hidden inputs, invisible watermark, system instruction compliance, and model identity verification
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# Full check: adds Prompt Cache billing, real context length, multimodal/tool-call and client compatibility tests
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# Also tests 400K / 1M ultra-long context tiers and outputs JSON (easy to integrate with scripts or CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# Verify multiple models at once (comma-separated); if --model is omitted, lists verifiable models under the endpoint for interactive selection
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# One-click read local configuration (redacted preview and confirmation before sending)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Multi-provider comparison and side-by-side report comparison (`mzz compare`)

```bash
# Directly compare 2–3 existing public reports (supports report ID or full report URL)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# Test the same model on two API relay providers in parallel; automatically outputs a terminal comparison table and a side-by-side web comparison link
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

Public reports need no key. The terminal output below is illustrative.

```text
Report ID      | EXAMPLE-A               | EXAMPLE-B
---------------+-------------------------+--------------------------
Provider       | RelayExampleA (default) | RelayExampleB (discount)
Model          | Claude Sonnet 4.6       | Claude Sonnet 4.6
Verdict        | Identity Matched (98)   | Identity Matched (96)
Protocol       | anthropic_messages      | chat_completions
Hidden Input   | Clean                   | +~3800t
Output Purity  | Clean                   | Clean
System Prompt  | Followed                | Followed
Prompt Cache   | 96% (normal)            | 0% (attention)
Context Window | 200K Passed             | 128K Passed
Thinking/Sig   | Signature OK            | Signature OK
Vision / PDF   | -                       | -

Side-by-side web view: …
```

### 3. Read any public report in the terminal (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>Expand to view all CLI parameters and environment variables (consistent with <code>mzz --help</code>)</summary>

| Parameter / Environment variable | Description |
| :--- | :--- |
| `--url <url>` | API relay provider Base URL (automatically normalizes `/chat/completions`, `/messages`, `/models` suffixes; `/responses` endpoints are kept as-is) |
| `--key <api-key>` | API Key used for the current verification (can also be read via the `--from-*` parameter) |
| `--model <m1,m2>` | Model codenames to verify (comma-separated); if omitted, first queries the list of verifiable models under the endpoint |
| `--full` | Enable full inspection (adds cache billing `usage_cache`, context length `context_truth`, and capability `capability` tests) |
| `--extended-context` | Used with `--full` to additionally test `400K` / `1M` extended-context tiers |
| `--no-compat` | Skip compatibility testing for software integrations such as Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | API protocol mode: `auto` (default) \| `responses` \| `chat_completions` |
| `--group <name>` | Optional API relay provider group name label |
| `--from-env` | Read from current shell environment variables (recognized in Anthropic / OpenAI / Gemini order, automatically ignoring placeholder keys) |
| `--from-claude` | Read endpoint, key, and default model from local `~/.claude/settings.json` |
| `--from-codex` | Read from local `~/.codex/config.toml` and the corresponding `env_key` environment variable (automatically recognizes `wire_api = "responses"`) |
| `--from-gemini` | Read from local `~/.gemini/.env` and the corresponding environment variables |
| `--yes`, `-y` | Skip interactive `[y/N]` confirmation (for scripts or CI) |
| `--json` | Output results as structured JSON to `stdout` |
| `--site <url>` | Override the Mozhenzhen site address (default `https://mozhenzhen.com`; can also be overridden via the `MZZ_SITE_URL` / `MZZ_API_BASE` environment variables) |
| `-h`, `--help` | Print full command help information |

</details>

---

## Security, privacy, and verification methodology

- **Strictly isolated from the keyless read-only MCP**: Mozhenzhen's public MCP ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) remains 100% keyless and purely read-only. This CLI is an independent active verification client; only when you run `mzz verify` or the online `mzz compare` does it connect directly to `https://mozhenzhen.com/api/mzz/verification-jobs` over HTTPS (if `--model` is omitted, it first calls `/api/mzz/verification-models` to fetch the list of verifiable models under that endpoint).
- **Explicit redacted confirmation and non-TTY interception**: When using `--from-claude`, `--from-codex`, `--from-gemini`, or `--from-env`, the CLI reads only the single source you explicitly specify and automatically filters out common placeholder keys; before sending, it displays the target domain and a redacted key preview (`sk-a****5678`) in `stderr`. The interactive terminal requires confirmation `[y/N]`; in non-TTY environments, if `--yes` is not explicitly passed, it aborts directly to prevent accidental key leakage.
- **No disk writes, automatic redaction in public reports**: This tool does not write API Keys to any local file or log; progress polling after task submission carries only the current `status_token` and does not resend the key; generated public verification reports automatically hide API Keys, raw endpoint paths, and raw sampled conversation content. For unfamiliar API relay providers, we still recommend using a low-balance or dedicated test API Key.
- **Rigorous and objective verification methodology**: Verification is based on **multi-round independent sampling** compared against **official reference baselines**; conclusions strictly distinguish between "Identity Matched", "Identity Mismatched", and "Inconclusive". When "Identity Mismatched" is detected, only the public conclusion is presented factually, with no unfounded speculation about the underlying model, and no latency or stability scores for API relay providers are published.

---
## Mozhenzhen Open-Source Ecosystem

> **Snapshot · 2026-12-23** · [Daily data tables](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| Repository / Entry | Positioning | Use Cases |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Brand homepage | Quickly learn about Mozhenzhen's full-site capabilities (covering `10,900+` API relay providers and `1,300+` public model profiles) and the entry point for open-source partner collaboration |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Public price comparison data repository synchronized daily | View data tables for `143` on-sale plans, `124` official free quotas, `103` free relays, and `30` equity-free startup cloud credits |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Official Agent Skill and MCP | Connect `22` key-free, read-only public query tools to Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/en/verify)** | Web-based model verification and report comparison | Start model verification in the browser or open [side-by-side report comparison](https://mozhenzhen.com/en/reports/compare) to share with your team |

---

## Local Testing and Open-Source License

```bash
npm test
```

- See the [contributing guide](../../CONTRIBUTING.md) or submit bugs and improvement suggestions via the [issue template](../../.github/ISSUE_TEMPLATE/bug-report.md).
- This repository is open source under the [MIT License](../../LICENSE).
