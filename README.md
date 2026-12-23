<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-zh-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/hero-zh-light.png" />
    <img alt="模真真 — AI 模型与中转服务商命令行验真工具" src="assets/hero-zh-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">买 AI 前，先查模真真 — 零依赖命令行 AI 模型与中转服务商验真工具</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <strong>简体中文</strong> ·
  <a href="docs/i18n/README.zh-hant.md">繁體中文</a> ·
  <a href="docs/i18n/README.en.md">English</a> ·
  <a href="docs/i18n/README.ja.md">日本語</a> ·
  <a href="docs/i18n/README.ko.md">한국어</a> ·
  <a href="docs/i18n/README.es.md">Español</a> ·
  <a href="docs/i18n/README.fr.md">Français</a> ·
  <a href="docs/i18n/README.de.md">Deutsch</a> ·
  <a href="docs/i18n/README.pt.md">Português</a> ·
  <a href="docs/i18n/README.ru.md">Русский</a> ·
  <a href="docs/i18n/README.vi.md">Tiếng Việt</a> ·
  <a href="docs/i18n/README.th.md">ไทย</a> ·
  <a href="docs/i18n/README.id.md">Bahasa Indonesia</a>
</p>
<!-- mzz:lang-switcher:end -->

<p align="center">
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/mozhenzhen/mozhenzhen-cli/ci.yml?branch=main&style=flat-square&label=CI&labelColor=1f2129&color=0f7a49" /></a>
  <a href="package.json"><img alt="Node >=18" src="https://img.shields.io/badge/Node-%3E%3D18-ffcc32?style=flat-square&labelColor=1f2129&color=ffcc32" /></a>
  <a href="package.json"><img alt="Zero Dependencies" src="https://img.shields.io/badge/Dependencies-0-0f7a49?style=flat-square&labelColor=1f2129&color=0f7a49" /></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-4b4f57?style=flat-square&labelColor=1f2129&color=4b4f57" /></a>
  <a href="docs/i18n/README.en.md"><img alt="13 Languages" src="https://img.shields.io/badge/Languages-13-4b4f57?style=flat-square&labelColor=1f2129&color=4b4f57" /></a>
</p>

<p align="center">
  <a href="https://mozhenzhen.com">官网 mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">GitHub 主页</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">公开比价数据仓</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill 与 MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>命令行验真 CLI</strong></a>
</p>

---

