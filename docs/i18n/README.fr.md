<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Outil en ligne de commande pour la vérification des modèles IA et des fournisseurs API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Avant d'acheter une IA, consultez d'abord Mozhenzhen — outil en ligne de commande sans dépendance pour la vérification des modèles IA et des fournisseurs API</h3>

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
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Dépôt de données publiques de comparaison des prix</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill et MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI de vérification en ligne de commande</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/fr/verify)** est l'outil officiel de vérification en ligne de commande, léger et open source (commandes : `mzz` / `mozhenzhen`). Sans dépendance tierce, il repose sur le module natif `fetch` de Node.js ≥ 18 : une seule ligne de commande dans le terminal suffit pour lancer la vérification de modèles d'un fournisseur API, un bilan complet ou une comparaison de rapports de plusieurs sites sur un même écran.

> **Position neutre** : gratuit pour les utilisateurs · ne vend pas lui-même de services IA · classements non payants · sources vérifiables

> **Mozhenzhen ne facture pas la vérification. Les appels réels consomment votre quota API et votre fournisseur peut les facturer. Les tests complets ou en contexte long consomment davantage. Une comparaison en direct utilise les deux comptes.**
>
> Sans modèle sélectionné, confirmez l’envoi de la clé pour obtenir la liste, puis la vérification. Entrée annule. Utilisez `--yes` uniquement pour donner votre accord à l’avance.

---

## Pourquoi vérifier en ligne de commande

| Zéro dépendance externe, code source transparent | Détection automatique de la configuration locale | Confirmation explicite de masquage avant envoi | Bilan complet et comparaison côte à côte |
| :--- | :--- | :--- | :--- |
| Aucun paquet npm tiers n'est importé : seules les bibliothèques standard intégrées à Node.js ≥ 18 sont utilisées, toute la logique étant clairement répartie entre `bin/` et `lib/`, que vous pouvez lire et auditer avant usage. | Lecture à la demande des variables d'environnement courantes, de Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) et Gemini CLI (`~/.gemini/.env`), avec filtrage automatique des clés de type placeholder. | Avant l'envoi, affichage dans le terminal du domaine cible et d'un aperçu masqué (par ex. `sk-a****5678`), puis attente de la confirmation `[y/N]` ; en environnement non interactif, l'envoi est refusé si `--yes` n'est pas fourni. | Comparaison par échantillonnage indépendant multi-tours avec les échantillons de référence officiels, détection d'entrées cachées et de filigranes invisibles, mesures de facturation du cache et de longueur de contexte, tests de compatibilité avec les outils de programmation et comparaison simultanée de deux sites. |

---

## Démarrage en une étape

> **Note d'installation** : cet outil est distribué directement via le dépôt GitHub (zéro dépendance externe) ; vous pouvez l'installer et l'exécuter de l'une des manières suivantes.

### 1. Installation (au choix, Node.js ≥ 18 requis)

```bash
# Méthode A : installation globale directe via GitHub (recommandée, enregistre automatiquement les commandes mzz et mozhenzhen)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# Méthode B : cloner le code source pour l'exécuter directement ou créer un lien local
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# Pour utiliser directement la commande mzz globalement
npm link
```

### 2. Lancement d'une vérification et exemple de sortie terminal

```bash
# Lit la configuration locale de Claude Code et lance un bilan complet (affiche les informations masquées avant l'envoi et attend confirmation)
mzz verify --from-claude --full
```

