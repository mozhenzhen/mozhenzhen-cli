<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — เครื่องมือ CLI ตรวจสอบโมเดล AI และผู้ให้บริการ API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">ก่อนซื้อ AI เช็ก Mozhenzhen ก่อน — เครื่องมือ CLI ไร้การพึ่งพาภายนอกสำหรับตรวจสอบโมเดล AI และผู้ให้บริการ API</h3>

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
  <a href="README.ru.md">Русский</a> ·
  <a href="README.vi.md">Tiếng Việt</a> ·
  <strong>ไทย</strong> ·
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
  <a href="https://mozhenzhen.com/th">เว็บไซต์ทางการ mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">หน้าหลัก GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">คลังข้อมูลเปรียบเทียบราคาสาธารณะ</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill และ MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI ตรวจสอบโมเดล</strong></a>
</p>

---

เครื่องมือ CLI ตรวจสอบโมเดลแบบโอเพนซอร์สน้ำหนักเบาอย่างเป็นทางการของ **[Mozhenzhen](https://mozhenzhen.com/th/verify)** (คำสั่ง: `mzz` / `mozhenzhen`) ไร้การพึ่งพาภายนอก พัฒนาบน Node.js ≥ 18 ด้วย `fetch` แบบเนทีฟ สามารถสั่งตรวจสอบโมเดลของผู้ให้บริการ API ตรวจสุขภาพระบบอย่างละเอียด และเปรียบเทียบรายงานจากหลายผู้ให้บริการพร้อมกันบนหน้าจอเดียวได้ด้วยคำสั่งเดียวในเทอร์มินัล

> **จุดยืนที่เป็นกลาง**: ใช้งานฟรีสำหรับผู้ใช้ · ไม่ขายบริการ AI เอง · ไม่รับเงินจัดอันดับ · ตรวจสอบแหล่งที่มาได้

---

## ทำไมต้องตรวจสอบโมเดลผ่าน CLI

| ไร้การพึ่งพาภายนอก ซอร์สโค้ดโปร่งใส | ตรวจจับการตั้งค่าในเครื่องอัตโนมัติ | ยืนยันแบบปกปิดข้อมูลก่อนส่ง | ตรวจสุขภาพครบวงจรและเปรียบเทียบพร้อมกัน |
| :--- | :--- | :--- | :--- |
| ไม่มีการติดตั้งแพ็กเกจ npm ภายนอก ใช้เพียงไลบรารีมาตรฐานในตัวของ Node.js ≥ 18 ลอจิกทั้งหมดแยกไว้อย่างชัดเจนใน `bin/` และ `lib/` สามารถอ่านตรวจสอบโค้ดได้โดยตรงก่อนใช้งาน | รองรับการอ่านค่าจากตัวแปรสภาพแวดล้อมปัจจุบัน, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) และ Gemini CLI (`~/.gemini/.env`) ตามต้องการ พร้อมกรองคีย์จำลอง (placeholder) ออกโดยอัตโนมัติ | ก่อนส่งข้อมูลจะแสดงโดเมนปลายทางและตัวอย่างคีย์แบบปกปิด (เช่น `sk-a****5678`) ในเทอร์มินัลเพื่อรอการยืนยัน `[Y/n]` หากอยู่ในสภาพแวดล้อมที่โต้ตอบไม่ได้และไม่ได้ส่ง `--yes` ระบบจะปฏิเสธการส่งทันที | รองรับการสุ่มตัวอย่างอิสระหลายรอบเพื่อเทียบกับข้อมูลอ้างอิงมาตรฐานจากทางการ, ตรวจสอบอินพุตที่ซ่อนอยู่และลายน้ำที่มองไม่เห็น, ทดสอบการคิดค่าแคชและความยาวบริบทจริง, ตรวจสอบความเข้ากันได้กับเครื่องมือเขียนโค้ด และเปรียบเทียบผู้ให้บริการสองรายพร้อมกัน |

---

## เริ่มต้นใช้งานในขั้นตอนเดียว

