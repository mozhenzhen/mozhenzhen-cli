<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Ferramenta CLI de verificação de modelos de IA e Provedores de API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Antes de comprar IA, consulte o Mozhenzhen — Ferramenta CLI sem dependências para verificação de modelos de IA e provedores de API</h3>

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
  <strong>Português</strong> ·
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
  <a href="https://mozhenzhen.com/pt">Site oficial mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">Página no GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Repositório público de dados de comparação</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill e MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI de verificação</strong></a>
</p>

---

Ferramenta de linha de comando oficial, leve e de código aberto do **[Mozhenzhen](https://mozhenzhen.com/pt/verify)** (comandos: `mzz` / `mozhenzhen`). Sem dependências de terceiros, baseada no `fetch` nativo do Node.js ≥ 18, permitindo iniciar a verificação de modelos de provedores de API de IA, diagnósticos completos e comparação lado a lado de relatórios no terminal com um único comando.

> **Posição neutra**: Gratuito para usuários · Não vende serviços de IA · Rankings não são pagos · Fontes verificáveis

---

## Por que verificar pela linha de comando

| Sem dependências externas, código-fonte transparente | Detecção automática de configuração local | Confirmação explícita com mascaramento antes do envio | Diagnóstico completo e comparação lado a lado |
| :--- | :--- | :--- | :--- |
| Não utiliza nenhum pacote npm de terceiros, apenas a biblioteca padrão integrada do Node.js ≥ 18; toda a lógica está claramente distribuída entre `bin/` e `lib/`, pronta para auditoria completa antes do uso. | Suporta leitura sob demanda das variáveis de ambiente atuais, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) e Gemini CLI (`~/.gemini/.env`), filtrando automaticamente chaves de exemplo. | Antes do envio, exibe o domínio de destino e uma prévia mascarada no terminal (como `sk-a****5678`), aguardando confirmação `[Y/n]`; em ambientes não interativos sem `--yes`, o envio é recusado imediatamente. | Suporta amostragem independente em múltiplas rodadas comparada a linhas de base de referência oficiais, verificação de entradas ocultas e marcas d'água invisíveis, testes práticos de cobrança de cache e tamanho de contexto, checagem de compatibilidade com ferramentas de programação e comparação simultânea entre dois provedores. |

---

## Primeiros passos

> **Nota de instalação**: Esta ferramenta é distribuída diretamente pelo repositório do GitHub (sem dependências externas) e pode ser instalada e executada por qualquer um dos métodos abaixo.

### 1. Instalação (escolha uma opção, requer Node.js ≥ 18)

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

### 2. Iniciando uma verificação e exemplo de saída no terminal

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

## Fluxo de dados e limites de segurança

```mermaid
flowchart LR
    A["Leitura local de parâmetros ou configuração<br/>--url/--key ou --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Prévia local mascarada e confirmação<br/>Exibe host e sk-a****5678, sem salvar em disco ou logs"]
    B -->|"Conexão direta HTTPS após confirmação [Y/n]"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>Chave enviada apenas nesta submissão de verificação"]
    C --> D["Motor de verificação Mozhenzhen<br/>Múltiplas amostragens independentes comparadas a referências oficiais"]
    D -->|"Consultar progresso apenas com status_token"| E["Resumo estruturado no terminal e relatório público mascarado<br/>https://mozhenzhen.com/reports/..."]
```

---

## Referência rápida de comandos

### 1. Iniciar verificação de modelo (`mzz verify`)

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

### 2. Comparação entre provedores e exibição de relatórios lado a lado (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

Exemplo de tabela comparativa no terminal:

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

### 3. Ler qualquer relatório público no terminal (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>Expandir para ver todos os parâmetros de linha de comando e variáveis de ambiente (alinhado com <code>mzz --help</code>)</summary>

