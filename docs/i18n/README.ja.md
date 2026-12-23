<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="模真真 — AIモデルとAPIプロバイダー向けコマンドライン検証ツール" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">AIを購入する前に、まずは模真真でチェック — 依存関係ゼロのコマンドラインAIモデル・APIプロバイダー検証ツール</h3>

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
  <a href="https://github.com/mozhenzhen">GitHub ホーム</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">公開価格比較データリポジトリ</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill と MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>コマンドライン検証 CLI</strong></a>
</p>

---

**[模真真（Mozhenzhen）](https://mozhenzhen.com/ja/verify)** 公式の軽量オープンソース・コマンドライン検証ツール（コマンド：`mzz` / `mozhenzhen`）。サードパーティ依存関係ゼロ、Node.js ≥ 18 ネイティブの `fetch` をベースに、ターミナルから1行のコマンドで AI APIプロバイダーのモデル検証、総合ヘルスチェック、複数サイトのレポート同画面比較を開始できます。

> **中立的立場**：ユーザーに無料 · 自身は AI サービスを販売しない · ランキングは有料化しない · ソースは検証可能

> **模真真の検証手数料は無料です。実際の API 呼び出しは利用枠を消費し、提供元から課金される場合があります。総合チェックや長いコンテキストのテストは消費量が多く、2 社の比較では両方の利用枠を使います。**
>
> モデルが未指定の場合、一覧取得のためにキーを送信する前と検証開始前にそれぞれ確認します。Enter で中止します。事前に許可する場合のみ `--yes` を使ってください。

---

## コマンドライン検証を使う理由

| 外部依存ゼロ、ソースコード透明 | ローカル設定の自動認識 | 送信前の明示的なマスキング確認 | 総合ヘルスチェックと同画面横並び比較 |
| :--- | :--- | :--- | :--- |
| サードパーティの npm パッケージを一切導入せず、Node.js ≥ 18 の組み込み標準ライブラリのみを使用。すべてのロジックは `bin/` と `lib/` に明確に配置されており、使用前に通読・監査できます。 | 必要に応じて現在の環境変数、Claude Code（`~/.claude/settings.json`）、Codex（`~/.codex/config.toml`）、Gemini CLI（`~/.gemini/.env`）を読み取り、プレースホルダーキーを自動的に除外します。 | 送信前にターミナルで対象ドメインとマスキングプレビュー（例：`sk-a****5678`）を表示し、`[y/N]` の確認を待ちます。非対話環境で `--yes` が渡されていない場合は送信を拒否します。 | 複数ラウンドの独立サンプリングによる公式ベースラインサンプルとの比較、隠し入力と不可視ウォーターマークの調査、キャッシュ課金とコンテキスト長の実測、コーディングツール互換性テスト、2サイト同時横並び比較をサポートします。 |

---

## クイックスタート

> **インストールについて**：本ツールは GitHub リポジトリ経由で直接配布されます（外部依存ゼロ）。以下のいずれかの方法で直接インストール・実行できます。

### 1. インストール（いずれかを選択、Node.js ≥ 18 が必要）

```bash
# 方法 A：GitHub から直接グローバルインストール（推奨、mzz と mozhenzhen コマンドを自動登録）
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# 方法 B：ソースをクローンして直接実行、またはローカルリンク
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# mzz コマンドをグローバルで直接使用する場合
npm link
```

### 2. 検証の開始とターミナル出力例

```bash
# 本機の Claude Code 設定を読み取り、総合チェックを開始（送信前にマスク済み情報を表示し、確認を待機）
mzz verify --from-claude --full
```

以下の端末出力は架空の例です。

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: 独立サンプリング (40%)
  claude-sonnet-4-6: 完了 (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : 同一性一致 (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K 合格
Thinking : 署名OK
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## データフローとセキュリティ境界

```mermaid
flowchart LR
    A["ローカル引数または設定を読み取り<br/>--url/--key または --from-claude/--from-codex/--from-gemini/--from-env"] --> B["ローカルでマスク済みプレビューと確認<br/>host と sk-a****5678 を表示、ディスクに保存せず、ログも書き込みません"]
    B -->|"ユーザーが [y/N] で確認後、HTTPS 直接接続"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["模真真検証エンジン<br/>複数ラウンドの独立サンプリングで公式ベースラインサンプルと比較"]
    D -->|"status_token のみで進捗をポーリング"| E["ターミナルの構造化サマリとマスク済み公開レポート<br/>https://mozhenzhen.com/reports/..."]
```

---

## よく使うコマンド早見表

### 1. モデル検証の開始（`mzz verify`）

```bash
# 標準検証：接続性、API仕様、隠し入力、不可視ウォーターマーク、システム指示への準拠、モデルIDの検証
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# 総合チェック：Prompt Cache のキャッシュ課金、実際のコンテキスト長、マルチモーダル/ツール呼び出し、クライアント互換性の実測を追加
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# 400K / 1M の超長コンテキスト枠を追加テストし、JSON 形式で出力（スクリプトや CI への組み込みに便利）
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# 複数モデルを同時に検証（カンマ区切り）。--model を省略すると、エンドポイント配下の検証可能モデルを一覧表示して対話選択できます
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# ワンクリックで本機設定を読み取り（送信前にマスク済みプレビューを表示し、確認を待機）
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. 複数サイトの横並び比較とレポート同画面比較（`mzz compare`）

```bash
# 既存の公開レポート 2〜3 件を直接比較（レポート ID または完全なレポート URL に対応）
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# 2 社のAPIプロバイダーで同一モデルを並行テストし、終了後にターミナル比較表とWeb同一画面比較リンクを自動出力
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

公開レポートの閲覧にキーは不要です。以下の端末出力は架空の例です。

```text
Report ID      | EXAMPLE-A               | EXAMPLE-B
---------------+-------------------------+--------------------------
Provider       | RelayExampleA (default) | RelayExampleB (discount)
Model          | Claude Sonnet 4.6       | Claude Sonnet 4.6
Verdict        | 同一性一致 (98)         | 同一性一致 (96)
Protocol       | anthropic_messages      | chat_completions
Hidden Input   | Clean                   | +~3800t
Output Purity  | Clean                   | Clean
System Prompt  | Followed                | Followed
Prompt Cache   | 96% (normal)            | 0% (attention)
Context Window | 200K 合格               | 128K 合格
Thinking/Sig   | 署名OK                  | 署名OK
Vision / PDF   | -                       | -

Side-by-side web view: …
```

### 3. ターミナルで任意の公開レポートを読む（`mzz report`）

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>すべてのコマンドラインパラメータと環境変数を展開表示（<code>mzz --help</code> と一致）</summary>

| パラメータ / 環境変数 | 説明 |
| :--- | :--- |
| `--url <url>` | APIプロバイダーのベース URL（`/chat/completions`、`/messages`、`/models` のサフィックスを自動正規化；`/responses` エンドポイントはそのまま保持） |
| `--key <api-key>` | 今回の検証に使用する API Key（`--from-*` パラメータから読み取ることも可能） |
| `--model <m1,m2>` | 検証するモデルコード（カンマ区切り）；省略時はまずエンドポイント配下の検証可能モデル一覧を照会 |
| `--full` | 総合ヘルスチェックを有効化（キャッシュ課金 `usage_cache`、コンテキスト長 `context_truth`、能力 `capability` の専用テストを追加） |
| `--extended-context` | `--full` と併用して `400K` / `1M` の超長コンテキスト帯を追加テスト |
| `--no-compat` | Claude Code / Codex / Gemini CLI などのソフトウェア接続互換性実測をスキップ |
| `--protocol <mode>` | インターフェースプロトコルモード：`auto`（デフォルト）\| `responses` \| `chat_completions` |
| `--group <name>` | 任意の APIプロバイダーグループ名ラベル |
| `--from-env` | 現在のシェル環境変数から読み取り（Anthropic / OpenAI / Gemini の順に認識、プレースホルダーキーは自動的に無視） |
| `--from-claude` | ローカルの `~/.claude/settings.json` からエンドポイント、キー、デフォルトモデルを読み取り |
| `--from-codex` | ローカルの `~/.codex/config.toml` と対応する `env_key` 環境変数から読み取り（`wire_api = "responses"` を自動認識） |
| `--from-gemini` | ローカルの `~/.gemini/.env` と対応する環境変数から読み取り |
| `--yes`, `-y` | 対話式の `[y/N]` 確認をスキップ（スクリプトや CI 用） |
| `--json` | 結果を構造化 JSON として `stdout` に出力 |
| `--site <url>` | 模真真サイトのアドレスを上書き（デフォルト `https://mozhenzhen.com`、`MZZ_SITE_URL` / `MZZ_API_BASE` 環境変数でも上書き可能） |
| `-h`, `--help` | 完全なコマンドヘルプ情報を表示 |

</details>

---

## セキュリティ、プライバシー、検証基準

- **キー不要の読み取り専用 MCP とは厳密に分離**：模真真の公開 MCP（[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`）は 100% キー不要・純粋な読み取り専用を維持します。本 CLI は独立した能動的検証クライアントであり、`mzz verify` を実行するか、オンラインの `mzz compare` を利用する場合にのみ、HTTPS 経由で `https://mozhenzhen.com/api/mzz/verification-jobs` に直接接続します（`--model` を省略した場合は、まず `/api/mzz/verification-models` を呼び出して該当エンドポイント配下の検証可能モデル一覧を取得します）。
- **明示的なマスキング確認と非 TTY 遮断**：`--from-claude`、`--from-codex`、`--from-gemini`、`--from-env` を使用する場合、CLI は明示的に指定された単一のソースのみを読み取り、一般的なプレースホルダーキーを自動的に除外します。送信前に `stderr` で対象ドメインとマスキング済みキーのプレビュー（`sk-a****5678`）を表示し、対話型ターミナルでは `[y/N]` の確認が必要です。非 TTY 環境で `--yes` が明示的に渡されていない場合は直ちに中止し、キーの意図しない外部送信を防ぎます。
- **ディスク書き込みなし、公開レポートは自動マスキング**：本ツールは API Key をローカルファイルやログに書き込みません。タスク送信後の進捗ポーリングは当該の `status_token` のみを伴い、キーを再送信しません。生成される公開検証レポートは、API Key、元のエンドポイントパス、元のサンプリング対話内容を自動的に非表示にします。不慣れな APIプロバイダーには、残高の少ないキーまたは専用のテスト用 API Key を使用することをお勧めします。
- **厳謹かつ客観的な検証基準**：検証は**複数ラウンドの独立サンプリング**と**公式ベースラインサンプル**の比較に基づきます。結論は「身元一致」「身元不一致」「判断不能」を厳密に区別し、「身元不一致」が検出された場合は公開されている結論のみをありのままに提示し、基盤となるモデルについて根拠のない推測は行わず、APIプロバイダーのレイテンシや安定性スコアも公表しません。

---
## 模真真オープンソースエコシステム

> **集計時点 · 2026-12-23** · [毎日更新のデータ表](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| リポジトリ / エントリ | 位置づけ | 想定シーン |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | ブランドトップページ | 模真真の全サイト機能（`10,900+` のAPIプロバイダーと `1,300+` の公開モデルアーカイブを網羅）を素早く把握できるほか、オープンソースパートナーとの連携窓口にもなります |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | 毎日同期される公開価格比較データリポジトリ | `143` 件の販売中プラン、`124` 件の公式無料枠、`103` 件の無料リレー、`30` 件の非株式型AI起業クラウドクレジットのデータテーブルを確認できます |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | 公式 Agent Skill と MCP | Claude Code / Cursor / Codex / OpenClaw に `22` 件のキー不要・読み取り専用の公開クエリツールを接続できます |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/ja/verify)** | Web版モデル検証とレポート比較 | ブラウザ上でモデル検証を実行したり、[レポートの同一画面比較](https://mozhenzhen.com/ja/reports/compare) を開いてチームに共有できます |

---

## ローカルテストとオープンソースライセンス

```bash
npm test
```

- [コントリビューションガイド](../../CONTRIBUTING.md) をご覧いただくか、[Issue 報告テンプレート](../../.github/ISSUE_TEMPLATE/bug-report.md) からバグや改善提案をお寄せください。
- 本リポジトリは [MIT License](../../LICENSE) に基づいてオープンソース化されています。
