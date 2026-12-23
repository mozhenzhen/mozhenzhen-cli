<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — CLI-Prüftool für KI-Modelle und API-Provider" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Bevor du KI kaufst: erst Mozhenzhen checken — Abhängigkeitsfreies CLI-Tool zur Prüfung von KI-Modellen und API-Providern</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <a href="../../README.md">简体中文</a> ·
  <a href="README.zh-hant.md">繁體中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <strong>Deutsch</strong> ·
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
  <a href="https://mozhenzhen.com/de">Website mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">GitHub-Startseite</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Öffentliches Preisvergleichs-Daten-Repository</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill & MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI zur Modellprüfung</strong></a>
</p>

---

Offizielles, leichtgewichtiges Open-Source-CLI-Tool zur Modellprüfung von **[Mozhenzhen](https://mozhenzhen.com/de/verify)** (Befehle: `mzz` / `mozhenzhen`). Ohne Drittanbieter-Abhängigkeiten, basierend auf nativem `fetch` ab Node.js ≥ 18: Mit einem einzigen Befehl im Terminal startest du Modellprüfungen für KI-API-Provider, umfassende Systemchecks sowie den direkten Side-by-Side-Vergleich mehrerer Provider-Berichte.

> **Neutrale Position**: Kostenlos für Nutzer · Kein Verkauf eigener KI-Dienste · Keine bezahlten Rankings · Überprüfbare Quellen

---

## Warum Modellprüfung per CLI

| Keine externen Abhängigkeiten, transparenter Quellcode | Automatische Erkennung lokaler Konfigurationen | Explizite Bestätigung mit Maskierung vor dem Versand | Umfassender Check & Side-by-Side-Vergleich |
| :--- | :--- | :--- | :--- |
| Verzichtet auf jegliche Drittanbieter-npm-Pakete und nutzt ausschließlich die integrierte Standardbibliothek von Node.js ≥ 18. Die gesamte Logik ist klar in `bin/` und `lib/` strukturiert und lässt sich vor der Nutzung direkt prüfen. | Liest bei Bedarf aktuelle Umgebungsvariablen sowie Konfigurationen von Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) und Gemini CLI (`~/.gemini/.env`) aus und filtert Platzhalter-Keys automatisch heraus. | Zeigt vor dem Versand die Zieldomain und eine maskierte Vorschau im Terminal an (z. B. `sk-a****5678`) und wartet auf die Bestätigung mit `[Y/n]`; in nicht-interaktiven Umgebungen wird der Versand ohne `--yes` direkt verweigert. | Unterstützt mehrstufige unabhängige Stichproben im Abgleich mit offiziellen Referenz-Baselines, Prüfungen auf versteckte Eingaben und unsichtbare Wasserzeichen, Praxistests für Cache-Abrechnung und Kontextlänge, Kompatibilitätstests für Coding-Tools sowie den parallelen Vergleich zweier Provider. |

---

## Schnelleinstieg

> **Installationshinweis**: Dieses Tool wird direkt über das GitHub-Repository verteilt (ohne externe Abhängigkeiten) und kann auf eine der folgenden Arten direkt installiert und ausgeführt werden.

### 1. Installation (eine Option wählen, erfordert Node.js ≥ 18)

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

### 2. Prüfung starten und Beispielausgabe im Terminal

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

## Datenfluss und Sicherheitsgrenzen

```mermaid
flowchart LR
    A["Lokale Parameter oder Konfiguration lesen<br/>--url/--key oder --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Lokale maskierte Vorschau & Bestätigung<br/>Zeigt Host und sk-a****5678, keine Speicherung oder Logs"]
    B -->|"Direkte HTTPS-Verbindung nach Bestätigung [Y/n]"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>Key nur für diesen Prüflauf übermittelt"]
    C --> D["Mozhenzhen-Prüf-Engine<br/>Mehrstufige unabhängige Stichproben gegen offizielle Referenzdaten"]
    D -->|"Fortschritt nur mit status_token abfragen"| E["Strukturierte Terminal-Zusammenfassung & maskierter öffentlicher Bericht<br/>https://mozhenzhen.com/reports/..."]
```

---

## Häufige Befehle im Überblick

### 1. Modellprüfung starten (`mzz verify`)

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

### 2. Mehrere Provider vergleichen & Berichte nebeneinander anzeigen (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

Beispiel für die Vergleichstabelle im Terminal:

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

### 3. Öffentlichen Bericht direkt im Terminal abrufen (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>Alle CLI-Parameter und Umgebungsvariablen anzeigen (entspricht <code>mzz --help</code>)</summary>

