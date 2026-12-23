<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — AI 모델 및 중계 제공업체용 CLI 검증 도구" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">AI 구매 전, 먼저 Mozhenzhen에서 확인하세요 — 무의존성 명령줄 AI 모델 및 API 중계 제공업체 검증 도구</h3>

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
  <a href="https://mozhenzhen.com/ko">공식 사이트 mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">GitHub 프로필</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">공개 가격 비교 데이터 저장소</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill 및 MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>명령줄 검증 CLI</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/ko/verify)** 공식 경량 오픈소스 명령줄 검증 도구입니다 (명령: `mzz` / `mozhenzhen`). 서드파티 의존성이 전혀 없으며, Node.js ≥ 18의 내장 `fetch`를 기반으로 터미널에서 한 줄의 명령으로 AI 중계 제공업체 모델 검증, 종합 점검, 여러 사이트 리포트의 한 화면 비교를 시작할 수 있습니다.

> **중립적 입장**: 사용자에게 무료 · 자체적으로 AI 서비스를 판매하지 않음 · 순위에 비용을 받지 않음 · 출처 검증 가능

> **Mozhenzhen은 검증 수수료를 받지 않습니다. 실제 API 호출은 한도를 소모하며 제공업체가 요금을 청구할 수 있습니다. 종합 점검과 긴 컨텍스트 테스트는 사용량이 더 많고 두 곳을 비교하면 양쪽 한도를 모두 사용합니다.**
>
> 모델을 선택하지 않으면 목록 조회를 위한 키 전송과 검증 시작을 각각 확인합니다. Enter를 누르면 취소됩니다. 사전에 동의한 경우에만 `--yes`를 사용하세요.

---

## 명령줄 검증을 사용하는 이유

| 외부 의존성 제로, 투명한 소스 코드 | 로컬 설정 자동 인식 | 전송 전 명시적 마스킹 확인 | 종합 점검 및 한 화면 비교 |
| :--- | :--- | :--- | :--- |
| 서드파티 npm 패키지를 전혀 사용하지 않고 Node.js ≥ 18 내장 표준 라이브러리만 사용하며, 모든 로직이 `bin/` 및 `lib/`에 명확히 분산되어 있어 사용 전에 직접 통독하고 감사할 수 있습니다. | 필요에 따라 현재 환경 변수, Claude Code(`~/.claude/settings.json`), Codex(`~/.codex/config.toml`), Gemini CLI(`~/.gemini/.env`)를 읽어 들이며, 자리표시자 키는 자동으로 걸러냅니다. | 전송 전에 터미널에 대상 도메인과 마스킹된 미리보기(예: `sk-a****5678`)를 표시하고 `[y/N]` 확인을 기다립니다. 비대화형 환경에서 `--yes`를 전달하지 않으면 전송을 즉시 거부합니다. | 다중 라운드 독립 샘플링을 통한 공식 기준 샘플 비교, 숨겨진 입력 및 워터마크 점검, 캐시 과금 및 컨텍스트 길이 실측, 코딩 도구 호환성 검사, 두 사이트 간 동시 비교를 지원합니다. |

---

## 빠른 시작

> **설치 안내**: 이 도구는 GitHub 저장소를 통해 직접 배포되며(외부 의존성 없음), 다음 방법 중 하나로 바로 설치하고 실행할 수 있습니다.

### 1. 설치 (다음 중 하나 선택, Node.js ≥ 18 필요)

```bash
# 방식 A: GitHub를 통해 전역으로 직접 설치(권장, mzz 및 mozhenzhen 명령 자동 등록)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# 방식 B: 소스 코드를 클론해 직접 실행하거나 로컬 링크
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# mzz 명령을 전역에서 바로 사용하려면
npm link
```

### 2. 검증 시작 및 터미널 출력 예시

```bash
# 로컬 Claude Code 설정을 읽고 전체 점검을 시작합니다(전송 전 마스킹된 정보를 표시하고 확인을 기다림)
mzz verify --from-claude --full
```

