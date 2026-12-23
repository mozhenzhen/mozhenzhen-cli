<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — инструмент командной строки для проверки AI-моделей и API-провайдеров" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Перед покупкой AI проверьте на Mozhenzhen — CLI-инструмент проверки моделей AI и API-провайдеров без зависимостей</h3>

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
  <a href="https://github.com/mozhenzhen">GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Публичный репозиторий данных сравнения тарифов</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill и MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI-инструмент проверки</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/ru/verify)** — официальный лёгкий открытый CLI-инструмент проверки (команды: `mzz` / `mozhenzhen`). Без сторонних зависимостей, на нативном `fetch` Node.js ≥ 18: одной командой в терминале можно запустить проверку моделей API-провайдера, полное тестирование и сравнение отчётов нескольких сайтов на одном экране.

> **Нейтральная позиция**: бесплатно для пользователей · не продаём AI-услуги · рейтинги без оплаты · источники проверяемы

> **Mozhenzhen не берёт плату за проверку. Реальные вызовы API расходуют квоту, и провайдер может списать деньги. Полная проверка и длинный контекст требуют больше токенов. Сравнение двух сервисов расходует обе квоты.**
>
> Если модель не выбрана, подтвердите отправку ключа для получения списка, а затем саму проверку. Enter отменяет действие. Используйте `--yes` только для предварительного согласия.

---

## Зачем проверять через CLI

| Без внешних зависимостей, прозрачный код | Автоопределение локальных конфигураций | Явное подтверждение после обезличивания | Полное тестирование и сравнение на одном экране |
| :--- | :--- | :--- | :--- |
| Не подключает сторонние npm-пакеты, использует только встроенную стандартную библиотеку Node.js ≥ 18; вся логика прозрачно разделена в `bin/` и `lib/` и доступна для аудита перед использованием. | Поддерживает чтение текущих переменных окружения, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) и Gemini CLI (`~/.gemini/.env`) по запросу, автоматически отфильтровывая ключи-заглушки. | Перед отправкой показывает в терминале целевой домен и обезличенный предпросмотр (например, `sk-a****5678`) и ждёт подтверждения `[y/N]`; в неинтерактивном окружении без флага `--yes` отправка сразу отклоняется. | Поддерживает многократную независимую выборку в сравнении с официальными эталонными образцами, скрытые входы и проверку на невидимые водяные знаки, тестирование кэш-биллинга и длины контекста, проверку совместимости с инструментами программирования и параллельное сравнение двух сайтов. |

---

## Быстрый старт

> **Примечание по установке**: инструмент распространяется напрямую через репозиторий GitHub (без внешних зависимостей); можно установить и запустить любым из способов ниже.

### 1. Установка (любой из вариантов, требуется Node.js ≥ 18)

```bash
# Способ A: глобальная установка напрямую через GitHub (рекомендуется, автоматически регистрирует команды mzz и mozhenzhen)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# Способ B: клонирование исходников для прямого запуска или локальной привязки
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# Для глобального использования команды mzz напрямую
npm link
```

### 2. Запуск проверки и пример вывода в терминале

```bash
# Прочитать локальную конфигурацию Claude Code и запустить полную проверку (перед отправкой показывает обезличенные данные и ждёт подтверждения)
mzz verify --from-claude --full
```

