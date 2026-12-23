<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="模真真 — AIモデルとAPIプロバイダー向けコマンドライン検証ツール" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">AIを購入する前に、まずは模真真でチェック — 依存ゼロのコマンドライン AIモデル・APIプロバイダー検証ツール</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <a href="../../README.md">简体中文</a> ·
  <a href="README.zh-hant.md">繁體中文</a> ·
  <a href="README.en.md">English</a> ·
  <strong>日本語</strong> ·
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
  <a href="https://mozhenzhen.com/ja">公式サイト mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">GitHub プロフィール</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">公開価格比較データリポジトリ</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill と MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>コマンドライン検証 CLI</strong></a>
</p>

---

**[模真真（Mozhenzhen）](https://mozhenzhen.com/ja/verify)** 公式の軽量オープンソース・コマンドライン検証ツールです（コマンド：`mzz` / `mozhenzhen`）。サードパーティ依存は一切なく、Node.js ≥ 18 のネイティブ `fetch` を利用しているため、ターミナルから1行のコマンドで AI APIプロバイダーのモデル検証、総合ヘルスチェック、複数サイトのレポートの同一画面比較を開始できます。

> **中立的な立場**：ユーザーは無料 · 自ら AI サービスを販売しない · ランキングは有料化しない · 出典は検証可能

---

## コマンドライン検証を使う理由

| 外部依存ゼロ、ソースコードは透明 | ローカル設定を自動認識 | 送信前に明示的なマスキング確認 | 総合ヘルスチェックと同一画面での横並び比較 |
| :--- | :--- | :--- | :--- |
| サードパーティの npm パッケージを一切導入せず、Node.js ≥ 18 の組み込み標準ライブラリのみを使用。すべてのロジックは `bin/` と `lib/` に明瞭に配置されており、使用前にそのまま通読・監査できます。 | 必要に応じて現在の環境変数、Claude Code（`~/.claude/settings.json`）、Codex（`~/.codex/config.toml`）、Gemini CLI（`~/.gemini/.env`）を読み取り、プレースホルダーキーは自動的に除外します。 | 送信前にターミナルで対象ドメインとマスキング済みプレビュー（例：`sk-a****5678`）を表示し、`[Y/n]` の確認を待ちます。非対話環境では `--yes` が渡されていない場合、送信を拒否します。 | 複数ラウンドの独立サンプリングによる公式基準サンプルとの比較、隠し入力および不可視ウォーターマークの検査、キャッシュ課金とコンテキスト長の実測、コーディングツール互換性テスト、2サイトの同時並行比較に対応します。 |

---

## すぐに始める

> **インストールについて**：本ツールは GitHub リポジトリ経由で直接配布されます（外部依存ゼロ）。以下のいずれかの方法でそのままインストール・実行できます。

### 1. インストール（いずれかを選択、Node.js ≥ 18 が必要）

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

### 2. 検証の開始とターミナル出力例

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

## データフローとセキュリティ境界

```mermaid
flowchart LR
    A["ローカルパラメータまたは設定の読み込み<br/>--url/--key または --from-claude/--from-codex/--from-gemini/--from-env"] --> B["ローカルでのマスクプレビューと確認<br/>host と sk-a****5678 を表示し、ディスクに保存せず、ログにも記録しません"]
    B -->|"ユーザーが [Y/n] で確認後、HTTPS で直接接続"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>今回の検証リクエストにのみキーを含めて送信"]
    C --> D["模真真検証エンジン<br/>複数ラウンドの独立サンプリングで公式基準サンプルと比較"]
    D -->|"status_token のみで進捗をポーリング"| E["ターミナルの構造化サマリーとマスク済み公開レポート<br/>https://mozhenzhen.com/reports/..."]
```

---

## よく使うコマンド早見表

### 1. モデル検証の開始（`mzz verify`）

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

### 2. 複数社の横並び比較とレポートの同一画面比較（`mzz compare`）

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

ターミナル比較表の出力例：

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

### 3. ターミナルで任意の公開レポートを読む（`mzz report`）

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>すべてのコマンドライン引数と環境変数を展開表示（<code>mzz --help</code> と同一）</summary>

| 引数 / 環境変数 | 説明 |
| :--- | :--- |
| `--url <url>` | APIプロバイダーの Base URL（`/chat/completions`、`/messages`、`/models` のサフィックスを自動正規化。`/responses` エンドポイントはそのまま保持） |
| `--key <api-key>` | 今回の検証に使用する API Key（`--from-*` 引数からも読み取り可能） |
| `--model <m1,m2>` | 検証するモデルID（カンマ区切り）。省略時はまずエンドポイント配下の検証可能なモデル一覧を取得します |
| `--full` | 総合ヘルスチェックを有効化（キャッシュ課金 `usage_cache`、コンテキスト長 `context_truth`、能力 `capability` の専用テストを追加） |
| `--extended-context` | `--full` と併用し、`400K` / `1M` の超長コンテキスト段階を追加テスト |
| `--no-compat` | Claude Code / Codex / Gemini CLI などのソフト接続互換性の実測をスキップ |
| `--protocol <mode>` | インターフェースプロトコルモード：`auto`（デフォルト）\| `responses` \| `chat_completions` |
| `--group <name>` | 任意指定できる APIプロバイダーのグループ名注記 |
| `--from-env` | 現在のシェル環境変数から読み取り（Anthropic / OpenAI / Gemini の順に認識し、プレースホルダーキーは自動的に無視） |
| `--from-claude` | ローカルの `~/.claude/settings.json` からエンドポイント、キー、デフォルトモデルを読み取り |
| `--from-codex` | ローカルの `~/.codex/config.toml` と対応する `env_key` 環境変数から読み取り（`wire_api = "responses"` を自動認識） |
| `--from-gemini` | ローカルの `~/.gemini/.env` と対応する環境変数から読み取り |
| `--yes`, `-y` | 対話式の `[Y/n]` 確認をスキップ（スクリプトや CI 向け） |
| `--json` | 結果を構造化 JSON として `stdout` に出力 |
| `--site <url>` | 模真真サイトのアドレスを上書き（デフォルト `https://mozhenzhen.com`。`MZZ_SITE_URL` / `MZZ_API_BASE` 環境変数でも上書き可能） |
| `-h`, `--help` | 完全なコマンドヘルプを表示 |

</details>

---

## セキュリティ、プライバシー、検証の基準

- **キー不要の読み取り専用 MCP とは厳格に分離**：模真真の公開 MCP（[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`）は 100% キー不要・純粋な読み取り専用のままです。本 CLI は独立した能動的検証クライアントであり、`mzz verify` を実行するか、オンラインで `mzz compare` を利用する際にのみ、HTTPS 経由で `https://mozhenzhen.com/api/mzz/verification-jobs` に直接接続します（`--model` を省略した場合は、まず `/api/mzz/verification-models` を呼び出して当該エンドポイント配下の検証可能なモデル一覧を取得します）。
- **明示的なマスキング確認と非 TTY のブロック**：`--from-claude`、`--from-codex`、`--from-gemini`、`--from-env` を使用する場合、CLI は明示的に指定された単一のソースのみを読み取り、よくあるプレースホルダーキーを自動的に除外します。送信前には `stderr` で対象ドメインとマスキング済みキーのプレビュー（`sk-a****5678`）を表示し、対話式ターミナルでは `[Y/n]` の確認が必要です。非 TTY 環境で `--yes` が明示的に渡されていない場合は直ちに中止し、キーの意図しない外部送信を防ぎます。
- **ディスクに残さず、公開レポートは自動マスキング**：本ツールは API Key をローカルのファイルやログに書き込みません。タスク送信後の進捗ポーリングは当該の `status_token` のみを伴い、キーを再送信することはありません。生成される公開検証レポートでは、API Key、元のエンドポイントパス、元のサンプリング対話内容が自動的に非表示になります。馴染みのない APIプロバイダーに対しては、残高の少ないキーや専用のテスト用 API Key の使用を引き続き推奨します。
- **厳密かつ客観的な検証基準**：検証は**複数ラウンドの独立サンプリング**と**公式基準サンプル**との比較に基づきます。結論は「同一性が一致」「同一性が不一致」「判断不能」を厳格に区別し、「同一性が不一致」と判定された場合は公開されている結論をありのまま提示するだけで、基盤となるモデルについて根拠のない推測は行わず、APIプロバイダーのレイテンシや安定性のスコアも公開しません。

---
## 模真真 オープンソースエコシステム

| リポジトリ / エントリー | 位置づけ | 活用シーン |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | ブランドホームページ | 模真真のサイト全体の機能（`10,900+` のAPIプロバイダーおよび `1,300+` の公開モデルアーカイブをカバー）とオープンソースパートナー連携窓口の概要 |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | 毎日同期の公開価格比較データリポジトリ | 販売中の `141` プラン、`124` 件の公式無料枠、`102` の無料リレー、および `30` 件のエクイティなしスタートアップ向けクラウドクレジットデータ表の参照 |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | 公式 Agent Skill および MCP | Claude Code / Cursor / Codex / OpenClaw 向けに、APIキー不要・読み取り専用の `22` 種類の公開照会ツールを接続 |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/ja/verify)** | Web版モデル検証・レポート比較 | ブラウザ上でモデル検証を実行、または [レポートの並列比較](https://mozhenzhen.com/ja/reports/compare) を開いてチームへ共有 |

---

## ローカルテストとオープンソースライセンス

```bash
npm test
```

- バグ報告や改善提案は、[コントリビューションガイド](../../CONTRIBUTING.md) をご確認いただくか、[Issueテンプレート](../../.github/ISSUE_TEMPLATE/bug-report.md) よりお送りください。
- 本リポジトリは [MIT License](../../LICENSE) のもとで公開されています。