아래 터미널 출력은 가상의 예시입니다.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: 독립 샘플링 (40%)
  claude-sonnet-4-6: 완료 (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : 신원 일치 (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K 통과
Thinking : 서명 정상
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## 데이터 흐름 및 보안 경계

```mermaid
flowchart LR
    A["로컬 파라미터 또는 설정 읽기<br/>--url/--key 또는 --from-claude/--from-codex/--from-gemini/--from-env"] --> B["로컬 마스킹 미리보기 및 확인<br/>host와 sk-a****5678 표시, 디스크 저장 없음, 로그 기록 없음"]
    B -->|"사용자가 [y/N] 확인 후 HTTPS 직접 연결"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Mozhenzhen 검증 엔진<br/>공식 기준 샘플과 다회 독립 샘플링 비교"]
    D -->|"status_token만으로 진행 상황 폴링"| E["터미널 구조화 요약 및 마스킹된 공개 보고서<br/>https://mozhenzhen.com/reports/..."]
```

---

## 자주 쓰는 명령어 빠른 참조

### 1. 모델 검증 시작 (`mzz verify`)

```bash
# 표준 검증: 연결성, API 규격, 숨겨진 입력, 비가시 워터마크, 시스템 지시 준수 및 모델 신원 확인
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# 전체 점검: Prompt Cache 캐시 과금, 실제 컨텍스트 길이, 멀티모달/도구 호출, 클라이언트 호환성 실측을 추가
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# 400K / 1M 초장문 컨텍스트 구간 추가 테스트 및 JSON 형식 출력(스크립트 또는 CI 연동 용이)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# 여러 모델 동시 검증(쉼표 구분); --model 생략 시 엔드포인트의 검증 가능 모델을 먼저 나열해 대화형 선택 제공
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# 원클릭으로 로컬 설정 읽기(전송 전 마스킹 미리보기 후 확인 대기)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. 여러 사이트 비교 및 리포트 한 화면 비교 (`mzz compare`)

```bash
# 기존 공개 보고서 2–3개 직접 비교(보고서 ID 또는 전체 보고서 URL 지원)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# 두 중계 제공업체에서 동일 모델을 병렬 테스트, 종료 후 터미널 비교 표와 웹 동일 화면 비교 링크 자동 출력
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

공개 보고서 조회에는 키가 필요 없습니다. 아래 터미널 출력은 가상의 예시입니다.

```text
Report ID      | EXAMPLE-A               | EXAMPLE-B
---------------+-------------------------+--------------------------
Provider       | RelayExampleA (default) | RelayExampleB (discount)
Model          | Claude Sonnet 4.6       | Claude Sonnet 4.6
Verdict        | 신원 일치 (98)          | 신원 일치 (96)
Protocol       | anthropic_messages      | chat_completions
Hidden Input   | Clean                   | +~3800t
Output Purity  | Clean                   | Clean
System Prompt  | Followed                | Followed
Prompt Cache   | 96% (normal)            | 0% (attention)
Context Window | 200K 통과               | 128K 통과
Thinking/Sig   | 서명 정상               | 서명 정상
Vision / PDF   | -                       | -

Side-by-side web view: …
```

### 3. 터미널에서 임의의 공개 리포트 읽기 (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>전체 명령줄 파라미터 및 환경 변수 펼쳐 보기 (<code>mzz --help</code>와 동일)</summary>

| 파라미터 / 환경 변수 | 설명 |
| :--- | :--- |
| `--url <url>` | 중계 제공업체 Base URL (`/chat/completions`, `/messages`, `/models` 접미사를 자동 정규화하며, `/responses` 엔드포인트는 그대로 유지) |
| `--key <api-key>` | 해당 검증에 사용할 API Key (`--from-*` 파라미터로도 읽을 수 있음) |
| `--model <m1,m2>` | 검증할 모델 코드 (쉼표로 구분), 생략 시 먼저 엔드포인트의 검증 가능한 모델 목록을 조회 |
| `--full` | 종합 점검 활성화 (캐시 과금 `usage_cache`, 컨텍스트 길이 `context_truth`, 능력 `capability` 전용 테스트 추가) |
| `--extended-context` | `--full`와 함께 `400K` / `1M` 초장문 컨텍스트 등급 추가 테스트 |
| `--no-compat` | Claude Code / Codex / Gemini CLI 등 소프트웨어 접속 호환성 실측 건너뛰기 |
| `--protocol <mode>` | 인터페이스 프로토콜 모드: `auto`(기본) \| `responses` \| `chat_completions` |
| `--group <name>` | 선택 사항인 중계 제공업체 그룹 이름 표기 |
| `--from-env` | 현재 Shell 환경 변수에서 읽기 (Anthropic / OpenAI / Gemini 순서로 인식, 자리표시자 키는 자동 무시) |
| `--from-claude` | 로컬 `~/.claude/settings.json`에서 엔드포인트, 키, 기본 모델 읽기 |
| `--from-codex` | 로컬 `~/.codex/config.toml` 및 해당 `env_key` 환경 변수에서 읽기 (`wire_api = "responses"` 자동 인식) |
| `--from-gemini` | 로컬 `~/.gemini/.env` 및 해당 환경 변수에서 읽기 |
| `--yes`, `-y` | 대화형 `[y/N]` 확인 건너뛰기 (스크립트 또는 CI용) |
| `--json` | 결과를 구조화된 JSON으로 `stdout`에 출력 |
| `--site <url>` | Mozhenzhen 사이트 주소 재정의 (기본 `https://mozhenzhen.com`, `MZZ_SITE_URL` / `MZZ_API_BASE` 환경 변수로도 재정의 가능) |
| `-h`, `--help` | 전체 명령 도움말 정보 출력 |

</details>

---

## 보안, 개인정보 보호 및 검증 기준

- **키가 필요 없는 읽기 전용 MCP와 엄격히 분리**: Mozhenzhen 공개 MCP([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`)는 100% 키가 필요 없는 순수 읽기 전용을 유지합니다. 본 CLI는 독립적인 능동 검증 클라이언트로, 사용자가 `mzz verify`를 실행하거나 온라인 `mzz compare`를 사용할 때만 HTTPS를 통해 `https://mozhenzhen.com/api/mzz/verification-jobs`에 직접 연결합니다(`--model`를 생략하면 먼저 `/api/mzz/verification-models`를 호출해 해당 엔드포인트의 검증 가능한 모델 목록을 가져옵니다).
- **명시적 마스킹 확인 및 비 TTY 차단**: `--from-claude`, `--from-codex`, `--from-gemini` 또는 `--from-env`를 사용할 때 CLI는 사용자가 명확히 지정한 단일 소스만 읽고, 일반적인 자리표시자 키를 자동으로 걸러냅니다. 전송 전에 `stderr`에 대상 도메인과 마스킹된 키 미리보기(`sk-a****5678`)를 표시하며, 대화형 터미널에서는 `[y/N]` 확인이 필요하고, 비 TTY 환경에서 `--yes`를 명시적으로 전달하지 않으면 즉시 중단되어 키가 의도치 않게 외부로 전송되는 것을 방지합니다.
- **디스크에 저장하지 않음, 공개 리포트 자동 마스킹**: 본 도구는 API Key를 어떤 로컬 파일이나 로그에도 기록하지 않으며, 작업 제출 후의 진행 상황 폴링은 해당 회차의 `status_token`만 휴대하고 키를 다시 전송하지 않습니다. 생성된 공개 검증 리포트는 API Key, 원본 엔드포인트 경로 및 원본 샘플링 대화 내용을 자동으로 숨깁니다. 익숙하지 않은 중계 제공업체의 경우에는 잔액이 적은 키나 전용 테스트 API Key를 사용하는 것을 권장합니다.
- **엄격하고 객관적인 검증 기준**: 검증은 **다중 라운드 독립 샘플링**과 **공식 기준 샘플** 비교를 기반으로 하며, 결론은 「신원 일치」「신원 불일치」「판단 불가」를 엄격히 구분합니다. 「신원 불일치」가 검출되면 공개된 결론만 사실대로 제시하며, 기반 모델에 대해 근거 없는 추측을 하지 않고 중계 제공업체의 지연 시간이나 안정성 점수도 공개하지 않습니다.

---
## Mozhenzhen 오픈소스 생태계

> **집계 기준일 · 2026-12-23** · [매일 갱신되는 데이터 표](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| 저장소 / 진입점 | 포지션 | 적용 시나리오 |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | 브랜드 홈페이지 | Mozhenzhen 전체 사이트 역량(`10,900+`개 API 중계 제공업체 및 `1,300+`개 공개 모델 프로필 포함)을 빠르게 파악하고 오픈소스 파트너 협업 진입점을 확인 |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | 매일 동기화되는 공개 가격 비교 데이터 저장소 | `143`개 판매 중인 플랜, `124`개 공식 무료 할당량, `103`개 무료 중계소, `30`개 무지분 AI 창업 클라우드 할당량 데이터 표 열람 |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | 공식 Agent Skill 및 MCP | Claude Code / Cursor / Codex / OpenClaw에 `22`개 키 불필요 읽기 전용 공개 조회 도구 연동 |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/ko/verify)** | 웹 버전 모델 검증 및 보고서 비교 | 브라우저에서 모델 검증을 시작하거나 [보고서 동시 비교](https://mozhenzhen.com/ko/reports/compare)를 열어 팀과 공유 |

---

## 로컬 테스트 및 오픈소스 라이선스

```bash
npm test
```

- [기여 가이드](../../CONTRIBUTING.md)를 읽어보시거나 [이슈 피드백 템플릿](../../.github/ISSUE_TEMPLATE/bug-report.md)을 통해 버그 및 개선 제안을 제출해 주세요.
- 본 저장소는 [MIT License](../../LICENSE)를 기반으로 오픈소스로 공개됩니다.
