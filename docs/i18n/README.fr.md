<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Outil CLI de vérification de modèles IA et fournisseurs API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Avant d'acheter une IA, consultez d'abord Mozhenzhen — Outil CLI sans dépendance de vérification de modèles IA et de fournisseurs API</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <a href="../../README.md">简体中文</a> ·
  <a href="README.zh-hant.md">繁體中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <strong>Français</strong> ·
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
  <a href="https://mozhenzhen.com/fr">Site officiel mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">Page GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Dépôt public de données tarifaires</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill et MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI de vérification</strong></a>
</p>

---

Outil CLI officiel, léger et open source de **[Mozhenzhen](https://mozhenzhen.com/fr/verify)** (commandes : `mzz` / `mozhenzhen`). Sans aucune dépendance tierce, basé sur `fetch` natif de Node.js ≥ 18, il permet de lancer en une seule commande dans le terminal la vérification de modèles d'un fournisseur API IA, un bilan complet et la comparaison côte à côte des rapports de plusieurs fournisseurs.

> **Position neutre** : Gratuit pour les utilisateurs · Ne vend pas de services IA · Classements non sponsorisés · Sources vérifiables

---

## Pourquoi vérifier en ligne de commande

| Zéro dépendance externe, code source transparent | Détection automatique de la configuration locale | Confirmation explicite avec masquage avant envoi | Bilan complet et comparaison côte à côte |
| :--- | :--- | :--- | :--- |
| N'importe aucun paquet npm tiers, repose uniquement sur la bibliothèque standard intégrée à Node.js ≥ 18 ; toute la logique est clairement répartie entre `bin/` et `lib/`, ce qui permet de l'auditer intégralement avant utilisation. | Prend en charge la lecture à la demande des variables d'environnement actuelles, de Claude Code (`~/.claude/settings.json`), de Codex (`~/.codex/config.toml`) et de Gemini CLI (`~/.gemini/.env`), en filtrant automatiquement les clés factices. | Avant l'envoi, affiche dans le terminal le domaine cible et un aperçu masqué (par ex. `sk-a****5678`), puis attend la confirmation `[Y/n]` ; dans un environnement non interactif sans `--yes`, l'envoi est directement refusé. | Prend en charge l'échantillonnage indépendant sur plusieurs cycles par rapport aux échantillons de référence officiels, la détection d'entrées masquées et de filigranes invisibles, la mesure réelle de la facturation du cache et de la longueur de contexte, les tests de compatibilité avec les outils de programmation et la comparaison simultanée de deux fournisseurs. |

---

## Démarrage rapide

> **Note d'installation** : Cet outil est distribué directement via le dépôt GitHub (sans dépendance externe) et peut être installé et exécuté directement avec l'une des méthodes ci-dessous.

### 1. Installation (au choix, Node.js ≥ 18 requis)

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

### 2. Lancer une vérification et exemple de sortie terminal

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

## Flux de données et limites de sécurité

```mermaid
flowchart LR
    A["Lecture locale des paramètres ou de la config<br/>--url/--key ou --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Aperçu masqué local et confirmation<br/>Affiche host et sk-a****5678, sans écriture disque ni logs"]
    B -->|"Connexion HTTPS directe après confirmation [Y/n]"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>Clé transmise uniquement pour cette vérification"]
    C --> D["Moteur de vérification Mozhenzhen<br/>Échantillonnage indépendant comparé aux références officielles"]
    D -->|"Suivi de progression via status_token uniquement"| E["Résumé structuré en terminal et rapport public masqué<br/>https://mozhenzhen.com/reports/..."]
```

---

## Aide-mémoire des commandes courantes

### 1. Lancer une vérification de modèle (`mzz verify`)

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

### 2. Comparaison de plusieurs fournisseurs et affichage côte à côte des rapports (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

Exemple de tableau comparatif dans le terminal :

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

### 3. Lire n'importe quel rapport public dans le terminal (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>Afficher tous les paramètres CLI et variables d'environnement (identique à <code>mzz --help</code>)</summary>

| Paramètre / Variable d'environnement | Description |
| :--- | :--- |
| `--url <url>` | URL de base du fournisseur API (normalise automatiquement les suffixes `/chat/completions`, `/messages`, `/models` ; les points de terminaison `/responses` sont conservés tels quels) |
| `--key <api-key>` | Clé API utilisée pour cette vérification (peut aussi être lue via le paramètre `--from-*`) |
| `--model <m1,m2>` | Identifiants des modèles à vérifier (séparés par des virgules) ; en cas d'omission, interroge d'abord la liste des modèles vérifiables du point de terminaison |
| `--full` | Active le bilan complet (ajoute les tests dédiés de facturation du cache `usage_cache`, de longueur de contexte `context_truth` et de capacités `capability`) |
| `--extended-context` | À combiner avec `--full` pour tester en plus les paliers de contexte ultra-long `400K` / `1M` |
| `--no-compat` | Ignore les tests réels de compatibilité d'intégration logicielle (Claude Code / Codex / Gemini CLI, etc.) |
| `--protocol <mode>` | Mode de protocole d'interface : `auto` (par défaut) \| `responses` \| `chat_completions` |
| `--group <name>` | Libellé optionnel de groupe du fournisseur API |
| `--from-env` | Lit les variables d'environnement du shell actuel (détection dans l'ordre Anthropic / OpenAI / Gemini, ignore automatiquement les clés factices) |
| `--from-claude` | Lit le point de terminaison, la clé et le modèle par défaut depuis le fichier local `~/.claude/settings.json` |
| `--from-codex` | Lit depuis le fichier local `~/.codex/config.toml` et la variable d'environnement `env_key` correspondante (détecte automatiquement `wire_api = "responses"`) |
| `--from-gemini` | Lit depuis le fichier local `~/.gemini/.env` et les variables d'environnement correspondantes |
| `--yes`, `-y` | Ignore la confirmation interactive `[Y/n]` (pour scripts ou CI) |
| `--json` | Affiche les résultats au format JSON structuré sur `stdout` |
| `--site <url>` | Remplace l'URL du site Mozhenzhen (par défaut `https://mozhenzhen.com` ; peut aussi être remplacée via les variables d'environnement `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Affiche l'aide complète de la commande |

</details>

---

## Sécurité, confidentialité et méthodologie de vérification

- **Isolation stricte par rapport au MCP public sans clé en lecture seule** : le MCP public de Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) reste 100 % sans clé et strictement en lecture seule. Ce CLI est un client indépendant de vérification active : uniquement lorsque vous exécutez `mzz verify` ou `mzz compare` en ligne, il se connecte directement via HTTPS à `https://mozhenzhen.com/api/mzz/verification-jobs` (si `--model` est omis, il appelle d'abord `/api/mzz/verification-models` pour récupérer la liste des modèles vérifiables sur ce point de terminaison).
- **Confirmation explicite avec masquage et blocage hors TTY** : lors de l'utilisation de `--from-claude`, `--from-codex`, `--from-gemini` ou `--from-env`, le CLI lit uniquement la source unique que vous avez explicitement spécifiée et filtre automatiquement les clés factices courantes ; avant l'envoi, il affiche sur `stderr` le domaine cible et un aperçu masqué de la clé (`sk-a****5678`), exige une confirmation `[Y/n]` dans un terminal interactif et s'interrompt immédiatement en environnement non TTY si `--yes` n'est pas passé explicitement, afin d'éviter toute fuite accidentelle de clé.
- **Aucun stockage sur disque et masquage automatique des rapports publics** : cet outil n'écrit aucune clé API dans un fichier local ou un journal ; après soumission de la tâche, l'interrogation de progression ne transmet que le `status_token` de la session en cours, sans renvoyer la clé ; les rapports publics de vérification générés masquent automatiquement la clé API, le chemin du point de terminaison d'origine ainsi que le contenu brut des conversations d'échantillonnage. Pour les fournisseurs API peu familiers, il reste recommandé d'utiliser une clé API de test dédiée ou à faible solde.
- **Méthodologie de vérification rigoureuse et objective** : la vérification repose sur un **échantillonnage indépendant sur plusieurs cycles** comparé à des **échantillons de référence officiels** ; les conclusions distinguent strictement « identité conforme », « identité non conforme » et « non concluant ». Lorsqu'une « identité non conforme » est détectée, seule la conclusion publique factuelle est présentée, sans spéculation infondée sur le modèle sous-jacent et sans publication de notes de latence ou de stabilité du fournisseur API.