Вывод терминала приведён для примера.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: Независимая выборка (40%)
  claude-sonnet-4-6: Готово (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : Идентичность совпала (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K Пройдено
Thinking : Подпись корректна
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## Поток данных и границы безопасности

```mermaid
flowchart LR
    A["Чтение локальных параметров или конфигурации<br/>--url/--key или --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Локальный обезличенный предпросмотр и подтверждение<br/>Показывает host и sk-a****5678, без записи на диск и в логи"]
    B -->|"После подтверждения [y/N] — прямое HTTPS-подключение"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Движок проверки Mozhenzhen<br/>Многократная независимая выборка сравнивается с официальными эталонами"]
    D -->|"Опрос прогресса только по status_token"| E["Структурированная сводка в терминале и обезличенный публичный отчёт<br/>https://mozhenzhen.com/reports/..."]
```

---

## Краткий справочник команд

### 1. Запуск проверки моделей (`mzz verify`)

```bash
# Стандартная проверка: связность, соответствие спецификации API, скрытый ввод, невидимые водяные знаки, соблюдение системных инструкций и проверка идентичности модели
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# Полная проверка: дополнительно тарификация кэша Prompt Cache, реальная длина контекста, практические тесты мультимодальности/вызова инструментов и совместимости с клиентами
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# Дополнительно тестировать сверхдлинные контексты 400K / 1M и выводить в формате JSON (удобно для интеграции в скрипты или CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# Проверять несколько моделей одновременно (через запятую); если --model не указан, сначала будет показан список доступных для проверки моделей на эндпоинте для интерактивного выбора
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# Прочитать локальную конфигурацию одной командой (перед отправкой обезличенный предпросмотр и ожидание подтверждения)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Сравнение нескольких сайтов и отчётов на одном экране (`mzz compare`)

```bash
# Сравнить напрямую 2–3 существующих публичных отчёта (поддерживаются ID отчёта или полный URL отчёта)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# Параллельно проверить одну и ту же модель у двух API-провайдеров, после завершения автоматически вывести сравнительную таблицу в терминале и ссылку на веб-сравнение на одном экране
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

Для чтения публичных отчётов ключ не нужен. Вывод терминала приведён для примера.

```text
Report ID      | EXAMPLE-A                 | EXAMPLE-B
---------------+---------------------------+---------------------------
Provider       | RelayExampleA (default)   | RelayExampleB (discount)
Model          | Claude Sonnet 4.6         | Claude Sonnet 4.6
Verdict        | Идентичность совпала (98) | Идентичность совпала (96)
Protocol       | anthropic_messages        | chat_completions
Hidden Input   | Clean                     | +~3800t
Output Purity  | Clean                     | Clean
System Prompt  | Followed                  | Followed
Prompt Cache   | 96% (normal)              | 0% (attention)
Context Window | 200K Пройдено             | 128K Пройдено
Thinking/Sig   | Подпись корректна         | Подпись корректна
Vision / PDF   | -                         | -

Side-by-side web view: …
```

### 3. Чтение любого публичного отчёта в терминале (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>Показать все параметры командной строки и переменные окружения (совпадает с <code>mzz --help</code>)</summary>

| Параметр / переменная окружения | Описание |
| :--- | :--- |
| `--url <url>` | Base URL API-провайдера (автоматически нормализует суффиксы `/chat/completions`, `/messages`, `/models`; эндпоинт `/responses` сохраняется как есть) |
| `--key <api-key>` | API Key для текущей проверки (также можно задать через параметр `--from-*`) |
| `--model <m1,m2>` | Код модели для проверки (через запятую); если опущено, сначала запрашивается список доступных для проверки моделей на эндпоинте |
| `--full` | Включает полное тестирование (дополнительно проверка кэш-биллинга `usage_cache`, длины контекста `context_truth` и способностей `capability`) |
| `--extended-context` | Совместно с `--full` дополнительно проверяет сверхдлинные контекстные позиции `400K` / `1M` |
| `--no-compat` | Пропускает проверку совместимости с Claude Code / Codex / Gemini CLI и другим ПО |
| `--protocol <mode>` | Режим протокола API: `auto` (по умолчанию) \| `responses` \| `chat_completions` |
| `--group <name>` | Необязательная метка группы API-провайдера |
| `--from-env` | Читается из переменных окружения текущего Shell (определяется в порядке Anthropic / OpenAI / Gemini, ключи-заглушки автоматически игнорируются) |
| `--from-claude` | Читает эндпоинт, ключ и модель по умолчанию из локального `~/.claude/settings.json` |
| `--from-codex` | Читает из локального `~/.codex/config.toml` и соответствующих переменных окружения `env_key` (автоопределение `wire_api = "responses"`) |
| `--from-gemini` | Читает из локального `~/.gemini/.env` и соответствующих переменных окружения |
| `--yes`, `-y` | Пропускает интерактивное подтверждение `[y/N]` (для скриптов или CI) |
| `--json` | Выводит результат в структурированном формате JSON в `stdout` |
| `--site <url>` | Переопределяет адрес сайта Mozhenzhen (по умолчанию `https://mozhenzhen.com`, также можно переопределить через переменные окружения `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Выводит полную справку по командам |

</details>

---

## Безопасность, приватность и критерии проверки

- **Строго изолирован от MCP только для чтения без ключей**: публичный MCP Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) остаётся на 100% без ключей и только для чтения. Этот CLI — независимый активный клиент проверки, который только при запуске `mzz verify` или онлайн-версии `mzz compare` подключается напрямую по HTTPS к `https://mozhenzhen.com/api/mzz/verification-jobs` (если `--model` опущен, сначала вызывается `/api/mzz/verification-models` для получения списка доступных для проверки моделей на этом эндпоинте).
- **Явное обезличивание и блокировка вне TTY**: при использовании `--from-claude`, `--from-codex`, `--from-gemini` или `--from-env` CLI читает только указанный вами единственный источник и автоматически отфильтровывает типичные ключи-заглушки; перед отправкой в `stderr` показывает целевой домен и обезличенный предпросмотр ключа (`sk-a****5678`); в интерактивном терминале требуется подтверждение `[y/N]`, а в неинтерактивном (не TTY) окружении при отсутствии явно переданного `--yes` работа немедленно прерывается, предотвращая случайную утечку ключа.
- **Без записи на диск и автообезличивание публичных отчётов**: инструмент не записывает API Key ни в один локальный файл или лог; опрос прогресса после отправки задачи содержит только текущий `status_token` и не повторно отправляет ключ; созданные публичные отчёты проверки автоматически скрывают API Key, исходный путь эндпоинта и исходное содержимое диалогов выборки. Для незнакомых API-провайдеров всё же рекомендуется использовать ключ с низким балансом или специальный тестовый API Key.
- **Строгие и объективные критерии проверки**: проверка основана на **многократной независимой выборке** и сравнении с **официальными эталонными образцами**; выводы строго различают «идентичность совпадает», «несовпадение идентичности» и «невозможно определить»; при обнаружении «несовпадения идентичности» публикуется только достоверный публичный вывод без необоснованных предположений об исходной модели, а также не публикуются оценки задержки или стабильности API-провайдера.

---
## Открытая экосистема Mozhenzhen

> **Данные на · 2026-12-23** · [Ежедневно обновляемые таблицы](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| Репозиторий / точка входа | Назначение | Сценарии применения |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Главная страница бренда | Быстрое знакомство с возможностями всего сайта Mozhenzhen (охватывает `10,900+` API-провайдеров и `1,300+` публичных профиля моделей) и точка входа для сотрудничества с партнёрами по открытому коду |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Ежедневно синхронизируемый публичный репозиторий данных для сравнения цен | Просмотр `143` доступных тарифов, `124` официальных бесплатных квот, `103` бесплатных релеев и таблицы данных `30` облачных кредитов для стартапов без доли в капитале |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Официальный Agent Skill и MCP | Подключение `22` инструментов публичных запросов только для чтения без ключа для Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/ru/verify)** | Веб-версия проверки моделей и сравнения отчётов | Запуск проверки моделей в браузере или открытие [сравнения отчётов на одном экране](https://mozhenzhen.com/ru/reports/compare), чтобы поделиться с командой |

---

## Локальное тестирование и лицензия открытого кода

```bash
npm test
```

- Приглашаем ознакомиться с [руководством по внесению вклада](../../CONTRIBUTING.md) или отправить сообщение об ошибке и предложения по улучшению через [шаблон обратной связи](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Этот репозиторий распространяется под [MIT License](../../LICENSE).
