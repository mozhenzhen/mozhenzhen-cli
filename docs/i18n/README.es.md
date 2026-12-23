<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Herramienta CLI de verificación de modelos de IA y Proveedores API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Antes de comprar IA, consulta Mozhenzhen — Herramienta CLI sin dependencias para verificación de modelos de IA y proveedores API</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <a href="../../README.md">简体中文</a> ·
  <a href="README.zh-hant.md">繁體中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <strong>Español</strong> ·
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
  <a href="https://mozhenzhen.com/es">Sitio oficial mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">Página de GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Repositorio público de datos de comparación</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill y MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI de verificación</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/es/verify)**: herramienta oficial ligera y de código abierto en línea de comandos para verificación (comandos: `mzz` / `mozhenzhen`). Sin dependencias de terceros, basada en `fetch` nativo de Node.js ≥ 18; con un solo comando en la terminal puedes iniciar la verificación de modelos de proveedores API de IA, realizar un diagnóstico integral y comparar reportes de múltiples proveedores en una misma pantalla.

> **Postura neutral**: Gratis para los usuarios · No vende servicios de IA · Sin pagos por posicionamiento · Fuentes verificables

---

## Por qué usar la CLI de verificación

| Sin dependencias externas, código transparente | Detección automática de configuración local | Confirmación explícita con enmascarado antes del envío | Diagnóstico integral y comparación en pantalla |
| :--- | :--- | :--- | :--- |
| No introduce ningún paquete npm de terceros y utiliza únicamente las bibliotecas estándar integradas de Node.js ≥ 18; toda la lógica está claramente distribuida en `bin/` y `lib/`, por lo que puedes revisarla y auditarla antes de usarla. | Permite leer bajo demanda las variables de entorno actuales, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) y Gemini CLI (`~/.gemini/.env`), filtrando automáticamente claves de marcador de posición. | Antes de enviar, muestra en la terminal el dominio de destino y una vista previa enmascarada (como `sk-a****5678`) esperando confirmación `[Y/n]`; en entornos no interactivos sin `--yes`, rechaza el envío directamente. | Admite muestreo independiente en múltiples rondas frente a muestras de referencia oficiales, detección de entradas ocultas y marcas de agua invisibles, pruebas de facturación por caché y longitud de contexto, verificación de compatibilidad con herramientas de programación y comparación concurrente entre dos proveedores. |

---

## Inicio en un paso

> **Nota de instalación**: Esta herramienta se distribuye directamente a través del repositorio de GitHub (sin dependencias externas); puedes instalarla y ejecutarla directamente con cualquiera de los siguientes métodos.

### 1. Instalación (elige una opción, requiere Node.js ≥ 18)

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

### 2. Iniciar verificación y ejemplo de salida en terminal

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

## Flujo de datos y límites de seguridad

```mermaid
flowchart LR
    A["Lectura local de parámetros o configuración<br/>--url/--key o --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Vista previa local enmascarada y confirmación<br/>Muestra host y sk-a****5678, sin guardar en disco ni en logs"]
    B -->|"Conexión HTTPS directa tras confirmación [Y/n]"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>Envía la clave solo para esta verificación"]
    C --> D["Motor de verificación Mozhenzhen<br/>Muestreo independiente en múltiples rondas frente a muestras oficiales"]
    D -->|"Consulta el progreso solo con status_token"| E["Resumen estructurado en terminal e informe público enmascarado<br/>https://mozhenzhen.com/reports/..."]
```

---

## Referencia rápida de comandos frecuentes

### 1. Iniciar verificación de modelo (`mzz verify`)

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

### 2. Comparación entre múltiples proveedores y reportes en pantalla (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

Ejemplo de tabla comparativa en terminal:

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

### 3. Leer cualquier reporte público en la terminal (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>Expandir para ver todos los parámetros CLI y variables de entorno (coherente con <code>mzz --help</code>)</summary>

