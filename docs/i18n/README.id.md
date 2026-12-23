<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Alat CLI uji keaslian model AI dan Penyedia API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Sebelum beli AI, cek Mozhenzhen dulu — Alat CLI tanpa dependensi untuk uji keaslian model AI dan Penyedia API</h3>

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
  <a href="README.th.md">ไทย</a> ·
  <strong>Bahasa Indonesia</strong>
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
  <a href="https://mozhenzhen.com/id">Situs Resmi mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">Beranda GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Repositori Data Perbandingan Harga Publik</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill & MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI Uji Keaslian</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/id/verify)** adalah alat CLI uji keaslian resmi yang ringan dan bersumber terbuka (perintah: `mzz` / `mozhenzhen`). Tanpa dependensi pihak ketiga, dibangun di atas `fetch` bawaan Node.js ≥ 18. Cukup dengan satu perintah di terminal untuk memulai uji keaslian model Penyedia API, pemeriksaan menyeluruh, dan perbandingan laporan multi-penyedia dalam satu layar.

> **Posisi Netral**: Gratis untuk pengguna · Tidak menjual layanan AI sendiri · Peringkat tidak berbayar · Sumber dapat diverifikasi

---

## Mengapa Menggunakan CLI untuk Uji Keaslian

| Tanpa dependensi eksternal, kode sumber transparan | Deteksi otomatis konfigurasi lokal | Konfirmasi eksplisit dengan penyamaran sebelum dikirim | Pemeriksaan menyeluruh & perbandingan sejajar satu layar |
| :--- | :--- | :--- | :--- |
| Tidak menyertakan paket npm pihak ketiga apa pun, hanya menggunakan pustaka standar bawaan Node.js ≥ 18. Seluruh logika terstruktur rapi di `bin/` dan `lib/`, sehingga dapat langsung diaudit sebelum digunakan. | Mendukung pembacaan sesuai permintaan dari variabel lingkungan saat ini, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`), dan Gemini CLI (`~/.gemini/.env`), serta memfilter kunci placeholder secara otomatis. | Sebelum dikirim, terminal menampilkan domain tujuan dan pratinjau tersamarkan (seperti `sk-a****5678`), lalu menunggu konfirmasi `[Y/n]`; pada lingkungan non-interaktif tanpa `--yes`, pengiriman langsung ditolak. | Mendukung pengambilan sampel independen multi-putaran yang dibandingkan dengan tolok ukur referensi resmi, pemeriksaan input tersembunyi dan watermark tak terlihat, pengujian aktual penagihan cache dan panjang konteks, uji kompatibilitas alat pemrograman, serta perbandingan sejajar bersamaan untuk dua penyedia. |

---

## Mulai Cepat dalam Satu Langkah

> **Catatan Instalasi**: Alat ini didistribusikan langsung melalui repositori GitHub (tanpa dependensi eksternal) dan dapat langsung diinstal serta dijalankan dengan salah satu cara berikut.

### 1. Instalasi (pilih salah satu, membutuhkan Node.js ≥ 18)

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

### 2. Memulai Uji Keaslian & Contoh Output Terminal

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

## Alur Data & Batasan Keamanan

```mermaid
flowchart LR
    A["Baca parameter atau konfigurasi lokal<br/>--url/--key atau --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Pratinjau tersamar & konfirmasi lokal<br/>Tampilkan host & sk-a****5678, tanpa simpan ke disk/log"]
    B -->|"Koneksi langsung HTTPS setelah konfirmasi [Y/n]"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>Kirim key hanya untuk verifikasi kali ini"]
    C --> D["Mesin verifikasi Mozhenzhen<br/>Sampling independen multi-putaran vs tolok ukur resmi"]
    D -->|"Polling progres hanya dengan status_token"| E["Ringkasan terstruktur di terminal & laporan publik tersamar<br/>https://mozhenzhen.com/reports/..."]
```

---

## Referensi Cepat Perintah Umum

### 1. Memulai Uji Keaslian Model (`mzz verify`)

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

### 2. Perbandingan Multi-Penyedia & Laporan Satu Layar (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

Contoh output tabel perbandingan di terminal:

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

### 3. Membaca Laporan Publik Mana Pun di Terminal (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>Buka untuk melihat semua parameter CLI dan variabel lingkungan (sesuai dengan <code>mzz --help</code>)</summary>

| Parameter / Variabel Lingkungan | Keterangan |
| :--- | :--- |
| `--url <url>` | Base URL Penyedia API (menormalisasi akhiran `/chat/completions`, `/messages`, `/models` secara otomatis; endpoint `/responses` dipertahankan apa adanya) |
| `--key <api-key>` | API Key yang digunakan untuk uji keaslian kali ini (juga dapat dibaca melalui parameter `--from-*`) |
| `--model <m1,m2>` | ID model yang akan diuji (dipisahkan koma); jika dikosongkan, akan menanyakan daftar model yang dapat diuji pada endpoint tersebut terlebih dahulu |
| `--full` | Mengaktifkan pemeriksaan menyeluruh (menambahkan pengujian khusus penagihan cache `usage_cache`, panjang konteks `context_truth`, dan kemampuan `capability`) |
| `--extended-context` | Digunakan bersama `--full` untuk menambahkan pengujian tingkat konteks ultra-panjang `400K` / `1M` |
| `--no-compat` | Melewati pengujian aktual kompatibilitas integrasi perangkat lunak seperti Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Mode protokol antarmuka: `auto` (default) \| `responses` \| `chat_completions` |
| `--group <name>` | Label nama grup Penyedia API opsional |
| `--from-env` | Membaca dari variabel lingkungan Shell saat ini (dikenali berurutan dari Anthropic / OpenAI / Gemini, mengabaikan kunci placeholder secara otomatis) |
| `--from-claude` | Membaca endpoint, kunci, dan model default dari `~/.claude/settings.json` lokal |
| `--from-codex` | Membaca dari `~/.codex/config.toml` lokal dan variabel lingkungan `env_key` terkait (mengenali `wire_api = "responses"` secara otomatis) |
| `--from-gemini` | Membaca dari `~/.gemini/.env` lokal dan variabel lingkungan terkait |
| `--yes`, `-y` | Melewati konfirmasi interaktif `[Y/n]` (untuk skrip atau CI) |
| `--json` | Menampilkan hasil dalam format JSON terstruktur ke `stdout` |
| `--site <url>` | Menimpa alamat situs Mozhenzhen (default `https://mozhenzhen.com`, juga dapat ditimpa melalui variabel lingkungan `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Mencetak informasi bantuan perintah lengkap |