Les sorties du terminal sont fictives.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: Échantillonnage indépendant (40%)
  claude-sonnet-4-6: Terminé (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : Identité concordante (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K Réussi
Thinking : Signature valide
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## Flux de données et limites de sécurité

```mermaid
flowchart LR
    A["Lecture des paramètres ou de la configuration locale<br/>--url/--key ou --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Aperçu local masqué et confirmation<br/>Affiche host et sk-a****5678, sans écriture disque ni journalisation"]
    B -->|"Connexion HTTPS directe après confirmation utilisateur [y/N]"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Moteur de vérification Mozhenzhen<br/>Échantillonnages indépendants multiples comparés aux échantillons officiels de référence"]
    D -->|"Interrogation de progression via status_token uniquement"| E["Résumé structuré en terminal et rapport public masqué<br/>https://mozhenzhen.com/reports/..."]
```

---

## Aide-mémoire des commandes courantes

### 1. Lancer une vérification de modèles (`mzz verify`)

```bash
# Vérification standard : connectivité, conformité de l'interface, entrées masquées, filigrane invisible, respect des instructions système et vérification de l'identité du modèle
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# Bilan complet : ajoute la facturation du cache Prompt Cache, la longueur réelle du contexte, ainsi que des tests réels de multimodalité, d'appels d'outils et de compatibilité client
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# Teste aussi les paliers de contexte très long 400K / 1M et sort au format JSON (facile à intégrer dans des scripts ou la CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# Vérifie plusieurs modèles en même temps (séparés par des virgules) ; si --model est omis, liste d'abord les modèles vérifiables du point de terminaison pour sélection interactive
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# Lecture en un clic de la configuration locale (aperçu masqué avant envoi et attente de confirmation)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Comparaison multi-sites et rapports côte à côte (`mzz compare`)

```bash
# Comparaison directe de 2–3 rapports publics existants (ID de rapport ou URL complète acceptés)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# Teste le même modèle en parallèle chez deux fournisseurs API, puis affiche automatiquement un tableau comparatif terminal et un lien de comparaison côte à côte sur le web
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

Les rapports publics sont accessibles sans clé. Les sorties du terminal sont fictives.

```text
Report ID      | EXAMPLE-A                 | EXAMPLE-B
---------------+---------------------------+---------------------------
Provider       | RelayExampleA (default)   | RelayExampleB (discount)
Model          | Claude Sonnet 4.6         | Claude Sonnet 4.6
Verdict        | Identité concordante (98) | Identité concordante (96)
Protocol       | anthropic_messages        | chat_completions
Hidden Input   | Clean                     | +~3800t
Output Purity  | Clean                     | Clean
System Prompt  | Followed                  | Followed
Prompt Cache   | 96% (normal)              | 0% (attention)
Context Window | 200K Réussi               | 128K Réussi
Thinking/Sig   | Signature valide          | Signature valide
Vision / PDF   | -                         | -

Side-by-side web view: …
```

### 3. Lire n'importe quel rapport public dans le terminal (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>Déplier pour voir tous les paramètres de ligne de commande et variables d'environnement (conformes à <code>mzz --help</code>)</summary>

| Paramètre / variable d'environnement | Description |
| :--- | :--- |
| `--url <url>` | URL de base du fournisseur API (normalisation automatique des suffixes `/chat/completions`, `/messages`, `/models` ; l'endpoint `/responses` est conservé tel quel) |
| `--key <api-key>` | Clé API utilisée pour la vérification en cours (peut aussi être lue via le paramètre `--from-*`) |
| `--model <m1,m2>` | Codes de modèles à vérifier (séparés par des virgules) ; si omis, la liste des modèles vérifiables sous l'endpoint est d'abord interrogée |
| `--full` | Active le bilan complet (tests spécifiques supplémentaires de facturation du cache `usage_cache`, de longueur de contexte `context_truth` et de capacités `capability`) |
| `--extended-context` | Avec `--full`, teste en plus les paliers de contexte très long `400K` / `1M` |
| `--no-compat` | Ignore les tests de compatibilité d'intégration logicielle avec Claude Code / Codex / Gemini CLI, etc. |
| `--protocol <mode>` | Mode de protocole d'API : `auto` (par défaut) \| `responses` \| `chat_completions` |
| `--group <name>` | Annotation facultative du nom de groupe du fournisseur API |
| `--from-env` | Lecture depuis les variables d'environnement du Shell courant (identification dans l'ordre Anthropic / OpenAI / Gemini, ignore automatiquement les clés de type placeholder) |
| `--from-claude` | Lecture de l'endpoint, de la clé et du modèle par défaut depuis le fichier local `~/.claude/settings.json` |
| `--from-codex` | Lecture depuis le fichier local `~/.codex/config.toml` et les variables d'environnement `env_key` correspondantes (identification automatique de `wire_api = "responses"`) |
| `--from-gemini` | Lecture depuis le fichier local `~/.gemini/.env` et les variables d'environnement correspondantes |
| `--yes`, `-y` | Ignore la confirmation interactive `[y/N]` (pour les scripts ou la CI) |
| `--json` | Sortie des résultats au format JSON structuré dans `stdout` |
| `--site <url>` | Remplace l'adresse du site Mozhenzhen (par défaut `https://mozhenzhen.com`, également modifiable via les variables d'environnement `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Affiche l'aide complète de la commande |

</details>

---

## Sécurité, confidentialité et principes de vérification

- **Strictement isolé du MCP en lecture seule sans clé** : le MCP public de Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) reste 100 % sans clé et en lecture seule. Ce CLI est un client de vérification actif indépendant : il ne se connecte en HTTPS directement à `https://mozhenzhen.com/api/mzz/verification-jobs` que lorsque vous exécutez `mzz verify` ou `mzz compare` en ligne (si `--model` est omis, il appelle d'abord `/api/mzz/verification-models` pour récupérer la liste des modèles vérifiables sous cet endpoint).
- **Confirmation explicite de masquage et blocage hors TTY** : avec `--from-claude`, `--from-codex`, `--from-gemini` ou `--from-env`, le CLI ne lit que la source unique que vous avez explicitement désignée et filtre automatiquement les clés de type placeholder courantes ; avant l'envoi, il affiche dans `stderr` le domaine cible et un aperçu masqué de la clé (`sk-a****5678`). En terminal interactif, la confirmation `[y/N]` est requise ; en environnement non TTY, l'exécution est interrompue si `--yes` n'est pas explicitement fourni, afin d'éviter toute fuite accidentelle de clé.
- **Aucune écriture sur disque, rapports publics automatiquement masqués** : cet outil n'écrit jamais la clé API dans un fichier local ni dans un journal ; après la soumission d'une tâche, l'interrogation de progression ne transporte que le `status_token` de la session et ne renvoie plus la clé ; les rapports de vérification publics générés masquent automatiquement la clé API, le chemin de l'endpoint d'origine ainsi que le contenu brut des échantillons de conversation. Pour les fournisseurs API que vous connaissez peu, il reste recommandé d'utiliser une clé API de test dédiée ou à faible solde.
- **Principes de vérification rigoureux et objectifs** : la vérification repose sur un **échantillonnage indépendant multi-tours** comparé aux **échantillons de référence officiels** ; les conclusions distinguent strictement « identité concordante », « identité non concordante » et « indéterminé ». En cas de non-concordance d'identité, seules les conclusions publiques sont présentées telles quelles, sans supposition infondée sur le modèle sous-jacent, et aucune note de latence ou de stabilité du fournisseur API n'est publiée.

---
## Écosystème open source de Mozhenzhen

> **Données au · 2026-12-23** · [Tableaux mis à jour chaque jour](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| Dépôt / Point d'entrée | Positionnement | Cas d'usage |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Page d'accueil de la marque | Découvrir rapidement l'ensemble des capacités du site Mozhenzhen (couvrant `10,900+` fournisseurs API et `1,300+` fiches de modèles publiques) ainsi que le point d'entrée pour les partenariats open source |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Dépôt de données publiques de comparaison des prix, synchronisé quotidiennement | Consulter les tableaux de données sur `143` forfaits en vente, `124` quotas officiels gratuits, `103` relais gratuits et `30` crédits cloud pour startups sans prise de participation |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill et MCP officiels | Intégrer `22` outils de requête publique en lecture seule et sans clé pour Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/fr/verify)** | Vérification de modèles et comparaison de rapports en version web | Lancer une vérification de modèles dans le navigateur ou ouvrir la [comparaison de rapports côte à côte](https://mozhenzhen.com/fr/reports/compare) pour la partager avec votre équipe |

---

## Tests locaux et licence open source

```bash
npm test
```

- Consultez le [guide de contribution](../../CONTRIBUTING.md) ou soumettez des bugs et suggestions d'amélioration via le [modèle de retour de problème](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Ce dépôt est publié sous [MIT License](../../LICENSE).
