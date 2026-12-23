<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Herramienta de línea de comandos para verificación de modelos de IA y Proveedores API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Antes de comprar IA, consulta Mozhenzhen — Herramienta CLI sin dependencias para verificar modelos de IA y Proveedores API</h3>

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
  <a href="https://mozhenzhen.com/es">Sitio web mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">Perfil de GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Repositorio de datos públicos de comparación de precios</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill y MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI de verificación</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/es/verify)** es una herramienta oficial ligera y de código abierto para verificación desde la línea de comandos (comandos: `mzz` / `mozhenzhen`). Cero dependencias de terceros, basada en el módulo nativo `fetch` de Node.js ≥ 18; con un solo comando en la terminal puedes iniciar la verificación de modelos de Proveedores API de IA, ejecutar un diagnóstico completo y comparar informes de varios sitios en una misma pantalla.

> **Postura neutral**: gratuito para los usuarios · no vende servicios de IA · el ranking no se paga · fuentes verificables

> **Mozhenzhen no cobra por verificar. Las pruebas reales consumen cuota de API y tu proveedor puede cobrarte. Las pruebas completas y de contexto largo consumen más. Una comparación en vivo usa ambas cuentas.**
>
> Si no eliges modelo, confirma primero el envío de la clave para obtener la lista y luego la verificación. Intro cancela. Usa `--yes` solo para autorizar estos pasos de antemano.

---

## Por qué verificar desde la línea de comandos

| Cero dependencias externas, código fuente transparente | Detección automática de la configuración local | Confirmación explícita de desensibilización antes del envío | Diagnóstico completo y comparación en pantalla |
| :--- | :--- | :--- | :--- |
| No incorpora ningún paquete npm de terceros; utiliza únicamente la biblioteca estándar integrada de Node.js ≥ 18. Toda la lógica está claramente distribuida en `bin/` y `lib/`, y puede auditarse leyéndola directamente antes de su uso. | Permite leer bajo demanda las variables de entorno actuales, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) y Gemini CLI (`~/.gemini/.env`), filtrando automáticamente las claves de marcador de posición. | Antes del envío muestra en la terminal el dominio de destino y una vista previa desensibilizada (por ejemplo, `sk-a****5678`), esperando la confirmación `[y/N]`; en entornos no interactivos, si no se pasa `--yes`, se rechaza el envío directamente. | Admite comparación mediante múltiples rondas independientes de muestreo frente a muestras de referencia oficiales, detección de entradas ocultas y marcas de agua invisibles, medición de facturación por caché y longitud de contexto, comprobación de compatibilidad con herramientas de programación y comparación concurrente entre dos sitios. |

---

## Primeros pasos

> **Nota de instalación**: esta herramienta se distribuye directamente a través del repositorio de GitHub (cero dependencias externas); puedes instalarla y ejecutarla con cualquiera de las siguientes opciones.

### 1. Instalación (elige una, requiere Node.js ≥ 18)

```bash
# Método A: instalación global directa vía GitHub (recomendado, registra automáticamente los comandos mzz y mozhenzhen)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# Método B: clonar el código fuente y ejecutarlo directamente o enlazarlo localmente
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# Para usar directamente el comando global mzz
npm link
```

### 2. Iniciar la verificación y ejemplo de salida en terminal

```bash
# Lee la configuración local de Claude Code y realiza una revisión completa (antes de enviar muestra información enmascarada y espera confirmación)
mzz verify --from-claude --full
```