> **คำแนะนำการติดตั้ง**: เครื่องมือนี้เผยแพร่ผ่านคลัง GitHub โดยตรง (ไร้การพึ่งพาภายนอก) สามารถติดตั้งและเรียกใช้งานได้ทันทีด้วยวิธีใดวิธีหนึ่งด้านล่าง

### 1. การติดตั้ง (เลือกวิธีใดวิธีหนึ่ง ต้องใช้ Node.js ≥ 18)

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

### 2. เริ่มการตรวจสอบและตัวอย่างผลลัพธ์ในเทอร์มินัล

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

## การไหลของข้อมูลและขอบเขตความปลอดภัย

```mermaid
flowchart LR
    A["อ่านพารามิเตอร์หรือการตั้งค่าในเครื่อง<br/>--url/--key หรือ --from-claude/--from-codex/--from-gemini/--from-env"] --> B["แสดงตัวอย่างแบบปกปิดข้อมูลและยืนยันในเครื่อง<br/>แสดง host และ sk-a****5678 ไม่บันทึกลงดิสก์ ไม่เขียนล็อก"]
    B -->|"เชื่อมต่อ HTTPS โดยตรงหลังผู้ใช้ยืนยัน [Y/n]"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>ส่งคีย์เฉพาะการส่งตรวจครั้งนี้เท่านั้น"]
    C --> D["เอนจินตรวจสอบ Mozhenzhen<br/>สุ่มตัวอย่างอิสระหลายรอบเพื่อเทียบกับตัวอย่างอ้างอิงทางการ"]
    D -->|"ตรวจสอบความคืบหน้าด้วย status_token เท่านั้น"| E["สรุปผลแบบมีโครงสร้างในเทอร์มินัลและรายงานสาธารณะแบบปกปิดข้อมูล<br/>https://mozhenzhen.com/reports/..."]
```

---

## คู่มือคำสั่งที่ใช้บ่อย

### 1. เริ่มการตรวจสอบโมเดล (`mzz verify`)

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

### 2. เปรียบเทียบหลายผู้ให้บริการและเทียบรายงานบนหน้าจอเดียว (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

ตัวอย่างตารางเปรียบเทียบในเทอร์มินัล:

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

### 3. อ่านรายงานสาธารณะใดๆ ในเทอร์มินัล (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>คลิกเพื่อดูพารามิเตอร์ CLI และตัวแปรสภาพแวดล้อมทั้งหมด (ตรงกับ <code>mzz --help</code>)</summary>

