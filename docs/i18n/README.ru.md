<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — CLI-инструмент для проверки AI-моделей и API-провайдеров" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Перед покупкой AI проверьте на Mozhenzhen — CLI-инструмент проверки моделей ИИ и API-провайдеров без зависимостей</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <a href="../../README.md">简体中文</a> ·
  <a href="README.zh-hant.md">繁體中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.pt.md">Português</a> ·
  <strong>Русский</strong> ·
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
  <a href="https://mozhenzhen.com/ru">Сайт mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">Профиль GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Публичный репозиторий данных о тарифах</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill и MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI-инструмент проверки</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/ru/verify)** — официальный лёгкий открытый CLI-инструмент для проверки моделей (команда: `mzz` / `mozhenzhen`). Без сторонних зависимостей, на нативном модуле `fetch` Node.js ≥ 18: одной командой в терминале можно запустить проверку моделей у API-провайдера, полную диагностику и сравнение отчётов нескольких провайдеров на одном экране.

> **Нейтральная позиция**: бесплатно для пользователей · не продаём собственные AI-услуги · рейтинги не оплачиваются · источники проверяемы

---

## Зачем проверять через командную строку

| Без внешних зависимостей, прозрачный исходный код | Автоопределение локальных конфигураций | Явное подтверждение с маскированием перед отправкой | Полная диагностика и сравнение на одном экране |
| :--- | :--- | :--- | :--- |
| Не подключается ни один сторонний npm-пакет, используется только встроенная стандартная библиотека Node.js ≥ 18; вся логика наглядно распределена между `bin/` и `lib/` — перед использованием код можно прочитать и проверить целиком. | По необходимости считывает текущие переменные окружения, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) и Gemini CLI (`~/.gemini/.env`), автоматически отфильтровывая ключи-заглушки. | Перед отправкой в терминале отображает целевой домен и маскированный предпросмотр (например, `sk-a****5678`) и ждёт подтверждения `[Y/n]`; в неинтерактивной среде без переданного `--yes` отправка сразу отклоняется. | Поддерживает многораундовое независимое сэмплирование для сравнения с официальными эталонными образцами, проверку скрытых входов и невидимых водяных знаков, измерение биллинга кэша и длины контекста, проверку совместимости с инструментами разработки, а также параллельное сравнение двух провайдеров. |

---

## Быстрый старт

> **Об установке**: инструмент распространяется напрямую через репозиторий GitHub (без внешних зависимостей); установить и запустить можно любым из способов ниже.

### 1. Установка (любой из вариантов, требуется Node.js ≥ 18)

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

### 2. Запуск проверки и пример вывода в терминале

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

## Поток данных и границы безопасности

```mermaid
flowchart LR
    A["Локальное чтение параметров или конфигурации<br/>--url/--key или --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Локальный предпросмотр с маскированием и подтверждение<br/>Показ host и sk-a****5678, без записи на диск и в логи"]
    B -->|"Прямое HTTPS-подключение после подтверждения [Y/n]"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>Ключ передаётся только для текущей проверки"]
    C --> D["Движок проверки Mozhenzhen<br/>Многократная независимая выборка и сверка с эталоном"]
    D -->|"Опрос статуса только по status_token"| E["Структурированная сводка в терминале и обезличенный публичный отчёт<br/>https://mozhenzhen.com/reports/..."]
```

---

## Краткий справочник команд

### 1. Запуск проверки модели (`mzz verify`)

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

### 2. Сравнение нескольких провайдеров и отчётов на одном экране (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

Пример сравнительной таблицы в терминале:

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

### 3. Чтение любого публичного отчёта в терминале (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>Развернуть все параметры командной строки и переменные окружения (соответствует <code>mzz --help</code>)</summary>

