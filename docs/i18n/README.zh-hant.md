<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-zh-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-zh-light.png" />
    <img alt="模真真 — AI 模型與中轉服務商命令列驗真工具" src="../../assets/hero-zh-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">買 AI 前，先查模真真 — 零依賴命令列 AI 模型與中轉服務商驗真工具</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <a href="../../README.md">简体中文</a> ·
  <strong>繁體中文</strong> ·
  <a href="README.en.md">English</a> ·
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
  <a href="https://mozhenzhen.com/zh-hant">官網 mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">GitHub 主頁</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">公開比價資料庫</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill 與 MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>命令列驗真 CLI</strong></a>
</p>

---

**[模真真（Mozhenzhen）](https://mozhenzhen.com/zh-hant/verify)** 官方輕量開源命令列驗真工具（指令：`mzz` / `mozhenzhen`）。零第三方依賴，基於 Node.js ≥ 18 原生 `fetch`，在終端機一行指令即可發起 AI 中轉服務商模型驗真、全面體檢與多站報告同螢幕對比。

> **中立立場**：對使用者免費 · 自身不賣 AI 服務 · 排名不收錢 · 來源可核對

> **模真真不收驗真費。實際呼叫會消耗你的 API 額度，中轉服務商可能收費。全面體檢和超長上下文用量更大，雙站比較會分別消耗兩家的額度。**
>
> 未選模型時，先確認傳送金鑰查詢清單，再確認驗真。直接按 Enter 取消，只有明確授權時才用 `--yes` 略過確認。

---

## 為什麼用命令列驗真

| 零外部依賴，原始碼透明 | 本機設定自動識別 | 傳送前顯式脫敏確認 | 全面體檢與同螢幕橫向對比 |
| :--- | :--- | :--- | :--- |
| 不引入任何第三方 npm 套件，僅用 Node.js ≥ 18 內建標準函式庫，全部邏輯清晰分布於 `bin/` 與 `lib/`，使用前可直接通讀稽核。 | 支援按需讀取目前環境變數、Claude Code（`~/.claude/settings.json`）、Codex（`~/.codex/config.toml`）與 Gemini CLI（`~/.gemini/.env`），自動過濾佔位符金鑰。 | 傳送前先在終端機展示目標網域與脫敏預覽（如 `sk-a****5678`），等待 `[y/N]` 確認；非互動環境未傳 `--yes` 直接拒絕傳送。 | 支援多輪獨立取樣比對官方基準樣本、隱藏輸入與隱形浮水印排查、快取計費與上下文長度實測、程式設計工具相容性檢測及雙站並發橫向對比。 |

---

## 一步上手

> **安裝說明**：本工具直接透過 GitHub 儲存庫分發（零外部依賴），可使用以下任一方式直接安裝執行。

### 1. 安裝（任選其一，要求 Node.js ≥ 18）

```bash
# 方式 A：透過 GitHub 直接全域安裝（推薦，自動註冊 mzz 與 mozhenzhen 命令）
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# 方式 B：複製原始碼直接執行或本機連結
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# 如需全域直接使用 mzz 命令
npm link
```

### 2. 發起驗真與終端機輸出範例

```bash
# 讀取本機 Claude Code 設定並發起全面健檢（傳送前會顯示去識別化資訊並等待確認）
mzz verify --from-claude --full
```

以下終端輸出為模擬範例。

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: 獨立採樣 (40%)
  claude-sonnet-4-6: 完成 (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : 身分一致 (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K 通過
Thinking : 簽章正常
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## 資料流與安全邊界

```mermaid
flowchart LR
    A["本機參數或設定讀取<br/>--url/--key 或 --from-claude/--from-codex/--from-gemini/--from-env"] --> B["本機去識別化預覽與確認<br/>顯示 host 與 sk-a****5678，不寫入磁碟、不寫日誌"]
    B -->|"使用者確認 [y/N] 後 HTTPS 直連"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["模真真驗真引擎<br/>多輪獨立採樣比對官方基準樣本"]
    D -->|"僅用 status_token 輪詢進度"| E["終端機結構化摘要與去識別化公開報告<br/>https://mozhenzhen.com/reports/..."]
```

---

## 常用指令速查

### 1. 發起模型驗真（`mzz verify`）

```bash
# 標準驗真：連通性、介面規範、隱藏輸入、隱形浮水印、系統指令遵從與模型身分核驗
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# 全面健檢：追加 Prompt Cache 快取計費、真實上下文長度、多模態/工具呼叫與用戶端相容性實測
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# 加測 400K / 1M 超長上下文件位，並以 JSON 格式輸出（便於接入腳本或 CI）
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# 同時驗多個模型（逗號分隔）；省略 --model 時將先列出端點下的可驗模型供互動選擇
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# 一鍵讀取本機設定（傳送前先去識別化預覽並等待確認）
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. 多家橫向對比與報告同螢幕對比（`mzz compare`）

```bash
# 直接比對 2–3 份已有公開報告（支援報告 ID 或完整報告 URL）
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# 並行對兩家中轉服務商測同一模型，結束後自動輸出終端機對比表與網頁同屏對比連結
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

公開報告可直接讀取，無需金鑰。以下終端輸出為模擬範例。

```text
Report ID      | EXAMPLE-A               | EXAMPLE-B
---------------+-------------------------+--------------------------
Provider       | RelayExampleA (default) | RelayExampleB (discount)
Model          | Claude Sonnet 4.6       | Claude Sonnet 4.6
Verdict        | 身分一致 (98)           | 身分一致 (96)
Protocol       | anthropic_messages      | chat_completions
Hidden Input   | Clean                   | +~3800t
Output Purity  | Clean                   | Clean
System Prompt  | Followed                | Followed
Prompt Cache   | 96% (normal)            | 0% (attention)
Context Window | 200K 通過               | 128K 通過
Thinking/Sig   | 簽章正常                | 簽章正常
Vision / PDF   | -                       | -

Side-by-side web view: …
```

### 3. 在終端機讀取任意公開報告（`mzz report`）

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>展開查看全部命令列參數與環境變數（與 <code>mzz --help</code> 保持一致）</summary>

| 參數 / 環境變數 | 說明 |
| :--- | :--- |
| `--url <url>` | 中轉服務商 Base URL（自動規範化 `/chat/completions`、`/messages`、`/models` 後綴；`/responses` 端點原樣保留） |
| `--key <api-key>` | 用於當次驗真的 API Key（也可透過 `--from-*` 參數讀取） |
| `--model <m1,m2>` | 要驗證的模型代號（逗號分隔）；省略時先查詢端點下的可驗模型列表 |
| `--full` | 開啟全面體檢（追加快取計費 `usage_cache`、上下文長度 `context_truth` 與能力 `capability` 專項測試） |
| `--extended-context` | 配合 `--full` 加測 `400K` / `1M` 超長上下文件位 |
| `--no-compat` | 跳過 Claude Code / Codex / Gemini CLI 等軟體接入相容性實測 |
| `--protocol <mode>` | 介面協定模式：`auto`（預設）\| `responses` \| `chat_completions` |
| `--group <name>` | 可選的中轉服務商分組名標註 |
| `--from-env` | 從目前 Shell 環境變數讀取（按 Anthropic / OpenAI / Gemini 順序識別，自動忽略佔位符金鑰） |
| `--from-claude` | 從本機 `~/.claude/settings.json` 讀取端點、金鑰與預設模型 |
| `--from-codex` | 從本機 `~/.codex/config.toml` 與對應 `env_key` 環境變數讀取（自動識別 `wire_api = "responses"`） |
| `--from-gemini` | 從本機 `~/.gemini/.env` 與對應環境變數讀取 |
| `--yes`, `-y` | 跳過互動式 `[y/N]` 確認（用於指令碼或 CI） |
| `--json` | 以結構化 JSON 輸出結果到 `stdout` |
| `--site <url>` | 覆寫模真真站點位址（預設 `https://mozhenzhen.com`，也可透過 `MZZ_SITE_URL` / `MZZ_API_BASE` 環境變數覆寫） |
| `-h`, `--help` | 列印完整指令說明資訊 |

</details>

---

## 安全、隱私與驗真標準

- **與免金鑰唯讀 MCP 嚴格隔離**：模真真公開 MCP（[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`）保持 100% 免金鑰、純唯讀。本 CLI 是獨立的主動驗真用戶端，僅在你執行 `mzz verify` 或線上 `mzz compare` 時，透過 HTTPS 直連 `https://mozhenzhen.com/api/mzz/verification-jobs`（若省略 `--model`，會先呼叫 `/api/mzz/verification-models` 拉取該端點下的可驗模型列表）。
- **顯式脫敏確認與非 TTY 攔截**：使用 `--from-claude`、`--from-codex`、`--from-gemini` 或 `--from-env` 時，CLI 僅讀取你明確指定的單一來源，自動過濾常見佔位符金鑰；傳送前會在 `stderr` 展示目標網域與脫敏金鑰預覽（`sk-a****5678`），互動終端機需確認 `[y/N]`，非 TTY 環境下若未顯式傳入 `--yes` 會直接中止，防止意外外傳金鑰。
- **不落盤、公開報告自動脫敏**：本工具不會把 API Key 寫入任何本機檔案或日誌；提交任務後的進度輪詢僅攜帶當次 `status_token`，不再重複傳送金鑰；生成的公開驗真報告會自動隱藏 API Key、原始端點路徑以及原始取樣對話內容。針對不熟悉的中轉服務商，仍建議使用低餘額或專用測試 API Key。
- **嚴謹客觀的驗真標準**：驗真基於**多輪獨立取樣**與**官方基準樣本**比對；結論嚴格區分「身分一致」「身分不符」與「無法判斷」，驗出「身分不符」時僅如實呈現公開結論，不對底層型號作無依據猜測，亦不公布中轉服務商時延或穩定性評分。

---
## 模真真開源生態

> **資料快照 · 2026-12-23** · [每日更新的資料表](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| 儲存庫 / 入口 | 定位 | 適用場景 |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | 品牌主頁 | 快速了解模真真全站能力（涵蓋 `10,900+` 中轉服務商與 `1,300+` 公開模型檔案）與開源夥伴合作入口 |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | 每日同步公開比價資料庫 | 查閱 `143` 款在售方案、`124` 項官方免費額度、`103` 個公益站與 `30` 項無股權創業雲額度資料表 |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | 官方 Agent Skill 與 MCP | 為 Claude Code / Cursor / Codex / OpenClaw 接入 `22` 項免金鑰唯讀公開查詢工具 |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/zh-hant/verify)** | 網頁版模型驗真與報告對比 | 在瀏覽器發起模型驗真或開啟 [報告同屏對比](https://mozhenzhen.com/zh-hant/reports/compare) 分享給團隊 |

---

## 本地測試與開源授權

```bash
npm test
```

- 歡迎閱讀 [貢獻指南](../../CONTRIBUTING.md) 或透過 [問題回饋範本](../../.github/ISSUE_TEMPLATE/bug-report.md) 提交 Bug 與改進建議。
- 本儲存庫基於 [MIT License](../../LICENSE) 開源。
