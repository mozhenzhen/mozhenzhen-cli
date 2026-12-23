<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Ferramenta de linha de comando para verificação de modelos de IA e provedores de API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Antes de comprar IA, consulte o Mozhenzhen — ferramenta de linha de comando sem dependências para verificação de modelos de IA e provedores de API</h3>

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

**[Mozhenzhen](https://mozhenzhen.com/pt/verify)** é a ferramenta oficial leve e de código aberto de linha de comando para verificação (comandos: `mzz` / `mozhenzhen`). Sem dependências de terceiros, baseada no `fetch` nativo do Node.js ≥ 18, permite, em uma única linha de comando no terminal, iniciar a verificação de modelos de provedores de API, executar uma inspeção completa e comparar relatórios de vários provedores na mesma tela.

> **Posição neutra**: gratuito para usuários · não vende serviços de IA · rankings sem pagamento · fontes verificáveis

> **A Mozhenzhen não cobra pela verificação. Chamadas reais consomem a cota da API e podem gerar cobranças do provedor. Testes completos e de contexto longo consomem mais. A comparação ao vivo usa as duas contas.**
>
> Sem um modelo selecionado, confirme o envio da chave para listar modelos e depois a verificação. Enter cancela. Use `--yes` apenas para autorizar essas etapas antecipadamente.

---

## Por que verificar pela linha de comando

| Sem dependências externas, código-fonte transparente | Reconhecimento automático da configuração local | Confirmação explícita de desidentificação antes do envio | Inspeção completa e comparação lado a lado |
| :--- | :--- | :--- | :--- |
| Não importa nenhum pacote npm de terceiros, usa apenas a biblioteca padrão nativa do Node.js ≥ 18, com toda a lógica claramente distribuída em `bin/` e `lib/`, permitindo leitura e auditoria completas antes do uso. | Suporta a leitura sob demanda das variáveis de ambiente atuais, do Claude Code (`~/.claude/settings.json`), do Codex (`~/.codex/config.toml`) e do Gemini CLI (`~/.gemini/.env`), filtrando automaticamente chaves de espaço reservado. | Antes do envio, exibe no terminal o domínio de destino e uma prévia desidentificada (ex.: `sk-a****5678`), aguardando confirmação por `[y/N]`; em ambientes não interativos, recusa o envio caso `--yes` não seja informado. | Suporta amostragem independente em múltiplas rodadas comparada a amostras de referência oficiais, detecção de entradas ocultas e marcas d'água invisíveis, medição real de cobrança de cache e comprimento de contexto, detecção de compatibilidade com ferramentas de programação e comparação simultânea entre dois provedores. |

---

## Começando em um passo

> **Nota de instalação**: esta ferramenta é distribuída diretamente pelo repositório do GitHub (sem dependências externas) e pode ser instalada e executada por qualquer um dos métodos abaixo.

### 1. Instalação (escolha um, requer Node.js ≥ 18)

```bash
# Método A: instalação global direta via GitHub (recomendado, registra automaticamente os comandos mzz e mozhenzhen)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# Método B: clonar o código-fonte para executar diretamente ou criar link local
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# Se precisar usar o comando mzz diretamente de forma global
npm link
```

### 2. Iniciar uma verificação e exemplo de saída no terminal

```bash
# Lê a configuração local do Claude Code e inicia a verificação completa (antes do envio, exibe informações mascaradas e aguarda confirmação)
mzz verify --from-claude --full
```

As saídas do terminal são ilustrativas.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: Amostragem independente (40%)
  claude-sonnet-4-6: Concluído (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : Identidade consistente (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K Aprovado
Thinking : Assinatura OK
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## Fluxo de dados e limites de segurança

```mermaid
flowchart LR
    A["Leitura de parâmetros ou configuração local<br/>--url/--key ou --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Pré-visualização mascarada local e confirmação<br/>Exibe host e sk-a****5678, sem gravar em disco e sem escrever logs"]
    B -->|"Após confirmação do usuário [y/N], conexão HTTPS direta"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Mecanismo de verificação do Mozhenzhen<br/>Amostragem independente em várias rodadas comparada às amostras oficiais de referência"]
    D -->|"Consulta o progresso apenas com status_token"| E["Resumo estruturado no terminal e relatório público mascarado<br/>https://mozhenzhen.com/reports/..."]
```

---

## Referência rápida de comandos

### 1. Iniciar verificação de modelos (`mzz verify`)

```bash
# Verificação padrão: conectividade, conformidade da interface, entradas ocultas, marca d'água invisível, aderência a instruções do sistema e verificação de identidade do modelo
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# Verificação completa: adiciona testes de cobrança de cache do Prompt Cache, comprimento real de contexto, uso multimodal/chamada de ferramentas e compatibilidade com cliente
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# Testa também faixas de contexto ultra longo de 400K / 1M e gera saída em formato JSON (facilita integração com scripts ou CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# Verifica vários modelos ao mesmo tempo (separados por vírgula); se --model for omitido, primeiro lista os modelos verificáveis no endpoint para seleção interativa
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# Lê a configuração local com um clique (pré-visualização mascarada e confirmação antes do envio)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Comparação entre vários provedores e relatórios lado a lado (`mzz compare`)

```bash
# Compara diretamente 2–3 relatórios públicos existentes (aceita ID do relatório ou URL completa do relatório)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# Testa o mesmo modelo em dois provedores de API em paralelo e, ao final, gera automaticamente uma tabela comparativa no terminal e um link de comparação lado a lado na web
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

Relatórios públicos dispensam chave. As saídas do terminal são ilustrativas.

```text
Report ID      | EXAMPLE-A                   | EXAMPLE-B
---------------+-----------------------------+-----------------------------
Provider       | RelayExampleA (default)     | RelayExampleB (discount)
Model          | Claude Sonnet 4.6           | Claude Sonnet 4.6
Verdict        | Identidade consistente (98) | Identidade consistente (96)
Protocol       | anthropic_messages          | chat_completions
Hidden Input   | Clean                       | +~3800t
Output Purity  | Clean                       | Clean
System Prompt  | Followed                    | Followed
Prompt Cache   | 96% (normal)                | 0% (attention)
Context Window | 200K Aprovado               | 128K Aprovado
Thinking/Sig   | Assinatura OK               | Assinatura OK
Vision / PDF   | -                           | -

Side-by-side web view: …
```

### 3. Ler qualquer relatório público no terminal (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>Expandir para ver todos os parâmetros de linha de comando e variáveis de ambiente (em conformidade com <code>mzz --help</code>)</summary>

| Parâmetro / Variável de ambiente | Descrição |
| :--- | :--- |
| `--url <url>` | Base URL do provedor de API (normaliza automaticamente os sufixos `/chat/completions`, `/messages`, `/models`; o endpoint `/responses` é mantido como está) |
| `--key <api-key>` | API Key usada na verificação atual (também pode ser lida pelo parâmetro `--from-*`) |
| `--model <m1,m2>` | Códigos de modelo a verificar (separados por vírgula); se omitido, primeiro consulta a lista de modelos verificáveis do endpoint |
| `--full` | Ativa a inspeção completa (adiciona testes específicos de cobrança de cache `usage_cache`, comprimento de contexto `context_truth` e capacidade `capability`) |
| `--extended-context` | Em conjunto com `--full`, testa faixas de contexto muito longas `400K` / `1M` |
| `--no-compat` | Pula os testes reais de compatibilidade de integração com software como Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Modo de protocolo da interface: `auto` (padrão) \| `responses` \| `chat_completions` |
| `--group <name>` | Rótulo opcional do nome do grupo do provedor de API |
| `--from-env` | Lê das variáveis de ambiente do Shell atual (identificadas na ordem Anthropic / OpenAI / Gemini, ignorando automaticamente chaves de espaço reservado) |
| `--from-claude` | Lê endpoint, chave e modelo padrão do `~/.claude/settings.json` local |
| `--from-codex` | Lê do `~/.codex/config.toml` local e da variável de ambiente `env_key` correspondente (identifica automaticamente `wire_api = "responses"`) |
| `--from-gemini` | Lê do `~/.gemini/.env` local e da variável de ambiente correspondente |
| `--yes`, `-y` | Pula a confirmação interativa `[y/N]` (para scripts ou CI) |
| `--json` | Gera a saída dos resultados em JSON estruturado para `stdout` |
| `--site <url>` | Sobrescreve o endereço do site do Mozhenzhen (padrão `https://mozhenzhen.com`, também pode ser sobrescrito pelas variáveis de ambiente `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Exibe a ajuda completa do comando |

</details>

---

## Segurança, privacidade e critérios de verificação

- **Estritamente isolado do MCP somente leitura sem chave**: o MCP público do Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) permanece 100% sem chave e somente leitura. Esta CLI é um cliente independente de verificação ativa e, somente quando você executa `mzz verify` ou o `mzz compare` online, conecta-se diretamente via HTTPS a `https://mozhenzhen.com/api/mzz/verification-jobs` (se `--model` for omitido, primeiro chama `/api/mzz/verification-models` para obter a lista de modelos verificáveis daquele endpoint).
- **Confirmação explícita de desidentificação e bloqueio fora de TTY**: ao usar `--from-claude`, `--from-codex`, `--from-gemini` ou `--from-env`, a CLI lê apenas a fonte única que você especificou explicitamente e filtra automaticamente chaves de espaço reservado comuns; antes do envio, exibe em `stderr` o domínio de destino e uma prévia da chave desidentificada (`sk-a****5678`), exigindo confirmação `[y/N]` no terminal interativo; em ambientes não TTY, se `--yes` não for explicitamente informado, a operação é abortada para evitar o envio acidental da chave.
- **Sem gravação em disco, relatórios públicos desidentificados automaticamente**: a ferramenta não grava a API Key em nenhum arquivo local ou log; o polling de progresso após o envio da tarefa carrega apenas o `status_token` daquela execução e não reenvia a chave; os relatórios públicos de verificação gerados ocultam automaticamente a API Key, o caminho do endpoint original e o conteúdo original da conversa de amostragem. Para provedores de API desconhecidos, ainda recomendamos usar uma API Key de teste ou com saldo baixo.
- **Critérios de verificação rigorosos e objetivos**: a verificação baseia-se em **amostragem independente em múltiplas rodadas** comparada a **amostras de referência oficiais**; as conclusões distinguem rigorosamente entre "identidade consistente", "identidade divergente" e "inconclusivo"; ao detectar "identidade divergente", apresenta apenas a conclusão pública de forma fiel, sem especulações infundadas sobre o modelo subjacente, e tampouco divulga pontuações de latência ou estabilidade do provedor de API.

---
## Ecossistema open source do Mozhenzhen

> **Dados de · 2026-12-23** · [Tabelas atualizadas diariamente](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| Repositório / entrada | Posicionamento | Cenário de uso |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Página principal da marca | Conheça rapidamente todos os recursos do Mozhenzhen (cobrindo `10,900+` Provedores de API e `1,300+` perfis públicos de modelos) e o canal de cooperação com parceiros open source |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Repositório de dados públicos de comparação de preços sincronizado diariamente | Consulte as tabelas de dados de `143` planos à venda, `124` cotas gratuitas oficiais, `103` relays gratuitos e `30` cotas de nuvem para startups sem participação acionária |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill e MCP oficiais | Integre ao Claude Code / Cursor / Codex / OpenClaw `22` ferramentas públicas de consulta somente leitura sem chave |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/pt/verify)** | Verificação de modelos e comparação de relatórios via web | Inicie a verificação de modelos no navegador ou abra a [comparação de relatórios na mesma tela](https://mozhenzhen.com/pt/reports/compare) para compartilhar com a equipe |

---

## Testes locais e licença open source

```bash
npm test
```

- Consulte o [guia de contribuição](../../CONTRIBUTING.md) ou envie bugs e sugestões de melhoria pelo [modelo de feedback de problemas](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Este repositório é open source sob a [MIT License](../../LICENSE).
