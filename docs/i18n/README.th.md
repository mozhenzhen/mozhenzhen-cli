<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — เครื่องมือตรวจสอบโมเดล AI และผู้ให้บริการ API บนบรรทัดคำสั่ง" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">ก่อนซื้อ AI เช็ก Mozhenzhen ก่อน — เครื่องมือบรรทัดคำสั่งตรวจสอบโมเดล AI และผู้ให้บริการ API แบบไม่ต้องพึ่งพาไลบรารีภายนอก</h3>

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
  <a href="https://mozhenzhen.com/th">เว็บไซต์ mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">หน้า GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">คลังข้อมูลสาธารณะเปรียบเทียบราคา</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill และ MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI ตรวจสอบโมเดล</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/th/verify)** เครื่องมือตรวจสอบโมเดลแบบโอเพนซอร์สน้ำหนักเบาสำหรับบรรทัดคำสั่งอย่างเป็นทางการ (คำสั่ง: `mzz` / `mozhenzhen`) ไม่ต้องพึ่งพาไลบรารีภายนอก ใช้ `fetch` แบบเนทีฟของ Node.js ≥ 18 เพียงบรรทัดคำสั่งเดียวในเทอร์มินัลก็สามารถเริ่มตรวจสอบโมเดลของผู้ให้บริการ API ทำการตรวจสุขภาพแบบครบถ้วน และเปรียบเทียบรายงานหลายเว็บไซต์บนหน้าจอเดียวกันได้

> **จุดยืนที่เป็นกลาง**：ฟรีสำหรับผู้ใช้ · เราไม่ขายบริการ AI · การจัดอันดับไม่รับเงิน · แหล่งที่มาสามารถตรวจสอบได้

> **Mozhenzhen ไม่คิดค่าตรวจสอบ แต่การเรียก API จริงใช้โควตาและผู้ให้บริการอาจคิดค่าบริการ การตรวจเต็มรูปแบบและบริบทยาวใช้โควตามากขึ้น การเปรียบเทียบแบบสดใช้โควตาของทั้งสองบัญชี**
>
> หากยังไม่เลือกรุ่น ให้ยืนยันการส่งคีย์เพื่อดึงรายการก่อน แล้วจึงยืนยันการตรวจสอบ กด Enter เพื่อยกเลิก ใช้ `--yes` เฉพาะเมื่อให้ความยินยอมล่วงหน้า

---

## ทำไมต้องใช้บรรทัดคำสั่งในการตรวจสอบ

| ไม่มีไลบรารีภายนอก โซลซ์โค้ดโปร่งใส | ตรวจจับการตั้งค่าบนเครื่องอัตโนมัติ | ยืนยันการปิดข้อมูลแบบชัดเจนก่อนส่ง | ตรวจสุขภาพครบถ้วนและเปรียบเทียบหลายเจ้าได้บนหน้าจอเดียว |
| :--- | :--- | :--- | :--- |
| ไม่นำเข้าแพ็กเกจ npm ของบุคคลที่สามใด ๆ ใช้เพียงไลบรารีมาตรฐานในตัวของ Node.js ≥ 18 เท่านั้น ตรรกะทั้งหมดกระจายอย่างชัดเจนใน `bin/` และ `lib/` สามารถอ่านและตรวจสอบได้โดยตรงก่อนใช้งาน | รองรับการอ่านตัวแปรสภาพแวดล้อมปัจจุบันตามต้องการ, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) และ Gemini CLI (`~/.gemini/.env`) พร้อมกรองคีย์ตัวยึดตำแหน่งออกโดยอัตโนมัติ | ก่อนส่งจะแสดงโดเมนเป้าหมายและตัวอย่างที่ปิดข้อมูลแล้วในเทอร์มินัล (เช่น `sk-a****5678`) และรอการยืนยันด้วย `[y/N]` ในสภาพแวดล้อมที่ไม่ใช่แบบอินเทอร์แอกทีฟจะปฏิเสธการส่งทันทีหากไม่ได้ระบุ `--yes` | รองรับการเปรียบเทียบกับตัวอย่างอ้างอิงอย่างเป็นทางการด้วยการสุ่มตัวอย่างอิสระหลายรอบ, การตรวจสอบอินพุตที่ซ่อนไว้และลายน้ำล่องหน, การทดสอบการคิดค่าบริการแคชและความยาวบริบทจริง, การตรวจสอบความเข้ากันได้กับเครื่องมือเขียนโค้ด และการเปรียบเทียบสองเว็บไซต์พร้อมกัน |