| Parámetro / Variable de entorno | Descripción |
| :--- | :--- |
| `--url <url>` | Base URL del proveedor API (normaliza automáticamente los sufijos `/chat/completions`, `/messages` y `/models`; el endpoint `/responses` se conserva tal cual) |
| `--key <api-key>` | API Key utilizada para la verificación actual (también puede leerse mediante el parámetro `--from-*`) |
| `--model <m1,m2>` | IDs de los modelos a verificar (separados por comas); si se omite, consulta primero la lista de modelos verificables del endpoint |
| `--full` | Activa el diagnóstico integral (añade pruebas específicas de facturación por caché `usage_cache`, longitud de contexto `context_truth` y capacidades `capability`) |
| `--extended-context` | Junto con `--full`, añade pruebas para niveles de contexto ultralargo `400K` / `1M` |
| `--no-compat` | Omite las pruebas prácticas de compatibilidad de integración con software como Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Modo de protocolo de interfaz: `auto` (predeterminado) \| `responses` \| `chat_completions` |
| `--group <name>` | Etiqueta opcional del nombre de grupo del proveedor API |
| `--from-env` | Lee desde las variables de entorno del Shell actual (detecta en orden Anthropic / OpenAI / Gemini e ignora automáticamente claves de marcador de posición) |
| `--from-claude` | Lee endpoint, clave y modelo predeterminado desde el archivo local `~/.claude/settings.json` |
| `--from-codex` | Lee desde el archivo local `~/.codex/config.toml` y la variable de entorno `env_key` correspondiente (detecta automáticamente `wire_api = "responses"`) |
| `--from-gemini` | Lee desde el archivo local `~/.gemini/.env` y las variables de entorno correspondientes |
| `--yes`, `-y` | Omite la confirmación interactiva `[Y/n]` (para scripts o CI) |
| `--json` | Imprime el resultado en formato JSON estructurado en `stdout` |
| `--site <url>` | Sobrescribe la dirección del sitio de Mozhenzhen (predeterminado `https://mozhenzhen.com`; también puede sobrescribirse mediante las variables de entorno `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Imprime la información completa de ayuda del comando |

</details>

---

## Seguridad, privacidad y criterios de verificación

- **Aislamiento estricto respecto al MCP de solo lectura sin clave**: El MCP público de Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) permanece 100 % sin clave y de solo lectura. Esta CLI es un cliente independiente de verificación activa que solo se conecta directamente por HTTPS a `https://mozhenzhen.com/api/mzz/verification-jobs` cuando ejecutas `mzz verify` o `mzz compare` en línea (si se omite `--model`, primero invoca `/api/mzz/verification-models` para obtener la lista de modelos verificables de ese endpoint).
- **Confirmación explícita con enmascarado y bloqueo sin TTY**: Al usar `--from-claude`, `--from-codex`, `--from-gemini` o `--from-env`, la CLI lee únicamente la fuente única que hayas especificado explícitamente y filtra de forma automática las claves de marcador de posición comunes; antes del envío muestra en `stderr` el dominio de destino y una vista previa enmascarada de la clave (`sk-a****5678`), las terminales interactivas requieren confirmar `[Y/n]`, y en entornos sin TTY se cancela directamente si no se pasa explícitamente `--yes`, evitando envíos accidentales de claves.
- **Sin almacenamiento en disco y enmascarado automático en reportes públicos**: Esta herramienta no escribe la API Key en ningún archivo ni registro local; el sondeo de progreso tras enviar la tarea solo transporta el `status_token` de esa ejecución sin reenviar la clave; el reporte público de verificación generado oculta automáticamente la API Key, la ruta original del endpoint y el contenido original de las conversaciones muestreadas. Para proveedores API poco conocidos, se recomienda igualmente utilizar una API Key de bajo saldo o dedicada para pruebas.
- **Criterios de verificación rigurosos y objetivos**: La verificación se basa en **muestreo independiente en múltiples rondas** comparado con **muestras de referencia oficiales**; las conclusiones distinguen estrictamente entre «identidad consistente», «discrepancia de identidad» y «no concluyente». Cuando se detecta una «discrepancia de identidad», solo se presenta objetivamente la conclusión pública, sin conjeturas infundadas sobre el modelo subyacente y sin publicar puntuaciones de latencia ni de estabilidad del proveedor API.

---
## Ecosistema de código abierto de Mozhenzhen

| Repositorio / Acceso | Enfoque | Casos de uso |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Página principal de la marca | Conoce rápidamente las capacidades completas de Mozhenzhen (que cubren `10,900+` proveedores API y `1,300+` perfiles públicos de modelos) y el acceso de colaboración para socios de código abierto |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Repositorio de datos públicos de comparación de precios sincronizado diariamente | Consulta las tablas de datos de `141` planes disponibles, `124` cuotas gratuitas oficiales, `102` relays gratuitos y `30` créditos en la nube para startups sin cesión de capital |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill y MCP oficiales | Conecta `22` herramientas de consulta pública de solo lectura y sin clave para Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/es/verify)** | Verificación de modelos en web y comparación de informes | Inicia una verificación de modelos en el navegador o abre la [comparación de informes en paralelo](https://mozhenzhen.com/es/reports/compare) para compartirla con tu equipo |

---

## Pruebas locales y licencia de código abierto

```bash
npm test
```

- Te invitamos a leer la [Guía de contribución](../../CONTRIBUTING.md) o enviar reportes de errores y sugerencias de mejora mediante la [plantilla de reporte de incidencias](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Este repositorio es de código abierto bajo la licencia [MIT License](../../LICENSE).