---
## Écosystème open source Mozhenzhen

| Dépôt / Point d'entrée | Positionnement | Cas d'usage |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Page d'accueil de la marque | Découvrir rapidement l'ensemble des capacités de Mozhenzhen (couvrant `10,900+` fournisseurs API et `1,300+` fiches de modèles publiques) ainsi que l'accès aux partenariats open source |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Dépôt public de données comparatives synchronisé quotidiennement | Consulter les tableaux de données de `141` forfaits disponibles, `124` quotas gratuits officiels, `102` relais gratuits et `30` crédits cloud sans prise de participation pour startups |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill et MCP officiels | Connecter `22` outils publics de requête en lecture seule et sans clé pour Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/fr/verify)** | Vérification de modèles et comparaison de rapports sur le web | Lancer une vérification de modèles dans le navigateur ou ouvrir la [comparaison de rapports côte à côte](https://mozhenzhen.com/fr/reports/compare) à partager avec votre équipe |

---

## Tests locaux et licence open source

```bash
npm test
```

- N'hésitez pas à consulter le [Guide de contribution](../../CONTRIBUTING.md) ou à utiliser le [modèle de signalement](../../.github/ISSUE_TEMPLATE/bug-report.md) pour soumettre des bugs et des suggestions d'amélioration.
- Ce dépôt est open source sous licence [MIT License](../../LICENSE).