---

## เริ่มต้นใช้งานในขั้นตอนเดียว

> **หมายเหตุการติดตั้ง**：เครื่องมือนี้เผยแพร่ผ่านที่เก็บ GitHub โดยตรง (ไม่ต้องพึ่งพาไลบรารีภายนอก) สามารถติดตั้งและรันได้ด้วยวิธีใดวิธีหนึ่งต่อไปนี้

### 1. ติดตั้ง (เลือกวิธีใดวิธีหนึ่ง ต้องใช้ Node.js ≥ 18)

```bash
# วิธี A: ติดตั้งแบบ global โดยตรงผ่าน GitHub (แนะนำ, ลงทะเบียนคำสั่ง mzz และ mozhenzhen อัตโนมัติ)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# วิธี B: โคลนซอร์สโค้ดแล้วรันโดยตรง หรือลิงก์แบบโลคัล
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# หากต้องการใช้คำสั่ง mzz แบบ global โดยตรง
npm link
```

### 2. เริ่มตรวจสอบและตัวอย่างผลลัพธ์ในเทอร์มินัล

```bash
# อ่านการตั้งค่า Claude Code บนเครื่องและเริ่มตรวจสุขภาพแบบครบถ้วน (จะแสดงข้อมูลที่ปิดบังก่อนส่งและรอยืนยัน)
mzz verify --from-claude --full
```

