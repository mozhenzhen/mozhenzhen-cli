# 模真真模型验真 CLI（`mozhenzhen-cli`）

**简体中文** | [English](./README.md)

**[模真真（MoZhenZhen）](https://mozhenzhen.com/verify)** 官方轻量开源命令行验真工具，零第三方依赖，在终端一行命令即可发起 AI 中转站模型验真与报告同屏对比。

- **零外部依赖**：基于 Node.js ≥ 18 原生 `fetch`，源码透明可审计
- **显式脱敏确认**：支持从当前环境变量、Claude Code（`~/.claude/settings.json`）、Codex（`~/.codex/config.toml`）、Gemini CLI（`~/.gemini/.env`）自动读取配置，发送前先脱敏确认（如 `sk-a****5678`），绝不静默上传
- **与只读无密钥 MCP 严格隔离**：模真真公开 MCP（`mozhenzhen/mozhenzhen-skill` / `https://mozhenzhen.com/api/mzz/mcp`）保持 100% 无需密钥、纯只读；本 CLI 仅在用户主动执行验真时直接请求 `https://mozhenzhen.com/api/mzz/verification-jobs`
- **不落盘不留存密钥**：API Key 仅用于当次验真请求，绝不写入本地磁盘、日志或公开报告

---

## 快速开始

```bash
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# 或全局链接为 mzz 命令
npm link
mzz --help
```

---

## 常用命令

### 1. 发起模型验真

```bash
# 标准验真（身份真假、隐藏输入、隐形水印、系统指令遵从与接口规范）
mzz verify --url https://api.example.com/v1 --key sk-你的测试Key --model claude-sonnet-5-5

# 全面体检（追加缓存计费、上下文长度、流式/工具/结构化输出与软件接入实测）
mzz verify --url https://api.example.com/v1 --key sk-你的测试Key --model claude-sonnet-5-5 --full

# 一键读取本机配置（发送前会展示脱敏信息并等待确认）
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. 多家对比 / 报告同屏对比

```bash
# 直接对比 2–3 份已有公开报告（输出终端对比表 + 网页同屏对比链接）
mzz compare MZZR20261223AAA MZZR20261223BBB

# 同时对两家中转站测同一模型，结束后自动输出对比表与同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-5-5 --full --yes
```

### 3. 查看单份公开报告摘要

```bash
mzz report MZZR20261223AAA
mzz report https://mozhenzhen.com/reports/MZZR20261223AAA --json
```

---

## 相关链接

- 网页版模型验真：<https://mozhenzhen.com/verify>
- 验真报告同屏对比：<https://mozhenzhen.com/reports/compare>
- 零密钥只读 MCP 与 Agent Skill：<https://github.com/mozhenzhen/mozhenzhen-skill>
