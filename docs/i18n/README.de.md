<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Kommandozeilen-Tool zur Prüfung von KI-Modellen und API-Providern" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Bevor du KI kaufst: erst Mozhenzhen checken — abhängigkeitsfreies CLI-Tool zur Modellprüfung von KI-Modellen und API-Providern</h3>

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
  <a href="https://mozhenzhen.com/de">Offizielle Website mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">GitHub-Profil</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Öffentliches Daten-Repository für Preisvergleiche</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill und MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI zur Modellprüfung</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/de/verify)** ist das offizielle, leichtgewichtige Open-Source-CLI-Tool zur Modellprüfung (Befehl: `mzz` / `mozhenzhen`). Ohne Abhängigkeiten von Drittanbietern, basierend auf den nativen `fetch` von Node.js ≥ 18, startest du mit einer einzigen Befehlszeile im Terminal die Modellprüfung von KI-API-Providern, umfassende Checks und den Vergleich von Berichten mehrerer Anbieter auf einem Bildschirm.

> **Neutrale Haltung**: für Nutzer kostenlos · verkauft selbst keine KI-Dienste · Rankings sind nicht käuflich · Quellen nachprüfbar

> **Mozhenzhen erhebt keine Prüfgebühr. Echte API-Aufrufe verbrauchen Kontingent und können beim Anbieter Kosten verursachen. Vollständige Prüfungen und lange Kontexte verbrauchen mehr. Ein Live-Vergleich belastet beide Konten.**
>
> Ohne Modellauswahl bestätigen Sie zuerst den Schlüsselversand zum Abrufen der Liste und danach die Prüfung. Die Eingabetaste bricht ab. Mit `--yes` stimmen Sie vorab zu.

---

## Warum Modellprüfung per CLI

| Keine externen Abhängigkeiten, transparenter Quellcode | Automatische Erkennung lokaler Konfigurationen | Explizite Bestätigung der Maskierung vor dem Senden | Umfassende Checks und Vergleich auf einem Bildschirm |
| :--- | :--- | :--- | :--- |
| Es werden keine npm-Pakete von Drittanbietern eingebunden; verwendet werden ausschließlich die in Node.js ≥ 18 integrierten Standardbibliotheken. Die gesamte Logik ist übersichtlich auf `bin/` und `lib/` verteilt und kann vor der Nutzung vollständig gelesen und geprüft werden. | Liest bei Bedarf aktuelle Umgebungsvariablen, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) und Gemini CLI (`~/.gemini/.env`) und filtert automatisch Platzhalter-Schlüssel heraus. | Vor dem Senden zeigt das Tool im Terminal die Ziel-Domain und eine maskierte Vorschau an (z. B. `sk-a****5678`) und wartet auf die Bestätigung mit `[y/N]`; in nicht interaktiven Umgebungen wird der Versand ohne `--yes` direkt abgelehnt. | Unterstützt mehrere unabhängige Sampling-Runden im Vergleich mit offiziellen Referenz-Baselines, die Prüfung auf versteckte Eingaben und unsichtbare Wasserzeichen, die Messung von Cache-Abrechnung und Kontextlänge, Kompatibilitätstests für Programmierwerkzeuge sowie den parallelen Vergleich zweier Anbieter. |

---

## In wenigen Schritten startklar

> **Installationshinweis**: Dieses Tool wird direkt über das GitHub-Repository verteilt (keine externen Abhängigkeiten) und kann auf eine der folgenden Arten direkt installiert und ausgeführt werden.

### 1. Installation (eine der Optionen, Node.js ≥ 18 erforderlich)

```bash
# Variante A: direkte globale Installation über GitHub (empfohlen, registriert automatisch die Befehle mzz und mozhenzhen)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# Variante B: Quellcode klonen und direkt ausführen oder lokal verlinken
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# Wenn der Befehl mzz global direkt genutzt werden soll
npm link
```

### 2. Modellprüfung starten und Beispiel für Terminalausgabe

```bash
# Liest die lokale Claude Code-Konfiguration und startet eine vollständige Prüfung (vor dem Senden werden maskierte Informationen angezeigt, danach wird auf Bestätigung gewartet)
mzz verify --from-claude --full
```