ผลลัพธ์ในเทอร์มินัลเป็นตัวอย่างจำลอง

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: สุ่มตัวอย่างอิสระ (40%)
  claude-sonnet-4-6: เสร็จสิ้น (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : ตัวตนตรงกัน (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K ผ่าน
Thinking : ลายเซ็นปกติ
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## การไหลของข้อมูลและขอบเขตความปลอดภัย

```mermaid
flowchart LR
    A["อ่านพารามิเตอร์หรือการตั้งค่าในเครื่อง<br/>--url/--key หรือ --from-claude/--from-codex/--from-gemini/--from-env"] --> B["แสดงตัวอย่างแบบปิดบังในเครื่องและยืนยัน<br/>แสดง host และ sk-a****5678 โดยไม่บันทึกลงดิสก์และไม่เขียนล็อก"]
    B -->|"หลังผู้ใช้ยืนยัน [y/N] เชื่อมต่อ HTTPS โดยตรง"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["เอนจินตรวจสอบ Mozhenzhen<br/>สุ่มตัวอย่างอิสระหลายรอบเพื่อเทียบกับตัวอย่างอ้างอิงทางการ"]
    D -->|"ใช้ status_token ในการ polling ความคืบหน้าเท่านั้น"| E["สรุปแบบมีโครงสร้างในเทอร์มินัลและรายงานสาธารณะแบบปิดบัง<br/>https://mozhenzhen.com/reports/..."]
```

---

## คำสั่งที่ใช้บ่อยโดยสังเขป

### 1. เริ่มตรวจสอบโมเดล (`mzz verify`)

```bash
# การตรวจสอบมาตรฐาน: การเชื่อมต่อ, ข้อกำหนดอินเทอร์เฟซ, อินพุตที่ซ่อน, ลายน้ำล่องหน, การปฏิบัติตามคำสั่งระบบ และการยืนยันตัวตนโมเดล
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# การตรวจสุขภาพแบบครบถ้วน: เพิ่มการวัดการคิดค่าบริการแคชของ Prompt Cache, ความยาวบริบทจริง, มัลติโมดัล/การเรียกเครื่องมือ และความเข้ากันได้กับไคลเอนต์
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# ทดสอบเพิ่มระดับบริบทขนาดยาวพิเศษ 400K / 1M และส่งออกเป็น JSON (สะดวกต่อการเชื่อมกับสคริปต์หรือ CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# ตรวจหลายโมเดลพร้อมกัน (คั่นด้วยจุลภาค); หากไม่ระบุ --model จะแสดงโมเดลที่ตรวจได้ภายใต้ endpoint ก่อนเพื่อให้เลือกแบบโต้ตอบ
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# อ่านการตั้งค่าในเครื่องด้วยคำสั่งเดียว (แสดงตัวอย่างแบบปิดบังก่อนส่งและรอยืนยัน)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. เปรียบเทียบหลายเจ้าและเทียบรายงานบนหน้าจอเดียว (`mzz compare`)

```bash
# เปรียบเทียบรายงานสาธารณะที่มีอยู่ 2–3 ฉบับโดยตรง (รองรับ report ID หรือ URL รายงานแบบเต็ม)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# ทดสอบโมเดลเดียวกันกับผู้ให้บริการ API สองรายพร้อมกัน และเมื่อจบจะแสดงตารางเปรียบเทียบในเทอร์มินัลและลิงก์เปรียบเทียบแบบเดียวกันบนหน้าเว็บโดยอัตโนมัติ
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

อ่านรายงานสาธารณะได้โดยไม่ต้องใช้คีย์ ผลลัพธ์ในเทอร์มินัลเป็นตัวอย่างจำลอง

```text
Report ID      | EXAMPLE-A               | EXAMPLE-B
---------------+-------------------------+--------------------------
Provider       | RelayExampleA (default) | RelayExampleB (discount)
Model          | Claude Sonnet 4.6       | Claude Sonnet 4.6
Verdict        | ตัวตนตรงกัน (98)        | ตัวตนตรงกัน (96)
Protocol       | anthropic_messages      | chat_completions
Hidden Input   | Clean                   | +~3800t
Output Purity  | Clean                   | Clean
System Prompt  | Followed                | Followed
Prompt Cache   | 96% (normal)            | 0% (attention)
Context Window | 200K ผ่าน                | 128K ผ่าน
Thinking/Sig   | ลายเซ็นปกติ             | ลายเซ็นปกติ
Vision / PDF   | -                       | -

Side-by-side web view: …
```

### 3. อ่านรายงานสาธารณะใด ๆ ในเทอร์มินัล (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>ขยายเพื่อดูพารามิเตอร์บรรทัดคำสั่งและตัวแปรสภาพแวดล้อมทั้งหมด (สอดคล้องกับ <code>mzz --help</code>)</summary>

| พารามิเตอร์ / ตัวแปรสภาพแวดล้อม | คำอธิบาย |
| :--- | :--- |
| `--url <url>` | Base URL ของผู้ให้บริการ API (ปรับรูปแบบอัตโนมัติสำหรับส่วนต่อท้าย `/chat/completions`, `/messages`, `/models`; ปลายทาง `/responses` จะคงไว้ตามเดิม) |
| `--key <api-key>` | API Key ที่ใช้สำหรับการตรวจสอบครั้งนั้น (สามารถอ่านผ่านพารามิเตอร์ `--from-*` ได้เช่นกัน) |
| `--model <m1,m2>` | รหัสโมเดลที่ต้องการตรวจสอบ (คั่นด้วยจุลภาค); หากไม่ระบุจะสอบถามรายการโมเดลที่ตรวจสอบได้ภายใต้ปลายทางก่อน |
| `--full` | เปิดการตรวจสุขภาพแบบครบถ้วน (เพิ่มการทดสอบเฉพาะด้านการคิดค่าบริการแคช `usage_cache`, ความยาวบริบท `context_truth` และความสามารถ `capability`) |
| `--extended-context` | ใช้ร่วมกับ `--full` เพื่อทดสอบเพิ่มเติมที่ระดับบริบทความยาวสูง `400K` / `1M` |
| `--no-compat` | ข้ามการทดสอบความเข้ากันได้ในการเชื่อมต่อซอฟต์แวร์ เช่น Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | โหมดโปรโตคอลอินเทอร์เฟซ: `auto` (ค่าเริ่มต้น) \| `responses` \| `chat_completions` |
| `--group <name>` | ชื่อกลุ่มของผู้ให้บริการ API ที่ระบุได้ตามต้องการ |
| `--from-env` | อ่านจากตัวแปรสภาพแวดล้อมของ Shell ปัจจุบัน (ตรวจจับตามลำดับ Anthropic / OpenAI / Gemini และเพิกเฉยต่อคีย์ตัวยึดตำแหน่งโดยอัตโนมัติ) |
| `--from-claude` | อ่านปลายทาง คีย์ และโมเดลเริ่มต้นจาก `~/.claude/settings.json` บนเครื่อง |
| `--from-codex` | อ่านจาก `~/.codex/config.toml` บนเครื่องและตัวแปรสภาพแวดล้อม `env_key` ที่สอดคล้องกัน (ตรวจจับ `wire_api = "responses"` อัตโนมัติ) |
| `--from-gemini` | อ่านจาก `~/.gemini/.env` บนเครื่องและตัวแปรสภาพแวดล้อมที่สอดคล้องกัน |
| `--yes`, `-y` | ข้ามการยืนยัน `[y/N]` แบบอินเทอร์แอกทีฟ (สำหรับสคริปต์หรือ CI) |
| `--json` | ส่งออกผลลัพธ์เป็น JSON แบบมีโครงสร้างไปยัง `stdout` |
| `--site <url>` | แทนที่ที่อยู่เว็บไซต์ Mozhenzhen (ค่าเริ่มต้น `https://mozhenzhen.com`, สามารถแทนที่ได้ผ่านตัวแปรสภาพแวดล้อม `MZZ_SITE_URL` / `MZZ_API_BASE` เช่นกัน) |
| `-h`, `--help` | แสดงข้อมูลช่วยเหลือคำสั่งแบบเต็ม |

</details>

---

## ความปลอดภัย ความเป็นส่วนตัว และหลักเกณฑ์การตรวจสอบ

- **แยกจาก MCP แบบอ่านอย่างเดียวที่ไม่ต้องใช้คีย์อย่างเด็ดขาด**: MCP สาธารณะของ Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) ยังคงปลอดคีย์ 100% และอ่านอย่างเดียวล้วน CLI นี้เป็นไคลเอนต์ตรวจสอบเชิงรุกแบบแยกอิสระ เฉพาะเมื่อคุณรัน `mzz verify` หรือ `mzz compare` ออนไลน์เท่านั้น จึงจะเชื่อมต่อโดยตรงกับ `https://mozhenzhen.com/api/mzz/verification-jobs` ผ่าน HTTPS (หากไม่ระบุ `--model` จะเรียก `/api/mzz/verification-models` ก่อนเพื่อดึงรายการโมเดลที่ตรวจสอบได้ภายใต้ปลายทางนั้น)
- **การยืนยันการปิดข้อมูลแบบชัดเจนและการบล็อกในสภาพแวดล้อมที่ไม่ใช่ TTY**: เมื่อใช้ `--from-claude`, `--from-codex`, `--from-gemini` หรือ `--from-env` CLI จะอ่านเฉพาะแหล่งเดียวที่คุณระบุอย่างชัดเจนเท่านั้น และกรองคีย์ตัวยึดตำแหน่งทั่วไปออกโดยอัตโนมัติ ก่อนส่งจะแสดงโดเมนเป้าหมายและตัวอย่างคีย์ที่ปิดข้อมูลแล้ว (`sk-a****5678`) ใน `stderr` เทอร์มินัลแบบอินเทอร์แอกทีฟต้องยืนยันด้วย `[y/N]` ในสภาพแวดล้อมที่ไม่ใช่ TTY หากไม่ได้ระบุ `--yes` อย่างชัดเจนจะหยุดทันที เพื่อป้องกันการส่งคีย์ออกไปโดยไม่ตั้งใจ
- **ไม่บันทึกลงดิสก์ รายงานสาธารณะปิดข้อมูลอัตโนมัติ**: เครื่องมือนี้จะไม่เขียน API Key ลงในไฟล์หรือบันทึกใด ๆ ในเครื่อง; การPolling ความคืบหน้าหลังส่งงานจะพกพาเพียง `status_token` ของครั้งนั้น ไม่ส่งคีย์ซ้ำอีก; รายงานการตรวจสอบสาธารณะที่สร้างขึ้นจะซ่อน API Key, เส้นทางปลายทางดิบ และเนื้อหาบทสนทนาตัวอย่างดิบโดยอัตโนมัติ สำหรับผู้ให้บริการ API ที่ไม่คุ้นเคย ยังคงแนะนำให้ใช้ API Key ยอดเงินต่ำหรือคีย์ทดสอบเฉพาะ
- **หลักเกณฑ์การตรวจสอบที่เข้มงวดและเป็นกลาง**: การตรวจสอบอิงจากการเปรียบเทียบ**การสุ่มตัวอย่างอิสระหลายรอบ**กับ**ตัวอย่างอ้างอิงอย่างเป็นทางการ**; ข้อสรุปแยกอย่างเข้มงวดระหว่าง "ตัวตนตรงกัน" "ตัวตนไม่ตรงกัน" และ "ไม่สามารถตัดสินได้" เมื่อตรวจพบ "ตัวตนไม่ตรงกัน" จะนำเสนอเฉพาะข้อสรุปสาธารณะตามความเป็นจริงเท่านั้น ไม่คาดเดารุ่นพื้นฐานโดยไม่มีหลักฐาน และไม่เผยแพร่คะแนนความหน่วงหรือความเสถียรของผู้ให้บริการ API

---
## ระบบนิเวศโอเพนซอร์สของ Mozhenzhen

> **ข้อมูล ณ วันที่ · 2026-12-23** · [ตารางที่อัปเดตทุกวัน](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| รีโพซิทอรี / ทางเข้า | จุดเด่น | สถานการณ์การใช้งาน |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | หน้าแบรนด์หลัก | ทำความเข้าใจความสามารถทั้งเว็บไซต์ของ Mozhenzhen อย่างรวดเร็ว (ครอบคลุมผู้ให้บริการ API `10,900+` ราย และคลังโมเดลสาธารณะ `1,300+` รายการ) พร้อมทางเข้าความร่วมมือกับพันธมิตรโอเพนซอร์ส |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | คลังข้อมูลเปรียบเทียบราคาสาธารณะที่ซิงก์ทุกวัน | ตรวจดูแพ็กเกจที่วางจำหน่าย `143` รายการ โควตาฟรีอย่างเป็นทางการ `124` รายการ รีเลย์ฟรี `103` แห่ง และตารางข้อมูลเครดิตคลาวด์สำหรับสตาร์ทอัพแบบไม่มีหุ้น `30` รายการ |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill และ MCP อย่างเป็นทางการ | เชื่อมต่อเครื่องมือค้นหาข้อมูลสาธารณะแบบอ่านอย่างเดียวที่ไม่ต้องใช้คีย์ `22` รายการ ให้กับ Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/th/verify)** | การตรวจสอบโมเดลและเปรียบเทียบรายงานบนเว็บ | เริ่มการตรวจสอบโมเดลในเบราว์เซอร์ หรือเปิด [เปรียบเทียบรายงานบนหน้าจอเดียวกัน](https://mozhenzhen.com/th/reports/compare) เพื่อแชร์ให้ทีม |

---

## การทดสอบในเครื่องและสัญญาอนุญาตโอเพนซอร์ส

```bash
npm test
```

- ยินดีต้อนรับให้อ่าน [คู่มือการมีส่วนร่วม](../../CONTRIBUTING.md) หรือส่ง Bug และข้อเสนอแนะผ่าน [เทมเพลตแจ้งปัญหา](../../.github/ISSUE_TEMPLATE/bug-report.md)
- รีโพซิทอรีนี้เปิดซอร์สภายใต้ [MIT License](../../LICENSE)