| Parameter / Umgebungsvariable | Beschreibung |
| :--- | :--- |
| `--url <url>` | Base-URL des API-Providers (normalisiert automatisch die Suffixe `/chat/completions`, `/messages` und `/models`; der Endpunkt `/responses` bleibt unverändert) |
| `--key <api-key>` | API-Key für diese Prüfung (kann auch über den Parameter `--from-*` übergeben werden) |
| `--model <m1,m2>` | Zu prüfende Modell-IDs (kommagetrennt); wird der Parameter weggelassen, wird zunächst die Liste der prüfbaren Modelle am Endpunkt abgefragt |
| `--full` | Aktiviert den umfassenden Check (ergänzt gezielte Tests für Cache-Abrechnung `usage_cache`, Kontextlänge `context_truth` und Fähigkeiten `capability`) |
| `--extended-context` | Testet in Kombination mit `--full` zusätzlich die Ultralang-Kontextstufen `400K` / `1M` |
| `--no-compat` | Überspringt Kompatibilitätstests für Coding-Tools wie Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Schnittstellen-Protokollmodus: `auto` (Standard) \| `responses` \| `chat_completions` |
| `--group <name>` | Optionale Gruppenbezeichnung für den API-Provider |
| `--from-env` | Liest aus den aktuellen Shell-Umgebungsvariablen (Erkennung in der Reihenfolge Anthropic / OpenAI / Gemini; Platzhalter-Keys werden automatisch ignoriert) |
| `--from-claude` | Liest Endpunkt, Key und Standardmodell aus der lokalen Datei `~/.claude/settings.json` |
| `--from-codex` | Liest aus der lokalen Datei `~/.codex/config.toml` und den zugehörigen Umgebungsvariablen `env_key` (erkennt `wire_api = "responses"` automatisch) |
| `--from-gemini` | Liest aus der lokalen Datei `~/.gemini/.env` und den zugehörigen Umgebungsvariablen |
| `--yes`, `-y` | Überspringt die interaktive Bestätigung mit `[Y/n]` (für Skripte oder CI) |
| `--json` | Gibt das Ergebnis als strukturiertes JSON auf `stdout` aus |
| `--site <url>` | Überschreibt die Mozhenzhen-Website-URL (Standard: `https://mozhenzhen.com`; auch über die Umgebungsvariablen `MZZ_SITE_URL` / `MZZ_API_BASE` überschreibbar) |
| `-h`, `--help` | Gibt die vollständige Befehlshilfe aus |

</details>

---

## Sicherheit, Datenschutz und Prüfmethodik

- **Strikte Trennung vom schreibgeschützten MCP ohne API-Key**: Das öffentliche MCP von Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) arbeitet zu 100 % ohne API-Key und rein lesend. Diese CLI ist ein eigenständiger, aktiver Prüfclient und verbindet sich nur dann direkt per HTTPS mit `https://mozhenzhen.com/api/mzz/verification-jobs`, wenn du `mzz verify` oder den Online-Befehl `mzz compare` ausführst (wird `--model` weggelassen, wird zunächst `/api/mzz/verification-models` aufgerufen, um die Liste der prüfbaren Modelle dieses Endpunkts abzurufen).
- **Explizite Bestätigung mit Maskierung & Schutz vor nicht-interaktiven Umgebungen**: Bei Verwendung von `--from-claude`, `--from-codex`, `--from-gemini` oder `--from-env` liest die CLI ausschließlich die von dir ausdrücklich angegebene Einzelquelle aus und filtert gängige Platzhalter-Keys automatisch heraus. Vor dem Versand werden auf `stderr` die Zieldomain sowie eine maskierte Key-Vorschau (`sk-a****5678`) angezeigt. In einem interaktiven Terminal ist eine Bestätigung mit `[Y/n]` erforderlich; in einer Nicht-TTY-Umgebung wird der Vorgang ohne explizites `--yes` sofort abgebrochen, um ein versehentliches Senden von Keys zu verhindern.
- **Keine lokale Speicherung, automatische Maskierung öffentlicher Berichte**: Dieses Tool schreibt API-Keys in keine lokalen Dateien oder Logs. Nach dem Absenden der Aufgabe wird beim Status-Polling ausschließlich die jeweilige `status_token` übertragen, ohne den Key erneut zu senden. In den generierten öffentlichen Prüfberichten werden API-Key, ursprünglicher Endpunktpfad sowie die rohen Stichproben-Dialoginhalte automatisch ausgeblendet. Bei unbekannten API-Providern empfehlen wir dennoch die Verwendung eines dedizierten Test-API-Keys mit geringem Guthaben.
- **Strenge und objektive Prüfmethodik**: Die Modellprüfung basiert auf **mehrstufigen unabhängigen Stichproben** und dem Abgleich mit **offiziellen Referenz-Baselines**. Die Ergebnisse unterscheiden strikt zwischen „Identität bestätigt“, „Identitätsabweichung“ und „nicht eindeutig bestimmbar“. Wird eine „Identitätsabweichung“ festgestellt, wird lediglich das objektive Prüfergebnis ausgewiesen – ohne unbelegte Vermutungen über das zugrundeliegende Modell anzustellen und ohne Latenz- oder Stabilitätsbewertungen für API-Provider zu veröffentlichen.

---
## Open-Source-Ökosystem von Mozhenzhen

| Repository / Einstieg | Positionierung | Anwendungsfall |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Marken-Startseite | Schneller Überblick über alle Funktionen von Mozhenzhen (mit `10,900+` API-Providern und `1,300+` öffentlichen Modellprofilen) sowie Einstieg für Open-Source-Partnerkooperationen |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Täglich synchronisiertes öffentliches Preisvergleichs-Daten-Repository | Einsicht in Datentabellen für `141` verfügbare Tarife, `124` offizielle Gratis-Kontingente, `102` Gratis-Relays und `30` eigenkapitalfreie Cloud-Kontingente für Startups |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Offizieller Agent Skill & MCP | Bindet `22` schlüssellose, schreibgeschützte öffentliche Abfrage-Tools für Claude Code / Cursor / Codex / OpenClaw ein |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/de/verify)** | Webbasierte Modellprüfung & Berichtsvergleich | Modellprüfung direkt im Browser starten oder den [Side-by-Side-Berichtsvergleich](https://mozhenzhen.com/de/reports/compare) öffnen und mit dem Team teilen |

---

## Lokale Tests & Open-Source-Lizenz

```bash
npm test
```

- Lies gerne die [Richtlinien für Beiträge](../../CONTRIBUTING.md) oder melde Bugs und Verbesserungsvorschläge über die [Vorlage für Problemberichte](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Dieses Repository steht als Open Source unter der [MIT License](../../LICENSE).