| Parâmetro / Variável de ambiente | Descrição |
| :--- | :--- |
| `--url <url>` | Base URL do provedor de API (normaliza automaticamente sufixos `/chat/completions`, `/messages` e `/models`; endpoints `/responses` são preservados como estão) |
| `--key <api-key>` | API Key usada na verificação atual (também pode ser lida via parâmetro `--from-*`) |
| `--model <m1,m2>` | IDs dos modelos a verificar (separados por vírgula); quando omitido, consulta primeiro a lista de modelos verificáveis disponíveis no endpoint |
| `--full` | Ativa o diagnóstico completo (adiciona testes específicos de cobrança de cache `usage_cache`, tamanho de contexto `context_truth` e capacidades `capability`) |
| `--extended-context` | Usado em conjunto com `--full` para testar adicionalmente faixas de contexto ultralongo `400K` / `1M` |
| `--no-compat` | Ignora testes práticos de compatibilidade de integração com softwares como Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Modo de protocolo da interface: `auto` (padrão) \| `responses` \| `chat_completions` |
| `--group <name>` | Rótulo opcional de nome de grupo do provedor de API |
| `--from-env` | Lê das variáveis de ambiente do Shell atual (identifica na ordem Anthropic / OpenAI / Gemini, ignorando automaticamente chaves de exemplo) |
| `--from-claude` | Lê o endpoint, a chave e o modelo padrão do `~/.claude/settings.json` local |
| `--from-codex` | Lê do `~/.codex/config.toml` local e das variáveis de ambiente `env_key` correspondentes (identifica `wire_api = "responses"` automaticamente) |
| `--from-gemini` | Lê do `~/.gemini/.env` local e das variáveis de ambiente correspondentes |
| `--yes`, `-y` | Ignora a confirmação interativa `[Y/n]` (para scripts ou CI) |
| `--json` | Exibe os resultados em JSON estruturado no `stdout` |
| `--site <url>` | Sobrescreve o endereço do site Mozhenzhen (padrão `https://mozhenzhen.com`; também pode ser sobrescrito pelas variáveis de ambiente `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Exibe a ajuda completa dos comandos |

</details>

---

## Segurança, privacidade e critérios de verificação

- **Isolamento rigoroso do MCP somente leitura sem chave**: O MCP público do Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) permanece 100% sem chave e estritamente somente leitura. Esta CLI é um cliente independente de verificação ativa que conecta diretamente via HTTPS ao `https://mozhenzhen.com/api/mzz/verification-jobs` apenas quando você executa `mzz verify` ou `mzz compare` online (se `--model` for omitido, chama primeiro `/api/mzz/verification-models` para obter a lista de modelos verificáveis nesse endpoint).
- **Confirmação explícita com mascaramento e bloqueio em ambientes não TTY**: Ao usar `--from-claude`, `--from-codex`, `--from-gemini` ou `--from-env`, a CLI lê apenas a fonte única explicitamente especificada por você e filtra automaticamente chaves de exemplo comuns; antes do envio, exibe o domínio de destino e uma prévia mascarada da chave (`sk-a****5678`) em `stderr`, exigindo confirmação `[Y/n]` em terminais interativos e abortando imediatamente em ambientes não TTY se `--yes` não for passado explicitamente, evitando vazamentos acidentais de chave.
- **Sem gravação em disco e mascaramento automático em relatórios públicos**: Esta ferramenta não grava nenhuma API Key em arquivos locais ou logs; após o envio da tarefa, o polling de progresso envia apenas o `status_token` da execução atual, sem reenviar a chave; os relatórios públicos de verificação gerados ocultam automaticamente a API Key, o caminho original do endpoint e o conteúdo bruto das conversas amostradas. Para provedores de API desconhecidos, ainda recomendamos usar uma API Key com saldo baixo ou dedicada a testes.
- **Critérios de verificação rigorosos e objetivos**: A verificação baseia-se na comparação entre **amostragem independente em múltiplas rodadas** e **linhas de base de referência oficiais**; as conclusões distinguem estritamente entre "identidade compatível", "incompatibilidade de identidade" e "inconclusivo". Quando uma "incompatibilidade de identidade" é detectada, apenas a conclusão pública é apresentada de forma factual, sem especulações infundadas sobre o modelo subjacente e sem publicar pontuações de latência ou estabilidade do provedor de API.

---
## Ecossistema Open Source do Mozhenzhen

| Repositório / Ponto de acesso | Posicionamento | Casos de uso |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Página inicial da marca | Visão geral rápida dos recursos completos do Mozhenzhen (cobrindo `10,900+` provedores de API e `1,300+` perfis públicos de modelos) e ponto de acesso para parcerias open source |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Repositório de dados públicos de comparação de preços sincronizado diariamente | Consulte tabelas de dados com `141` planos à venda, `124` cotas gratuitas oficiais, `102` relays gratuitos e `30` créditos de nuvem para startups sem cessão de participação |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill e MCP oficiais | Conecte `22` ferramentas públicas de consulta somente leitura sem chave para Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/pt/verify)** | Verificação de modelos na web e comparação de relatórios | Inicie a verificação de modelos no navegador ou abra a [comparação de relatórios lado a lado](https://mozhenzhen.com/pt/reports/compare) para compartilhar com a equipe |

---

## Testes Locais e Licença Open Source

```bash
npm test
```

- Leia o [Guia de Contribuição](../../CONTRIBUTING.md) ou envie bugs e sugestões de melhoria pelo [Modelo de Relato de Problemas](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Este repositório é open source sob a [MIT License](../../LICENSE).