Die Terminalausgaben sind fiktive Beispiele.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: Unabhängige Stichproben (40%)
  claude-sonnet-4-6: Fertig (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : Identität übereinstimmend (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K Bestanden
Thinking : Signatur OK
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## Datenfluss und Sicherheitsgrenzen

```mermaid
flowchart LR
    A["Lokale Parameter oder Konfiguration lesen<br/>--url/--key oder --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Lokale maskierte Vorschau und Bestätigung<br/>zeigt host und sk-a****5678, keine Speicherung, keine Logs"]
    B -->|"Nach Bestätigung mit [y/N] direkte HTTPS-Verbindung"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Mozhenzhen-Prüfengine<br/>mehrere unabhängige Stichproben im Vergleich mit offiziellen Referenzproben"]
    D -->|"Fortschritt wird nur über status_token abgefragt"| E["Strukturierte Zusammenfassung im Terminal und maskierter öffentlicher Bericht<br/>https://mozhenzhen.com/reports/..."]
```

---

## Schnellreferenz für häufige Befehle

### 1. Modellprüfung starten (`mzz verify`)

```bash
# Standardprüfung: Konnektivität, Schnittstellenspezifikation, versteckte Eingaben, unsichtbare Wasserzeichen, Befolgung von Systemanweisungen und Modellidentitätsprüfung
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# Vollständige Prüfung: zusätzlich Prompt-Cache-Abrechnung, tatsächliche Kontextlänge, Multimodalität/Tool-Aufrufe und Client-Kompatibilität im Praxistest
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# Zusätzliche Prüfung der Stufen 400K / 1M für extrem lange Kontexte, Ausgabe im JSON-Format (praktisch für Skripte oder CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# Mehrere Modelle gleichzeitig prüfen (kommagetrennt); ohne --model werden zuerst die prüfbaren Modelle des Endpunkts zur interaktiven Auswahl aufgelistet
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# Lokale Konfiguration mit einem Befehl lesen (vor dem Senden maskierte Vorschau und Bestätigung abwarten)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Mehrere Anbieter vergleichen und Berichte auf einem Bildschirm gegenüberstellen (`mzz compare`)

```bash
# 2–3 vorhandene öffentliche Berichte direkt vergleichen (Berichts-ID oder vollständige Berichts-URL)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# Dasselbe Modell parallel bei zwei API-Providern testen; danach automatisch Vergleichstabelle im Terminal und Link zur Webansicht mit synchronem Vergleich ausgeben
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

Öffentliche Berichte benötigen keinen Schlüssel. Die Terminalausgaben sind fiktive Beispiele.

```text
Report ID      | EXAMPLE-A                      | EXAMPLE-B
---------------+--------------------------------+--------------------------------
Provider       | RelayExampleA (default)        | RelayExampleB (discount)
Model          | Claude Sonnet 4.6              | Claude Sonnet 4.6
Verdict        | Identität übereinstimmend (98) | Identität übereinstimmend (96)
Protocol       | anthropic_messages             | chat_completions
Hidden Input   | Clean                          | +~3800t
Output Purity  | Clean                          | Clean
System Prompt  | Followed                       | Followed
Prompt Cache   | 96% (normal)                   | 0% (attention)
Context Window | 200K Bestanden                 | 128K Bestanden
Thinking/Sig   | Signatur OK                    | Signatur OK
Vision / PDF   | -                              | -

Side-by-side web view: …
```

### 3. Einen beliebigen öffentlichen Bericht im Terminal lesen (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>Alle Kommandozeilenparameter und Umgebungsvariablen anzeigen (entspricht <code>mzz --help</code>)</summary>

| Parameter / Umgebungsvariable | Beschreibung |
| :--- | :--- |
| `--url <url>` | Base-URL des API-Providers (Suffixe `/chat/completions`, `/messages` und `/models` werden automatisch normalisiert; der Endpunkt `/responses` bleibt unverändert) |
| `--key <api-key>` | API-Key für die aktuelle Modellprüfung (kann auch über den Parameter `--from-*` gelesen werden) |
| `--model <m1,m2>` | Modell-IDs, die geprüft werden sollen (kommagetrennt); wird die Angabe weggelassen, wird zuerst die Liste der am Endpunkt prüfbaren Modelle abgerufen |
| `--full` | Aktiviert umfassende Checks (zusätzliche spezielle Tests für Cache-Abrechnung `usage_cache`, Kontextlänge `context_truth` und Fähigkeiten `capability`) |
| `--extended-context` | Testet zusammen mit `--full` zusätzlich die überlangen Kontextstufen `400K` / `1M` |
| `--no-compat` | Überspringt die praktischen Kompatibilitätstests für die Anbindung von Software wie Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | API-Protokollmodus: `auto` (Standard) \| `responses` \| `chat_completions` |
| `--group <name>` | Optionale Kennzeichnung des Gruppennamens des API-Providers |
| `--from-env` | Aus aktuellen Shell-Umgebungsvariablen lesen (Erkennung in der Reihenfolge Anthropic / OpenAI / Gemini, Platzhalter-Schlüssel werden automatisch ignoriert) |
| `--from-claude` | Liest Endpunkt, Schlüssel und Standardmodell aus der lokalen Datei `~/.claude/settings.json` |
| `--from-codex` | Liest aus der lokalen Datei `~/.codex/config.toml` und den zugehörigen Umgebungsvariablen `env_key` (automatische Erkennung von `wire_api = "responses"`) |
| `--from-gemini` | Liest aus der lokalen Datei `~/.gemini/.env` und den zugehörigen Umgebungsvariablen |
| `--yes`, `-y` | Überspringt die interaktive Bestätigung `[y/N]` (für Skripte oder CI) |
| `--json` | Gibt Ergebnisse als strukturiertes JSON nach `stdout` aus |
| `--site <url>` | Überschreibt die Mozhenzhen-Site-Adresse (Standard `https://mozhenzhen.com`, kann auch über die Umgebungsvariablen `MZZ_SITE_URL` / `MZZ_API_BASE` überschrieben werden) |
| `-h`, `--help` | Gibt die vollständige Hilfe zum Befehl aus |

</details>

---

## Sicherheit, Datenschutz und Grundsätze der Modellprüfung

- **Strikt getrennt vom schlüsselfreien, rein lesenden MCP**: Das öffentliche Mozhenzhen-MCP ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) bleibt zu 100 % schlüsselfrei und rein lesend. Dieses CLI ist ein eigenständiger aktiver Prüf-Client und verbindet sich nur dann per HTTPS direkt mit `https://mozhenzhen.com/api/mzz/verification-jobs`, wenn du `mzz verify` ausführst oder `mzz compare` online nutzt (wird `--model` weggelassen, wird zuerst `/api/mzz/verification-models` aufgerufen, um die Liste der an diesem Endpunkt prüfbaren Modelle abzurufen).
- **Explizite Maskierungsbestätigung und Sperre bei Nicht-TTY**: Bei Verwendung von `--from-claude`, `--from-codex`, `--from-gemini` oder `--from-env` liest das CLI ausschließlich die von dir ausdrücklich angegebene einzelne Quelle und filtert gängige Platzhalter-Schlüssel automatisch heraus; vor dem Senden werden in `stderr` die Ziel-Domain und eine Vorschau des maskierten Schlüssels angezeigt (`sk-a****5678`). In einem interaktiven Terminal ist die Bestätigung mit `[y/N]` erforderlich; in einer Nicht-TTY-Umgebung wird der Vorgang ohne explizite Übergabe von `--yes` direkt abgebrochen, um eine versehentliche Weitergabe des Schlüssels zu verhindern.
- **Keine Speicherung auf Datenträger, automatische Maskierung öffentlicher Berichte**: Dieses Tool schreibt API-Keys in keine lokale Datei und kein Log; die Fortschrittsabfrage nach dem Absenden einer Aufgabe enthält nur den jeweiligen `status_token` und sendet den Schlüssel nicht erneut; erzeugte öffentliche Prüfberichte blenden API-Key, ursprünglichen Endpunktpfad und die Originalinhalte der Sampling-Dialoge automatisch aus. Bei unbekannten API-Providern empfiehlt es sich weiterhin, einen API-Key mit niedrigem Guthaben oder einen speziellen Testschlüssel zu verwenden.
- **Streng objektive Grundsätze der Modellprüfung**: Die Modellprüfung basiert auf dem Vergleich **mehrerer unabhängiger Sampling-Runden** mit **offiziellen Referenz-Baselines**; die Ergebnisse unterscheiden strikt zwischen „Identität stimmt überein“, „Identitätsabweichung“ und „nicht feststellbar“. Wird eine „Identitätsabweichung“ festgestellt, wird ausschließlich die öffentliche Schlussfolgerung wahrheitsgemäß dargestellt; es werden keine unbegründeten Vermutungen über das zugrunde liegende Modell angestellt und keine Latenz- oder Stabilitätsbewertungen für API-Provider veröffentlicht.

---
## Mozhenzhen-Open-Source-Ökosystem

> **Stand · 2026-12-23** · [Täglich aktualisierte Tabellen](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| Repository / Einstieg | Ausrichtung | Anwendungsfall |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Markenstartseite | Schneller Überblick über die Funktionen der gesamten Mozhenzhen-Seite (abdeckt `10,900+` API-Provider und `1,300+` öffentliche Modellprofile) sowie Einstieg für die Zusammenarbeit mit Open-Source-Partnern |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Täglich synchronisiertes öffentliches Preisvergleichs-Daten-Repository | Einsicht in Datentabellen zu `143` im Verkauf befindlichen Tarifen, `124` offiziellen Gratis-Kontingenten, `103` Gratis-Relays und `30` eigenkapitalfreien Startup-Cloud-Kontingenten |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Offizieller Agent Skill und MCP | Anbindung von `22` schlüsselfreien, schreibgeschützten öffentlichen Abfragetools an Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/de/verify)** | Webbasierte Modellprüfung und Berichtsvergleich | Modellprüfung im Browser starten oder den [Berichtsvergleich auf einem Bildschirm](https://mozhenzhen.com/de/reports/compare) öffnen und mit dem Team teilen |

---

## Lokale Tests und Open-Source-Lizenz

```bash
npm test
```

- Lies gern die [Beitragsrichtlinien](../../CONTRIBUTING.md) oder reiche Bugs und Verbesserungsvorschläge über die [Vorlage für Problemmeldungen](../../.github/ISSUE_TEMPLATE/bug-report.md) ein.
- Dieses Repository ist unter der [MIT License](../../LICENSE) Open Source.