| พารามิเตอร์ / ตัวแปรสภาพแวดล้อม | คำอธิบาย |
| :--- | :--- |
| `--url <url>` | Base URL ของผู้ให้บริการ API (ปรับรูปแบบส่วนท้าย `/chat/completions`, `/messages`, `/models` ให้เป็นมาตรฐานอัตโนมัติ; คงรูปแบบเอนด์พอยต์ `/responses` ไว้ตามเดิม) |
| `--key <api-key>` | API Key สำหรับการตรวจสอบครั้งนี้ (สามารถอ่านผ่านพารามิเตอร์ `--from-*` ได้เช่นกัน) |
| `--model <m1,m2>` | รหัสโมเดลที่ต้องการตรวจสอบ (คั่นด้วยจุลภาค); หากไม่ระบุ ระบบจะดึงรายการโมเดลที่ตรวจสอบได้ภายใต้เอนด์พอยต์นั้นมาก่อน |
| `--full` | เปิดโหมดตรวจสุขภาพอย่างละเอียด (เพิ่มการทดสอบเฉพาะทางด้านการคิดค่าแคช `usage_cache`, ความยาวบริบท `context_truth` และความสามารถ `capability`) |
| `--extended-context` | ใช้ร่วมกับ `--full` เพื่อทดสอบระดับบริบทยาวพิเศษ `400K` / `1M` เพิ่มเติม |
| `--no-compat` | ข้ามการทดสอบความเข้ากันได้ในการเชื่อมต่อกับซอฟต์แวร์อย่าง Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | โหมดโปรโตคอลของอินเทอร์เฟซ: `auto` (ค่าเริ่มต้น) \| `responses` \| `chat_completions` |
| `--group <name>` | ชื่อกลุ่มของผู้ให้บริการ API (ไม่บังคับระบุ) |
| `--from-env` | อ่านค่าจากตัวแปรสภาพแวดล้อมของ Shell ปัจจุบัน (ตรวจจับตามลำดับ Anthropic / OpenAI / Gemini และละเว้นคีย์จำลองโดยอัตโนมัติ) |
| `--from-claude` | อ่านค่าเอนด์พอยต์ คีย์ และโมเดลเริ่มต้นจาก `~/.claude/settings.json` ในเครื่อง |
| `--from-codex` | อ่านค่าจาก `~/.codex/config.toml` ในเครื่องและตัวแปรสภาพแวดล้อม `env_key` ที่เกี่ยวข้อง (ตรวจจับ `wire_api = "responses"` อัตโนมัติ) |
| `--from-gemini` | อ่านค่าจาก `~/.gemini/.env` ในเครื่องและตัวแปรสภาพแวดล้อมที่เกี่ยวข้อง |
| `--yes`, `-y` | ข้ามการยืนยันแบบโต้ตอบ `[Y/n]` (สำหรับใช้งานในสคริปต์หรือ CI) |
| `--json` | ส่งออกผลลัพธ์เป็นรูปแบบ JSON ที่มีโครงสร้างไปยัง `stdout` |
| `--site <url>` | กำหนดที่อยู่เว็บไซต์ Mozhenzhen เอง (ค่าเริ่มต้นคือ `https://mozhenzhen.com` หรือกำหนดผ่านตัวแปรสภาพแวดล้อม `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | แสดงข้อมูลวิธีใช้คำสั่งฉบับเต็ม |

</details>

---

## ความปลอดภัย ความเป็นส่วนตัว และเกณฑ์การตรวจสอบ

- **แยกส่วนอย่างเข้มงวดจาก MCP แบบอ่านอย่างเดียวที่ไม่ต้องใช้คีย์**: MCP สาธารณะของ Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) ยังคงเป็นแบบอ่านอย่างเดียวและไม่ต้องใช้คีย์ 100% ส่วน CLI นี้เป็นไคลเอนต์สำหรับส่งคำขอตรวจสอบแบบแยกอิสระ ซึ่งจะเชื่อมต่อโดยตรงผ่าน HTTPS ไปยัง `https://mozhenzhen.com/api/mzz/verification-jobs` เฉพาะเมื่อคุณรันคำสั่ง `mzz verify` หรือ `mzz compare` แบบออนไลน์เท่านั้น (หากไม่ระบุ `--model` ระบบจะเรียก `/api/mzz/verification-models` เพื่อดึงรายการโมเดลที่ตรวจสอบได้ของเอนด์พอยต์นั้นมาก่อน)
- **การยืนยันแบบปกปิดข้อมูลอย่างชัดเจนและการป้องกันในโหมดไม่ใช่ TTY**: เมื่อใช้งาน `--from-claude`, `--from-codex`, `--from-gemini` หรือ `--from-env` ตัว CLI จะอ่านเฉพาะแหล่งข้อมูลเดียวที่คุณระบุไว้อย่างชัดเจน และกรองคีย์จำลองที่พบบ่อยออกโดยอัตโนมัติ ก่อนส่งข้อมูลระบบจะแสดงโดเมนปลายทางและตัวอย่างคีย์แบบปกปิด (`sk-a****5678`) ใน `stderr` โดยเทอร์มินัลแบบโต้ตอบต้องยืนยัน `[Y/n]` ส่วนในสภาพแวดล้อมที่ไม่ใช่ TTY หากไม่ได้ส่ง `--yes` มาอย่างชัดเจน ระบบจะยกเลิกการทำงานทันทีเพื่อป้องกันการส่งคีย์ออกไปโดยไม่ตั้งใจ
- **ไม่บันทึกลงดิสก์และปกปิดข้อมูลในรายงานสาธารณะอัตโนมัติ**: เครื่องมือนี้จะไม่เขียน API Key ลงในไฟล์หรือบันทึก (log) ใดๆ ในเครื่อง การตรวจสอบความคืบหน้าหลังส่งงานจะส่งเพียง `status_token` ของรอบนั้นโดยไม่ส่งคีย์ซ้ำอีก และรายงานผลการตรวจสอบสาธารณะที่สร้างขึ้นจะซ่อน API Key เส้นทางเอนด์พอยต์ต้นทาง และเนื้อหาการสนทนาที่สุ่มตัวอย่างต้นฉบับโดยอัตโนมัติ ทั้งนี้ สำหรับผู้ให้บริการ API ที่ยังไม่คุ้นเคย ขอแนะนำให้ใช้ API Key ที่มียอดเงินคงเหลือต่ำหรือคีย์สำหรับทดสอบโดยเฉพาะ
- **เกณฑ์การตรวจสอบที่รัดกุมและเป็นกลาง**: การตรวจสอบอ้างอิงจากการ**สุ่มตัวอย่างอิสระหลายรอบ**เปรียบเทียบกับ**ข้อมูลอ้างอิงมาตรฐานจากทางการ** ข้อสรุปจะแบ่งแยกอย่างชัดเจนระหว่าง "ตัวตนตรงกัน", "ตัวตนไม่ตรงกัน" และ "ไม่สามารถสรุปได้" เมื่อตรวจพบว่า "ตัวตนไม่ตรงกัน" ระบบจะรายงานผลสาธารณะตามข้อเท็จจริงเท่านั้น โดยไม่คาดเดารุ่นโมเดลเบื้องหลังโดยไม่มีหลักฐาน และไม่เผยแพร่คะแนนความหน่วงหรือความเสถียรของผู้ให้บริการ API

---
## ระบบนิเวศโอเพนซอร์ส Mozhenzhen

| คลังข้อมูล / ทางเข้า | บทบาท | กรณีการใช้งาน |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | หน้าหลักแบรนด์ | ทำความรู้จักความสามารถทั้งหมดของ Mozhenzhen อย่างรวดเร็ว (ครอบคลุมผู้ให้บริการ API `10,900+` ราย และโปรไฟล์โมเดลสาธารณะ `1,300+` รายการ) พร้อมช่องทางความร่วมมือสำหรับพาร์ทเนอร์โอเพนซอร์ส |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | คลังข้อมูลเปรียบเทียบราคาสาธารณะที่ซิงค์รายวัน | ตรวจสอบตารางข้อมูลแพ็กเกจที่วางจำหน่าย `141` รายการ, โควตาฟรีทางการ `124` รายการ, รีเลย์ฟรี `102` แห่ง และเครดิตคลาวด์สำหรับสตาร์ทอัพแบบไม่เสียหุ้น `30` รายการ |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill และ MCP ทางการ | เชื่อมต่อเครื่องมือค้นหาข้อมูลสาธารณะแบบอ่านอย่างเดียวและไม่ต้องใช้คีย์จำนวน `22` รายการสำหรับ Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/th/verify)** | การตรวจสอบโมเดลและการเปรียบเทียบรายงานบนเว็บ | เริ่มการตรวจสอบโมเดลในเบราว์เซอร์ หรือเปิด [การเปรียบเทียบรายงานแบบแบ่งหน้าจอ](https://mozhenzhen.com/th/reports/compare) เพื่อแชร์ให้ทีม |

---

## การทดสอบในเครื่องและสัญญาอนุญาตโอเพนซอร์ส

```bash
npm test
```

- ยินดีต้อนรับให้อ่าน [แนวทางการมีส่วนร่วม](../../CONTRIBUTING.md) หรือส่งรายงานบั๊กและข้อเสนอแนะในการปรับปรุงผ่าน [เทมเพลตแจ้งปัญหา](../../.github/ISSUE_TEMPLATE/bug-report.md)
- คลังข้อมูลนี้เผยแพร่แบบโอเพนซอร์สภายใต้สัญญาอนุญาต [MIT License](../../LICENSE)
