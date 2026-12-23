<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — AI 모델 및 중계 제공업체 CLI 검증 도구" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">AI 구매 전, 먼저 Mozhenzhen에서 확인하세요 — 무의존성 CLI AI 모델 및 중계 제공업체 검증 도구</h3>

<!-- mzz:lang-switcher:start -->
<p align="center">
  <a href="../../README.md">简体中文</a> ·
  <a href="README.zh-hant.md">繁體中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <strong>한국어</strong> ·
  <a href="README.es.md">Español</a> ·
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
  <a href="https://mozhenzhen.com/ko">공식 웹사이트 mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">GitHub 홈</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">공개 가격 비교 데이터 저장소</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill 및 MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>명령줄 검증 CLI</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/ko/verify)** 공식 경량 오픈소스 명령줄 검증 도구(명령어: `mzz` / `mozhenzhen`)입니다. 서드파티 의존성 없이 Node.js ≥ 18 네이티브 `fetch` 기반으로 동작하며, 터미널에서 한 줄의 명령어로 AI 중계 제공업체 모델 검증, 종합 점검 및 다중 제공업체 리포트 동시 비교를 실행할 수 있습니다.

> **중립적 입장**: 사용자 무료 · 자체 AI 서비스 미판매 · 순위 대가 미수취 · 출처 검증 가능

---

## 명령줄 검증을 사용하는 이유

| 외부 의존성 제로, 투명한 소스 코드 | 로컬 설정 자동 인식 | 전송 전 명시적 마스킹 확인 | 종합 점검 및 동시 비교 |
| :--- | :--- | :--- | :--- |
| 서드파티 npm 패키지를 전혀 도입하지 않고 Node.js ≥ 18 내장 표준 라이브러리만 사용하며, 모든 로직이 `bin/`와 `lib/`에 명확히 분리되어 있어 사용 전 직접 전체 코드를 감사할 수 있습니다. | 현재 환경 변수, Claude Code(`~/.claude/settings.json`), Codex(`~/.codex/config.toml`), Gemini CLI(`~/.gemini/.env`)를 필요에 따라 읽어 들이고 플레이스홀더 키를 자동으로 필터링합니다. | 전송 전 터미널에 대상 도메인과 마스킹된 미리보기(예: `sk-a****5678`)를 먼저 표시하고 `[Y/n]` 확인을 기다리며, 비대화형 환경에서 `--yes`가 전달되지 않으면 전송을 즉시 거부합니다. | 다중 라운드 독립 샘플링과 공식 기준 샘플 비교, 숨겨진 입력 및 비가시 워터마크 점검, 캐시 과금 및 컨텍스트 길이 실측, 코딩 도구 호환성 테스트 및 2개 제공업체 동시 비교를 지원합니다. |

---

## 한 번에 시작하기

> **설치 안내**: 본 도구는 GitHub 저장소를 통해 직접 배포되며(외부 의존성 제로), 아래 방법 중 하나를 선택해 바로 설치하고 실행할 수 있습니다.

### 1. 설치(택일, Node.js ≥ 18 필요)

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

### 2. 검증 시작 및 터미널 출력 예시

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

## 데이터 흐름 및 보안 경계

```mermaid
flowchart LR
    A["로컬 인자 또는 설정 읽기<br/>--url/--key 또는 --from-claude/--from-codex/--from-gemini/--from-env"] --> B["로컬 마스킹 미리보기 및 확인<br/>host와 sk-a****5678 표시, 디스크 저장 및 로그 기록 안 함"]
    B -->|"사용자 확인 [Y/n] 후 HTTPS 직접 연결"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>해당 검증 요청 시에만 키 포함 전송"]
    C --> D["Mozhenzhen 검증 엔진<br/>다회차 독립 샘플링으로 공식 기준 샘플과 비교"]
    D -->|"status_token만으로 진행 상태 폴링"| E["터미널 구조화 요약 및 마스킹된 공개 리포트<br/>https://mozhenzhen.com/reports/..."]
```

---

## 자주 쓰는 명령어 빠른 참조

### 1. 모델 검증 시작(`mzz verify`)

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

### 2. 다중 제공업체 비교 및 리포트 동시 비교(`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

터미널 비교표 출력 예시:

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

### 3. 터미널에서 공개 리포트 읽기(`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>전체 명령줄 인수 및 환경 변수 펼치기(<code>mzz --help</code>와 동일)</summary>