</details>

---

## Keamanan, Privasi & Metodologi Uji Keaslian

- **Terisolasi Ketat dari MCP Baca-Saja Tanpa Kunci**: MCP publik Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) tetap 100% tanpa kunci dan murni baca-saja. CLI ini adalah klien uji keaslian aktif yang terpisah, dan hanya terhubung langsung melalui HTTPS ke `https://mozhenzhen.com/api/mzz/verification-jobs` saat Anda menjalankan `mzz verify` atau `mzz compare` daring (jika `--model` dikosongkan, CLI akan memanggil `/api/mzz/verification-models` terlebih dahulu untuk mengambil daftar model yang dapat diuji pada endpoint tersebut).
- **Konfirmasi Eksplisit dengan Penyamaran & Pemblokiran Non-TTY**: Saat menggunakan `--from-claude`, `--from-codex`, `--from-gemini`, atau `--from-env`, CLI hanya membaca satu sumber yang Anda tentukan secara eksplisit dan memfilter kunci placeholder umum secara otomatis; sebelum mengirim, CLI menampilkan domain tujuan dan pratinjau kunci tersamarkan (`sk-a****5678`) di `stderr`, terminal interaktif memerlukan konfirmasi `[Y/n]`, dan di lingkungan non-TTY akan langsung dibatalkan jika `--yes` tidak diberikan secara eksplisit guna mencegah kebocoran kunci yang tidak disengaja.
- **Tanpa Penyimpanan Lokal & Penyamaran Otomatis pada Laporan Publik**: Alat ini tidak menulis API Key ke berkas lokal atau log mana pun; polling progres setelah pengiriman tugas hanya membawa `status_token` sesi tersebut tanpa mengirim ulang kunci; laporan uji keaslian publik yang dihasilkan secara otomatis menyembunyikan API Key, jalur endpoint asli, serta konten percakapan sampel asli. Untuk Penyedia API yang belum dikenal, tetap disarankan menggunakan API Key khusus pengujian atau bersaldo rendah.
- **Metodologi Uji Keaslian yang Ketat dan Objektif**: Uji keaslian didasarkan pada **pengambilan sampel independen multi-putaran** dan perbandingan dengan **tolok ukur referensi resmi**; kesimpulan membedakan secara tegas antara "identitas cocok", "ketidakcocokan identitas", dan "tidak dapat disimpulkan". Ketika "ketidakcocokan identitas" terdeteksi, laporan hanya menyajikan kesimpulan publik apa adanya tanpa berspekulasi tanpa dasar mengenai model dasar di baliknya, dan tidak mempublikasikan skor latensi maupun stabilitas Penyedia API.

---
## Ekosistem Sumber Terbuka Mozhenzhen

| Repositori / Akses | Peran | Skenario Penggunaan |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Beranda Merek | Mengenal sekilas seluruh kapabilitas Mozhenzhen (mencakup `10,900+` Penyedia API dan `1,300+` profil model publik) serta pintu masuk kemitraan sumber terbuka |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Repositori data publik perbandingan harga yang disinkronkan harian | Mengakses tabel data `141` paket aktif, `124` kuota gratis resmi, `102` Relay gratis, dan `30` kredit cloud startup tanpa ekuitas |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill & MCP Resmi | Menghubungkan `22` alat kueri publik baca-saja tanpa kunci API ke Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/id/verify)** | Uji keaslian model & perbandingan laporan versi web | Menjalankan uji keaslian model di browser atau membuka [perbandingan laporan berdampingan](https://mozhenzhen.com/id/reports/compare) untuk dibagikan kepada tim |

---

## Pengujian Lokal & Lisensi Sumber Terbuka

```bash
npm test
```

- Silakan baca [Panduan Kontribusi](../../CONTRIBUTING.md) atau kirimkan laporan bug dan saran perbaikan melalui [Templat Laporan Masalah](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Repositori ini bersifat sumber terbuka di bawah [MIT License](../../LICENSE).