La salida de terminal es ilustrativa.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: Muestreo independiente (40%)
  claude-sonnet-4-6: Completado (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : Identidad coincide (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K Aprobado
Thinking : Firma correcta
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## Flujo de datos y límites de seguridad

```mermaid
flowchart LR
    A["Lectura de parámetros o configuración local<br/>--url/--key o --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Vista previa local enmascarada y confirmación<br/>muestra host y sk-a****5678, sin escribir en disco ni en registros"]
    B -->|"Conexión HTTPS directa tras confirmación del usuario [y/N]"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Motor de verificación de Mozhenzhen<br/>múltiples rondas de muestreo independiente comparadas con muestras oficiales de referencia"]
    D -->|"Solo consulta el progreso con status_token"| E["Resumen estructurado en terminal e informe público enmascarado<br/>https://mozhenzhen.com/reports/..."]
```

---

## Referencia rápida de comandos habituales

### 1. Iniciar verificación de modelos (`mzz verify`)

```bash
# Verificación estándar: conectividad, conformidad de interfaz, entradas ocultas, marcas de agua invisibles, cumplimiento de instrucciones del sistema y verificación de identidad del modelo
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# Revisión completa: añade facturación de caché de Prompt Cache, longitud real de contexto, pruebas reales de multimodal/herramientas y compatibilidad con clientes
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# Prueba adicional de ventanas de contexto ultralargas de 400K / 1M y salida en formato JSON (para integrar en scripts o CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# Verifica varios modelos a la vez (separados por comas); si omites --model, primero se listarán los modelos verificables del endpoint para selección interactiva
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# Lectura de la configuración local con un clic (antes de enviar, vista previa enmascarada y espera confirmación)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Comparación entre varios Proveedores API y contraste de informes en pantalla (`mzz compare`)

```bash
# Compara directamente 2–3 informes públicos existentes (admite ID de informe o URL completa del informe)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# Prueba el mismo modelo en dos Proveedores API en paralelo y, al finalizar, genera automáticamente una tabla comparativa en terminal y un enlace de comparación en pantalla web
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

Los informes públicos no requieren clave. La salida de terminal es ilustrativa.

```text
Report ID      | EXAMPLE-A               | EXAMPLE-B
---------------+-------------------------+--------------------------
Provider       | RelayExampleA (default) | RelayExampleB (discount)
Model          | Claude Sonnet 4.6       | Claude Sonnet 4.6
Verdict        | Identidad coincide (98) | Identidad coincide (96)
Protocol       | anthropic_messages      | chat_completions
Hidden Input   | Clean                   | +~3800t
Output Purity  | Clean                   | Clean
System Prompt  | Followed                | Followed
Prompt Cache   | 96% (normal)            | 0% (attention)
Context Window | 200K Aprobado           | 128K Aprobado
Thinking/Sig   | Firma correcta          | Firma correcta
Vision / PDF   | -                       | -

Side-by-side web view: …
```

### 3. Leer cualquier informe público en la terminal (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>Desplegar para ver todos los parámetros de línea de comandos y variables de entorno (coincide con <code>mzz --help</code>)</summary>

| Parámetro / Variable de entorno | Descripción |
| :--- | :--- |
| `--url <url>` | URL base del Proveedor API (normaliza automáticamente los sufijos `/chat/completions`, `/messages`, `/models`; el endpoint `/responses` se conserva sin cambios) |
| `--key <api-key>` | API Key utilizada para la verificación actual (también se puede leer mediante el parámetro `--from-*`) |
| `--model <m1,m2>` | Identificadores de modelo a verificar (separados por comas); si se omite, primero consulta la lista de modelos verificables del endpoint |
| `--full` | Activa el diagnóstico completo (añade pruebas específicas de facturación por caché `usage_cache`, longitud de contexto `context_truth` y capacidades `capability`) |
| `--extended-context` | Junto con `--full`, prueba además los niveles de contexto extendido `400K` / `1M` |
| `--no-compat` | Omite la comprobación de compatibilidad de integración con software como Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Modo de protocolo de la interfaz: `auto` (por defecto) \| `responses` \| `chat_completions` |
| `--group <name>` | Etiqueta opcional del nombre de grupo del Proveedor API |
| `--from-env` | Lee desde las variables de entorno del Shell actual (reconociendo en el orden Anthropic / OpenAI / Gemini, ignorando automáticamente claves de marcador de posición) |
| `--from-claude` | Lee el endpoint, la clave y el modelo predeterminado desde el archivo local `~/.claude/settings.json` |
| `--from-codex` | Lee desde el archivo local `~/.codex/config.toml` y las variables de entorno `env_key` correspondientes (reconociendo automáticamente `wire_api = "responses"`) |
| `--from-gemini` | Lee desde el archivo local `~/.gemini/.env` y las variables de entorno correspondientes |
| `--yes`, `-y` | Omite la confirmación interactiva `[y/N]` (para scripts o CI) |
| `--json` | Emite el resultado en formato JSON estructurado a `stdout` |
| `--site <url>` | Sobrescribe la dirección del sitio de Mozhenzhen (por defecto `https://mozhenzhen.com`; también puede sobrescribirse mediante las variables de entorno `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Muestra la información completa de ayuda del comando |

</details>

---

## Seguridad, privacidad y criterios de verificación

- **Estrictamente aislado del MCP de solo lectura sin clave**: el MCP público de Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) se mantiene 100 % sin clave y de solo lectura. Este CLI es un cliente independiente de verificación activa; solo cuando ejecutas `mzz verify` o la versión en línea `mzz compare`, se conecta directamente vía HTTPS a `https://mozhenzhen.com/api/mzz/verification-jobs` (si se omite `--model`, primero llama a `/api/mzz/verification-models` para obtener la lista de modelos verificables de dicho endpoint).
- **Confirmación explícita de desensibilización y bloqueo en entornos no TTY**: al usar `--from-claude`, `--from-codex`, `--from-gemini` o `--from-env`, el CLI solo lee la única fuente que especifiques explícitamente y filtra automáticamente los marcadores de posición de claves habituales; antes del envío muestra en `stderr` el dominio de destino y una vista previa desensibilizada de la clave (`sk-a****5678`). En terminales interactivas se requiere confirmar `[y/N]`; en entornos no TTY, si no se pasa explícitamente `--yes` se aborta directamente, evitando la filtración accidental de claves.
- **Sin escritura en disco y desensibilización automática en informes públicos**: esta herramienta no escribe la API Key en ningún archivo local ni registro. El sondeo de progreso tras enviar la tarea solo transporta el `status_token` de esa sesión y no reenvía la clave. Los informes de verificación públicos generados ocultan automáticamente la API Key, la ruta original del endpoint y el contenido original de las conversaciones de muestreo. Para Proveedores API desconocidos, se recomienda igualmente usar una API Key de bajo saldo o una API Key exclusiva para pruebas.
- **Criterios de verificación rigurosos y objetivos**: la verificación se basa en la comparación de **múltiples rondas independientes de muestreo** frente a **muestras de referencia oficiales**; las conclusiones distinguen estrictamente entre «identidad coincidente», «identidad no coincidente» e «inconcluso». Cuando se detecta una «identidad no coincidente», solo se presenta fielmente la conclusión pública, sin conjeturas infundadas sobre el modelo subyacente, y tampoco se publican puntuaciones de latencia o estabilidad del Proveedor API.

---
## Ecosistema open source de Mozhenzhen

> **Datos al · 2026-12-23** · [Tablas actualizadas a diario](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| Repositorio / Entrada | Propósito | Casos de uso |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Página principal de la marca | Conoce rápidamente todas las capacidades del sitio de Mozhenzhen (cubre `10,900+` Proveedores API y `1,300+` fichas públicas de modelos) y el punto de entrada para colaborar con socios open source |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Repositorio de datos públicos de comparación de precios con sincronización diaria | Consulta las tablas de datos de `143` planes a la venta, `124` cuotas oficiales gratuitas, `103` relays gratuitos y `30` créditos en la nube para startups sin participación accionaria |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill y MCP oficiales | Integra `22` herramientas de consulta pública de solo lectura y sin clave en Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/es/verify)** | Verificación de modelos y comparación de informes en la versión web | Inicia una verificación de modelos desde el navegador o abre la [comparación de informes en una misma pantalla](https://mozhenzhen.com/es/reports/compare) para compartirla con tu equipo |

---

## Pruebas locales y licencia open source

```bash
npm test
```

- Te invitamos a leer la [guía de contribución](../../CONTRIBUTING.md) o a enviar bugs y sugerencias de mejora mediante la [plantilla de reporte de problemas](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Este repositorio es open source bajo la [MIT License](../../LICENSE).
