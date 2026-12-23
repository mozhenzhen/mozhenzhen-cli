<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — CLI verification tool for AI models and API relay providers" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Before you buy AI, check Mozhenzhen — zero-dependency command-line AI model and API relay provider verification tool</h3>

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
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Public price comparison data repository</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill and MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>Command-line verification CLI</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/en/verify)** official lightweight open-source command-line verification tool (commands: `mzz` / `mozhenzhen`). With zero third-party dependencies and built on Node.js ≥ 18 native `fetch`, it lets you initiate AI API relay provider model verification, comprehensive health checks, and side-by-side comparison of reports from multiple providers with a single command in the terminal.

> **Neutral stance**: Free for users · Does not sell AI services itself · Rankings are not paid · Sources are verifiable

---

## Why use command-line verification

| Zero external dependencies, transparent source | Automatic local configuration detection | Explicit redaction confirmation before sending | Comprehensive health checks and side-by-side comparison |
| :--- | :--- | :--- | :--- |
| Does not introduce any third-party npm packages and uses only the Node.js ≥ 18 built-in standard library. All logic is clearly distributed across `bin/` and `lib/`, so you can read and audit it before use. | Supports reading current environment variables, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`), and Gemini CLI (`~/.gemini/.env`) as needed, and automatically filters out placeholder keys. | Before sending, displays the target domain and a redacted preview in the terminal (e.g., `sk-a****5678`), then waits for `[Y/n]` confirmation; in non-interactive environments, it refuses to send if `--yes` is not passed. | Supports multi-round independent sampling against official reference baselines, hidden-input and invisible watermark checks, cache billing and context length measurements, coding tool compatibility checks, and concurrent side-by-side comparison of two providers. |

---

## Get started in one step

> **Installation note**: This tool is distributed directly via the GitHub repository (with zero external dependencies). You can install and run it directly using any of the following methods.

### 1. Install (choose one; requires Node.js ≥ 18)

```bash
# 方式 A：通过 GitHub 直接全局安装（推荐，自动注册 mzz 与 mozhenzhen 命令）
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# 方式 B：克隆源码直接运行或本地链接
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# 如需全局直接使用 mzz 命令
npm link
```

### 2. Start verification and terminal output example

```bash
# 读取本机 Claude Code 配置并发起全面体检（发送前会展示脱敏信息并等待确认）
mzz verify --from-claude --full
```

```text
Ready to submit verification to Mozhenzhen (https://mozhenzhen.com):
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (never stored or logged)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Proceed? [Y/n] y
  claude-sonnet-4-6: 独立采样 (40%)
  claude-sonnet-4-6: 完成 (100%)

=== Mozhenzhen Verification Report: MZZR20261223A01 ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : 身份一致 (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K 通过
Thinking : 签名正常
Clients  : Claude Code: OK | Cursor: OK
Report   : https://mozhenzhen.com/reports/MZZR20261223A01
```

---

## Data flow and security boundaries

```mermaid
flowchart LR
    A["Read local parameters or configuration<br/>--url/--key or --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Local redacted preview and confirmation<br/>Show host and sk-a****5678, no disk writes, no logging"]
    B -->|"After user confirms [Y/n], direct HTTPS connection"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>Only the current verification submission carries the key"]
    C --> D["Mozhenzhen verification engine<br/>Multi-round independent sampling compared against official baseline samples"]
    D -->|"Poll progress using only status_token"| E["Terminal structured summary and redacted public report<br/>https://mozhenzhen.com/reports/..."]
```

---

## Common commands quick reference

### 1. Start model verification (`mzz verify`)

```bash
# 标准验真：连通性、接口规范、隐藏输入、隐形水印、系统指令遵从与模型身份核验
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# 全面体检：追加 Prompt Cache 缓存计费、真实上下文长度、多模态/工具调用与客户端兼容性实测
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# 加测 400K / 1M 超长上下文档位，并以 JSON 格式输出（便于接入脚本或 CI）
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --yes --json

# 同时验多个模型（逗号分隔）；省略 --model 时将先列出端点下的可验模型供交互选择
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# 一键读取本机配置（发送前先脱敏预览并等待确认）
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Compare multiple providers and reports side by side (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

Example terminal comparison table output:

```text
Report ID        | MZZR20261223A01           | MZZR20261223B02
-----------------+---------------------------+---------------------------
Provider         | RelayExampleA (default)   | RelayExampleB (discount)
Model            | Claude Sonnet 4.6         | Claude Sonnet 4.6
Verdict          | 身份一致 (98)             | 身份一致 (96)
Protocol         | anthropic_messages        | chat_completions
Hidden Input     | Clean                     | +~3800t
Output Purity    | Clean                     | Clean
System Prompt    | Followed                  | Followed
Prompt Cache     | 96% (normal)              | 0% (attention)
Context Window   | 200K 通过                 | 128K 通过
Thinking/Sig     | 签名正常                  | 签名正常
Vision / PDF     | -                         | -

Side-by-side web view: https://mozhenzhen.com/reports/compare?ids=MZZR20261223A01,MZZR20261223B02
```

### 3. Read any public report in the terminal (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>Expand to view all command-line parameters and environment variables (consistent with <code>mzz --help</code>)</summary>

| Parameter / Environment variable | Description |
| :--- | :--- |
| `--url <url>` | API relay provider Base URL (automatically normalizes `/chat/completions`, `/messages`, and `/models` suffixes; the `/responses` endpoint is preserved as-is) |
| `--key <api-key>` | API Key used for this verification (can also be read via the `--from-*` parameter) |
| `--model <m1,m2>` | Model ID(s) to verify (comma-separated); if omitted, first queries the list of verifiable models under the endpoint |
| `--full` | Enable comprehensive health checks (adds targeted tests for cache billing `usage_cache`, context length `context_truth`, and capabilities `capability`) |
| `--extended-context` | Used with `--full` to additionally test `400K` / `1M` ultra-long context tiers |
| `--no-compat` | Skip live compatibility tests for software integrations such as Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | API protocol mode: `auto` (default) \| `responses` \| `chat_completions` |
| `--group <name>` | Optional API relay provider group name label |
| `--from-env` | Read from current Shell environment variables (detected in Anthropic / OpenAI / Gemini order; placeholder keys are automatically ignored) |
| `--from-claude` | Read endpoint, key, and default model from the local `~/.claude/settings.json` |
| `--from-codex` | Read from the local `~/.codex/config.toml` and corresponding `env_key` environment variables (automatically detects `wire_api = "responses"`) |
| `--from-gemini` | Read from the local `~/.gemini/.env` and corresponding environment variables |
| `--yes`, `-y` | Skip interactive `[Y/n]` confirmation (for scripts or CI) |
| `--json` | Output results as structured JSON to `stdout` |
| `--site <url>` | Override the Mozhenzhen site address (default `https://mozhenzhen.com`; can also be overridden via `MZZ_SITE_URL` / `MZZ_API_BASE` environment variables) |
| `-h`, `--help` | Print full command help information |

</details>

---

## Security, privacy, and verification criteria

- **Strictly isolated from the key-free read-only MCP**: The public Mozhenzhen MCP ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) remains 100% key-free and purely read-only. This CLI is an independent active verification client. It connects directly to `https://mozhenzhen.com/api/mzz/verification-jobs` over HTTPS only when you run `mzz verify` or use online `mzz compare` (if `--model` is omitted, it first calls `/api/mzz/verification-models` to fetch the list of verifiable models under that endpoint).
- **Explicit redaction confirmation and non-TTY blocking**: When using `--from-claude`, `--from-codex`, `--from-gemini`, or `--from-env`, the CLI reads only the single source you explicitly specify and automatically filters common placeholder keys. Before sending, it displays the target domain and a redacted key preview in `stderr` (e.g., `sk-a****5678`). Interactive terminals require `[Y/n]` confirmation; in non-TTY environments, if `--yes` is not explicitly passed, it aborts immediately to prevent accidental key leakage.
- **No disk writes and automatic redaction in public reports**: This tool does not write API Keys to any local file or log. Progress polling after task submission carries only the current `status_token` and does not resend the key. Generated public verification reports automatically hide API Keys, original endpoint paths, and original sampling conversation content. For unfamiliar API relay providers, using a low-balance or dedicated test API Key is still recommended.
- **Rigorous and objective verification criteria**: Verification is based on **multi-round independent sampling** and comparison with **official reference baselines**. Conclusions strictly distinguish among "Identity Matched", "Identity Mismatched", and "Inconclusive". When "Identity Mismatched" is detected, only the public conclusion is presented as-is; no unfounded guesses are made about the underlying model, and no latency or stability ratings for API relay providers are published.

---
## Mozhenzhen Open-Source Ecosystem

| Repository / Entry | Purpose | Use Cases |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Brand homepage | Quickly explore the full capabilities of Mozhenzhen (covering `10,900+` API relay providers and `1,300+` public model profiles) and the entry point for open-source partner collaboration |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Publicly synced daily pricing data repository | Look up data tables for `141` plans on sale, `124` official free quotas, `102` free relays, and `30` no-equity AI startup cloud credits |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Official Agent Skill and MCP | Connect `22` key-free read-only public query tools to Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/en/verify)** | Web-based model verification and report comparison | Start model verification in the browser or open [side-by-side report comparison](https://mozhenzhen.com/en/reports/compare) to share with your team |

---

## Local Testing and Open-Source License

```bash
npm test
```

- You are welcome to read the [contributing guide](../../CONTRIBUTING.md) or submit bugs and suggestions via the [issue template](../../.github/ISSUE_TEMPLATE/bug-report.md).
- This repository is open source under the [MIT License](../../LICENSE).