| Параметр / переменная окружения | Описание |
| :--- | :--- |
| `--url <url>` | Base URL API-провайдера (автоматически нормализуются суффиксы `/chat/completions`, `/messages`, `/models`; эндпоинт `/responses` сохраняется как есть) |
| `--key <api-key>` | API Key для текущей проверки (также можно передать через параметр `--from-*`) |
| `--model <m1,m2>` | Кодовые имена моделей для проверки (через запятую); если опущено, сначала запрашивается список доступных для проверки моделей у эндпоинта |
| `--full` | Включает полную диагностику (дополнительные тесты биллинга кэша `usage_cache`, длины контекста `context_truth` и возможностей `capability`) |
| `--extended-context` | Вместе с `--full` дополнительно проверяет диапазоны сверхдлинного контекста `400K` / `1M` |
| `--no-compat` | Пропускает проверку совместимости с Claude Code / Codex / Gemini CLI и другим софтом |
| `--protocol <mode>` | Режим протокола API: `auto` (по умолчанию) \| `responses` \| `chat_completions` |
| `--group <name>` | Необязательная метка группы API-провайдера |
| `--from-env` | Читает из переменных окружения текущего Shell (по порядку Anthropic / OpenAI / Gemini, ключи-заглушки игнорируются автоматически) |
| `--from-claude` | Читает эндпоинт, ключ и модель по умолчанию из локального `~/.claude/settings.json` |
| `--from-codex` | Читает из локального `~/.codex/config.toml` и соответствующих переменных окружения `env_key` (автоопределение `wire_api = "responses"`) |
| `--from-gemini` | Читает из локального `~/.gemini/.env` и соответствующих переменных окружения |
| `--yes`, `-y` | Пропускает интерактивное подтверждение `[Y/n]` (для скриптов или CI) |
| `--json` | Выводит результат в структурированном формате JSON в `stdout` |
| `--site <url>` | Переопределяет адрес сайта Mozhenzhen (по умолчанию `https://mozhenzhen.com`, также можно переопределить через переменные окружения `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Выводит полную справку по командам |

</details>

---

## Безопасность, конфиденциальность и критерии проверки

- **Строгая изоляция от MCP без ключей и только для чтения**: публичный MCP Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) остаётся на 100% без ключей и только для чтения. Данный CLI — независимый активный клиент проверки; только при запуске `mzz verify` или онлайн-версии `mzz compare` он напрямую по HTTPS обращается к `https://mozhenzhen.com/api/mzz/verification-jobs` (если `--model` опущен, сначала вызывается `/api/mzz/verification-models` для получения списка доступных для проверки моделей у этого эндпоинта).
- **Явное подтверждение с маскированием и блокировка вне TTY**: при использовании `--from-claude`, `--from-codex`, `--from-gemini` или `--from-env` CLI читает только явно указанный вами единственный источник и автоматически отфильтровывает типичные ключи-заглушки; перед отправкой в `stderr` отображается целевой домен и маскированный предпросмотр ключа (`sk-a****5678`), в интерактивном терминале требуется подтверждение `[Y/n]`, а в не-TTY окружении без явной передачи `--yes` выполнение сразу прерывается, чтобы предотвратить случайную утечку ключа.
- **Без записи на диск, автоматическое маскирование публичных отчётов**: инструмент не записывает API Key ни в один локальный файл или лог; после отправки задачи опрос прогресса несёт только текущий `status_token` и не отправляет ключ повторно; в сгенерированных публичных отчётах о проверке автоматически скрываются API Key, исходные пути эндпоинтов и исходное содержимое сэмплированных диалогов. Для незнакомых API-провайдеров по-прежнему рекомендуется использовать ключ с низким балансом или отдельный тестовый API Key.
- **Строгие и объективные критерии проверки**: проверка основана на **многораундовом независимом сэмплировании** и сравнении с **официальными эталонными образцами**; выводы строго разделяют «идентичность совпадает», «несовпадение идентичности» и «невозможно определить»; при обнаружении «несовпадения идентичности» лишь добросовестно представляется публичный вывод — без необоснованных догадок о базовой модели, а также без публикации оценок задержки или стабильности API-провайдера.

---
## Открытая экосистема Mozhenzhen

| Репозиторий / Точка входа | Назначение | Сценарии использования |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Главная страница бренда | Быстрый обзор всех возможностей Mozhenzhen (охватывает `10,900+` API-провайдеров и `1,300+` публичных профилей моделей) и вход для open-source партнёрства |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Публичный репозиторий данных сравнения цен с ежедневной синхронизацией | Просмотр таблиц данных: `141` активных тарифов, `124` официальных бесплатных квот, `102` бесплатных релеев и `30` облачных грантов для стартапов без доли в капитале |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Официальный Agent Skill и MCP | Подключение `22` публичных инструментов для запросов только на чтение без API-ключа для Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/ru/verify)** | Веб-версия проверки моделей и сравнение отчётов | Запуск проверки моделей в браузере или открытие [сравнения отчётов на одном экране](https://mozhenzhen.com/ru/reports/compare) для совместного доступа с командой |

---

## Локальное тестирование и лицензия

```bash
npm test
```

- Ознакомьтесь с [руководством по участию](../../CONTRIBUTING.md) или отправьте сообщение об ошибке и предложения по улучшению через [шаблон обратной связи](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Этот репозиторий распространяется с открытым исходным кодом под лицензией [MIT License](../../LICENSE).