**[模真真（Mozhenzhen）](https://mozhenzhen.com/verify)** 官方轻量开源命令行验真工具（命令：`mzz` / `mozhenzhen`）。零第三方依赖，基于 Node.js ≥ 18 原生 `fetch`，在终端一行命令即可发起 AI 中转服务商模型验真、全面体检与多站报告同屏对比。

> **中立立场**：对用户免费 · 自身不卖 AI 服务 · 排名不收钱 · 来源可核对

> **模真真不收验真费。实际调用会消耗你的接口额度，中转服务商可能扣费。全面体检和超长上下文用量更大，双站对比会分别消耗两家的额度。**
>
> 未选模型时，先确认发送密钥查询列表，再确认验真。直接回车取消，只有明确授权时才用 `--yes` 跳过确认。

---

## 为什么用命令行验真

| 零外部依赖，源码透明 | 本机配置自动识别 | 发送前显式脱敏确认 | 全面体检与同屏横比 |
| :--- | :--- | :--- | :--- |
| 不引入任何第三方 npm 包，仅用 Node.js ≥ 18 内置标准库，全部逻辑清晰分布于 `bin/` 与 `lib/`，使用前可直接通读审计。 | 支持按需读取当前环境变量、Claude Code（`~/.claude/settings.json`）、Codex（`~/.codex/config.toml`）与 Gemini CLI（`~/.gemini/.env`），自动过滤占位符密钥。 | 发送前先在终端展示目标域名与脱敏预览（如 `sk-a****5678`），等待 `[y/N]` 确认；非交互环境未传 `--yes` 直接拒绝发送。 | 支持多轮独立采样比对官方基准样本、隐藏输入与隐形水印排查、缓存计费与上下文长度实测、编程工具兼容检测及双站并发横比。 |

---

## 一步上手

> **安装说明**：本工具直接通过 GitHub 仓库分发（零外部依赖），可使用以下任一方式直接安装运行。

### 1. 安装（任选其一，要求 Node.js ≥ 18）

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

### 2. 发起验真与终端输出示例

```bash
# 读取本机 Claude Code 配置并发起全面体检（发送前会展示脱敏信息并等待确认）
mzz verify --from-claude --full
```

下方终端输出为模拟示例。

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: 独立采样 (40%)
  claude-sonnet-4-6: 完成 (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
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
Report   : …
```

---

## 数据流与安全边界

```mermaid
flowchart LR
    A["本地参数或配置读取<br/>--url/--key 或 --from-claude/--from-codex/--from-gemini/--from-env"] --> B["本地脱敏预览与确认<br/>展示 host 与 sk-a****5678，不落盘、不写日志"]
    B -->|"用户确认 [y/N] 后 HTTPS 直连"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["模真真验真引擎<br/>多轮独立采样比对官方基准样本"]
    D -->|"仅用 status_token 轮询进度"| E["终端结构化摘要与脱敏公开报告<br/>https://mozhenzhen.com/reports/..."]
```

---

## 常用命令速查

### 1. 发起模型验真（`mzz verify`）

```bash
# 标准验真：连通性、接口规范、隐藏输入、隐形水印、系统指令遵从与模型身份核验
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# 全面体检：追加 Prompt Cache 缓存计费、真实上下文长度、多模态/工具调用与客户端兼容性实测
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# 加测 400K / 1M 超长上下文档位，并以 JSON 格式输出（便于接入脚本或 CI）
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# 同时验多个模型（逗号分隔）；省略 --model 时将先列出端点下的可验模型供交互选择
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# 一键读取本机配置（发送前先脱敏预览并等待确认）
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. 多家横比与报告同屏对比（`mzz compare`）

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

公开报告可直接读取，无需密钥。下方终端输出为模拟示例。

```text
Report ID        | EXAMPLE-A                 | EXAMPLE-B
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

Side-by-side web view: …
```

### 3. 在终端读取任意公开报告（`mzz report`）

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>展开查看全部命令行参数与环境变量（与 <code>mzz --help</code> 保持一致）</summary>

| 参数 / 环境变量 | 说明 |
| :--- | :--- |
| `--url <url>` | 中转服务商 Base URL（自动规范化 `/chat/completions`、`/messages`、`/models` 后缀；`/responses` 端点原样保留） |
| `--key <api-key>` | 用于当次验真的 API Key（也可通过 `--from-*` 参数读取） |
| `--model <m1,m2>` | 要验证的模型代号（逗号分隔）；省略时先查询端点下的可验模型列表 |
| `--full` | 开启全面体检（追加缓存计费 `usage_cache`、上下文长度 `context_truth` 与能力 `capability` 专项测试） |
| `--extended-context` | 配合 `--full` 加测 `400K` / `1M` 超长上下文档位 |
| `--no-compat` | 跳过 Claude Code / Codex / Gemini CLI 等软件接入兼容性实测 |
| `--protocol <mode>` | 接口协议模式：`auto`（默认）\| `responses` \| `chat_completions` |
| `--group <name>` | 可选的中转服务商分组名标注 |
| `--from-env` | 从当前 Shell 环境变量读取（按 Anthropic / OpenAI / Gemini 顺序识别，自动忽略占位符密钥） |
| `--from-claude` | 从本机 `~/.claude/settings.json` 读取端点、密钥与默认模型 |
| `--from-codex` | 从本机 `~/.codex/config.toml` 与对应 `env_key` 环境变量读取（自动识别 `wire_api = "responses"`） |
| `--from-gemini` | 从本机 `~/.gemini/.env` 与对应环境变量读取 |
| `--yes`, `-y` | 跳过交互式 `[y/N]` 确认（用于脚本或 CI） |
| `--json` | 以结构化 JSON 输出结果到 `stdout` |
| `--site <url>` | 覆盖模真真站点地址（默认 `https://mozhenzhen.com`，也可通过 `MZZ_SITE_URL` / `MZZ_API_BASE` 环境变量覆盖） |
| `-h`, `--help` | 打印完整命令帮助信息 |

</details>

---

## 安全、隐私与验真口径

- **与免密钥只读 MCP 严格隔离**：模真真公开 MCP（[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`）保持 100% 免密钥、纯只读。本 CLI 是独立的主动验真客户端，仅在你运行 `mzz verify` 或在线 `mzz compare` 时，通过 HTTPS 直连 `https://mozhenzhen.com/api/mzz/verification-jobs`（若省略 `--model`，会先调用 `/api/mzz/verification-models` 拉取该端点下的可验模型列表）。
- **显式脱敏确认与非 TTY 拦截**：使用 `--from-claude`、`--from-codex`、`--from-gemini` 或 `--from-env` 时，CLI 仅读取你明确指定的单一来源，自动过滤常见占位符密钥；发送前会在 `stderr` 展示目标域名与脱敏密钥预览（`sk-a****5678`），交互终端需确认 `[y/N]`，非 TTY 环境下若未显式传入 `--yes` 会直接中止，防止意外外传密钥。
- **不落盘、公开报告自动脱敏**：本工具不会把 API Key 写入任何本地文件或日志；提交任务后的进度轮询仅携带当次 `status_token`，不再重复发送密钥；生成的公开验真报告会自动隐藏 API Key、原始端点路径以及原始采样对话内容。针对不熟悉的中转服务商，仍建议使用低余额或专用测试 API Key。
- **严谨客观的验真口径**：验真基于**多轮独立采样**与**官方基准样本**比对；结论严格区分「身份一致」「身份不符」与「无法判断」，验出「身份不符」时仅如实呈现公开结论，不对底层型号作无依据猜测，亦不公布中转服务商时延或稳定性评分。

---

## 模真真开源生态

> **数据快照 · 2026-12-23** · [每日更新的数据表](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| 仓库 / 入口 | 定位 | 适用场景 |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | 品牌主页 | 快速了解模真真全站能力（覆盖 `10,900+` 中转服务商与 `1,300+` 公开模型档案）与开源伙伴合作入口 |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | 每日同步公开比价数据仓 | 查阅 `143` 款在售套餐、`124` 项官方免费额度、`103` 个公益站与 `30` 项无股权创业云额度数据表 |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | 官方 Agent Skill 与 MCP | 为 Claude Code / Cursor / Codex / OpenClaw 接入 `22` 项免密钥只读公开查询工具 |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/verify)** | 网页版模型验真与报告对比 | 在浏览器发起模型验真或打开 [报告同屏对比](https://mozhenzhen.com/reports/compare) 分享给团队 |

---

## 本地测试与开源许可

```bash
npm test
```

- 欢迎阅读 [贡献指南](CONTRIBUTING.md) 或通过 [问题反馈模板](.github/ISSUE_TEMPLATE/bug-report.md) 提交 Bug 与改进建议。
- 本仓库基于 [MIT License](LICENSE) 开源。