| 인수 / 환경 변수 | 설명 |
| :--- | :--- |
| `--url <url>` | 중계 제공업체 Base URL(`/chat/completions`, `/messages`, `/models` 접미사 자동 정규화, `/responses` 엔드포인트는 원형 유지) |
| `--key <api-key>` | 해당 검증에 사용할 API Key(`--from-*` 인수를 통해서도 읽기 가능) |
| `--model <m1,m2>` | 검증할 모델 ID(쉼표로 구분). 생략 시 먼저 엔드포인트에서 검증 가능한 모델 목록을 조회 |
| `--full` | 종합 점검 활성화(캐시 과금 `usage_cache`, 컨텍스트 길이 `context_truth` 및 역량 `capability` 심층 테스트 추가) |
| `--extended-context` | `--full`와 함께 사용하여 `400K` / `1M` 초장문 컨텍스트 구간 추가 테스트 |
| `--no-compat` | Claude Code / Codex / Gemini CLI 등 소프트웨어 연동 호환성 실측 건너뛰기 |
| `--protocol <mode>` | 인터페이스 프로토콜 모드: `auto`(기본값) \| `responses` \| `chat_completions` |
| `--group <name>` | 선택적 중계 제공업체 그룹명 표기 |
| `--from-env` | 현재 Shell 환경 변수에서 읽기(Anthropic / OpenAI / Gemini 순서로 인식, 플레이스홀더 키 자동 무시) |
| `--from-claude` | 로컬 `~/.claude/settings.json`에서 엔드포인트, 키 및 기본 모델 읽기 |
| `--from-codex` | 로컬 `~/.codex/config.toml` 및 해당 `env_key` 환경 변수에서 읽기(`wire_api = "responses"` 자동 인식) |
| `--from-gemini` | 로컬 `~/.gemini/.env` 및 해당 환경 변수에서 읽기 |
| `--yes`, `-y` | 대화형 `[Y/n]` 확인 건너뛰기(스크립트 또는 CI용) |
| `--json` | 결과를 구조화된 JSON으로 `stdout`에 출력 |
| `--site <url>` | Mozhenzhen 사이트 주소 재정의(기본값 `https://mozhenzhen.com`, `MZZ_SITE_URL` / `MZZ_API_BASE` 환경 변수로도 재정의 가능) |
| `-h`, `--help` | 전체 명령어 도움말 출력 |

</details>

---

## 보안, 개인정보 보호 및 검증 기준

- **키리스 읽기 전용 MCP와 엄격히 분리**: Mozhenzhen 공개 MCP([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`)는 100% 키리스, 순수 읽기 전용으로 유지됩니다. 본 CLI는 독립적인 능동 검증 클라이언트로, 사용자가 `mzz verify` 또는 온라인 `mzz compare`을 실행할 때만 HTTPS를 통해 `https://mozhenzhen.com/api/mzz/verification-jobs`에 직접 연결합니다(`--model`을 생략하면 먼저 `/api/mzz/verification-models`를 호출해 해당 엔드포인트의 검증 가능한 모델 목록을 가져옵니다).
- **명시적 마스킹 확인 및 비 TTY 차단**: `--from-claude`, `--from-codex`, `--from-gemini` 또는 `--from-env`를 사용할 때 CLI는 사용자가 명확히 지정한 단일 출처만 읽고 일반적인 플레이스홀더 키를 자동으로 필터링합니다. 전송 전 `stderr`에 대상 도메인과 마스킹된 키 미리보기(`sk-a****5678`)를 표시하며, 대화형 터미널에서는 `[Y/n]` 확인이 필요하고 비 TTY 환경에서 `--yes`를 명시적으로 전달하지 않으면 즉시 중단하여 의도치 않은 키 유출을 방지합니다.
- **로컬 저장 안 함 및 공개 리포트 자동 마스킹**: 본 도구는 API Key를 어떤 로컬 파일이나 로그에도 기록하지 않습니다. 작업 제출 후 진행 상태 폴링 시에는 해당 회차의 `status_token`만 전달하며 키를 다시 전송하지 않습니다. 생성된 공개 검증 리포트는 API Key, 원본 엔드포인트 경로 및 원본 샘플링 대화 내용을 자동으로 숨깁니다. 익숙하지 않은 중계 제공업체에 대해서는 잔액이 적거나 전용 테스트용 API Key를 사용하는 것을 권장합니다.
- **엄격하고 객관적인 검증 기준**: 검증은 **다중 라운드 독립 샘플링**과 **공식 기준 샘플** 비교를 기반으로 합니다. 결론은 「신원 일치」, 「신원 불일치」, 「판단 불가」로 엄격히 구분하며, 「신원 불일치」가 확인된 경우 공개 결론만 사실대로 제시할 뿐 기반 모델에 대한 근거 없는 추측을 하지 않으며, 중계 제공업체의 지연 시간이나 안정성 점수도 공개하지 않습니다.

---
## Mozhenzhen 오픈소스 생태계

| 저장소 / 진입점 | 역할 | 활용 시나리오 |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | 브랜드 홈페이지 | Mozhenzhen 전체 기능(`10,900+` 중계 제공업체 및 `1,300+` 공개 모델 프로필 포함)과 오픈소스 파트너 협업 안내를 빠르게 확인 |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | 일일 동기화 공개 가격 비교 데이터 저장소 | 판매 중인 플랜 `141`종, 공식 무료 할당량 `124`건, 무료 중계소 `102`곳 및 지분 희석 없는 스타트업 클라우드 크레딧 `30`건 데이터 테이블 조회 |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | 공식 Agent Skill 및 MCP | Claude Code / Cursor / Codex / OpenClaw에 키가 필요 없는 읽기 전용 공개 조회 도구 `22`종 연동 |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/ko/verify)** | 웹 버전 모델 검증 및 리포트 비교 | 브라우저에서 모델 검증을 시작하거나 [리포트 나란히 비교](https://mozhenzhen.com/ko/reports/compare)를 열어 팀원과 공유 |

---

## 로컬 테스트 및 오픈소스 라이선스

```bash
npm test
```

- [기여 가이드](../../CONTRIBUTING.md)를 참고하시거나 [이슈 제보 템플릿](../../.github/ISSUE_TEMPLATE/bug-report.md)을 통해 버그 및 개선 제안을 제출해 주세요.
- 이 저장소는 [MIT License](../../LICENSE)에 따라 오픈소스로 공개되어 있습니다.
