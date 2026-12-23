<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Alat uji keaslian model AI dan Penyedia API melalui command line" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Sebelum beli AI, cek Mozhenzhen dulu — alat verifikasi model AI dan Penyedia API lewat command line tanpa dependensi</h3>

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
  <a href="https://mozhenzhen.com/id">Situs resmi mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">Halaman GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Repositori data perbandingan publik</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill dan MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI verifikasi command line</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/id/verify)** alat verifikasi command line ringan open source resmi (perintah: `mzz` / `mozhenzhen`). Tanpa dependensi pihak ketiga, berbasis modul bawaan Node.js ≥ 18 `fetch`, cukup satu baris perintah di terminal untuk memulai uji keaslian model Penyedia API, pemeriksaan menyeluruh, dan perbandingan laporan multi-situs dalam satu layar.

> **Posisi netral**: gratis untuk pengguna · tidak menjual layanan AI sendiri · peringkat tidak berbayar · sumber dapat diperiksa

> **Mozhenzhen tidak memungut biaya verifikasi. Panggilan API nyata memakai kuota dan penyedia dapat mengenakan biaya. Pemeriksaan lengkap dan konteks panjang memakai lebih banyak kuota. Perbandingan langsung memakai kuota kedua akun.**
>
> Jika model belum dipilih, konfirmasikan pengiriman kunci untuk mengambil daftar, lalu konfirmasikan verifikasi. Tekan Enter untuk membatalkan. Gunakan `--yes` hanya untuk memberikan izin di muka.

---

## Mengapa memakai verifikasi command line

| Tanpa dependensi eksternal, kode transparan | Deteksi otomatis konfigurasi lokal | Konfirmasi penyamaran eksplisit sebelum pengiriman | Pemeriksaan menyeluruh dan perbandingan sejajar |
| :--- | :--- | :--- | :--- |
| Tidak menggunakan paket npm pihak ketiga apa pun, hanya pustaka standar bawaan Node.js ≥ 18, seluruh logika tersebar jelas di `bin/` dan `lib/`, dapat langsung dibaca dan diaudit sebelum digunakan. | Mendukung pembacaan variabel lingkungan saat ini, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`), dan Gemini CLI (`~/.gemini/.env`) sesuai kebutuhan, dengan penyaringan otomatis kunci placeholder. | Sebelum pengiriman, menampilkan domain tujuan dan pratinjau tersamarkan di terminal (misalnya `sk-a****5678`), menunggu konfirmasi `[y/N]`; pada lingkungan non-interaktif tanpa `--yes` akan langsung menolak pengiriman. | Mendukung sampling independen multi-putaran dibandingkan sampel dasar resmi, deteksi input tersembunyi dan watermark tak kasatmata, pengujian biaya cache dan panjang konteks, deteksi kompatibilitas alat coding, serta perbandingan sejajar dua situs secara bersamaan. |

---

## Mulai dalam satu langkah

> **Catatan instalasi**: Alat ini didistribusikan langsung melalui repositori GitHub (tanpa dependensi eksternal), dapat dipasang dan dijalankan dengan salah satu cara berikut.

### 1. Instalasi (pilih salah satu, memerlukan Node.js ≥ 18)

```bash
# Metode A: Instal global langsung melalui GitHub (direkomendasikan, otomatis mendaftarkan perintah mzz dan mozhenzhen)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# Metode B: Kloning kode sumber lalu jalankan langsung atau tautkan secara lokal
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# Jika ingin langsung menggunakan perintah mzz secara global
npm link
```

### 2. Memulai verifikasi dan contoh keluaran terminal

```bash
# Membaca konfigurasi Claude Code di mesin ini dan memulai pemeriksaan menyeluruh (sebelum dikirim akan menampilkan info tersamarkan dan menunggu konfirmasi)
mzz verify --from-claude --full
```

Keluaran terminal di bawah ini hanya ilustrasi.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: Sampling Independen (40%)
  claude-sonnet-4-6: Selesai (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : Identitas Cocok (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K Lulus
Thinking : Tanda Tangan Normal
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## Alur data dan batas keamanan

```mermaid
flowchart LR
    A["Pembacaan parameter atau konfigurasi lokal<br/>--url/--key atau --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Pratinjau tersamarkan lokal dan konfirmasi<br/>Menampilkan host dan sk-a****5678, tidak disimpan ke disk, tidak menulis log"]
    B -->|"Koneksi HTTPS langsung setelah pengguna mengonfirmasi [y/N]"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Mesin uji keaslian Mozhenzhen<br/>Sampling independen berulang dibandingkan dengan sampel acuan resmi"]
    D -->|"Hanya polling progres dengan status_token"| E["Ringkasan terstruktur terminal dan laporan publik tersamarkan<br/>https://mozhenzhen.com/reports/..."]
```

---

## Referensi cepat perintah umum

### 1. Memulai uji keaslian model (`mzz verify`)

```bash
# Uji keaslian standar: konektivitas, spesifikasi API, input tersembunyi, watermark tak terlihat, kepatuhan instruksi sistem, dan verifikasi identitas model
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# Pemeriksaan menyeluruh: menambahkan pengukuran penagihan cache Prompt Cache, panjang konteks nyata, pengujian multimodal/pemanggilan alat, dan kompatibilitas klien
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# Menguji tambahan tingkat konteks sangat panjang 400K / 1M dan menampilkan keluaran dalam format JSON (memudahkan integrasi skrip atau CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# Menguji beberapa model sekaligus (dipisahkan koma); jika --model dihilangkan, model yang dapat diuji di endpoint akan didaftarkan terlebih dahulu untuk dipilih secara interaktif
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# Membaca konfigurasi mesin lokal dengan satu klik (pratinjau tersamarkan dan konfirmasi sebelum dikirim)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. Perbandingan multi-penyedia dan perbandingan laporan sejajar (`mzz compare`)

```bash
# Membandingkan langsung 2–3 laporan publik yang sudah ada (mendukung ID laporan atau URL laporan lengkap)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# Menguji model yang sama secara paralel pada dua Penyedia API, lalu otomatis menampilkan tabel perbandingan di terminal serta tautan perbandingan berdampingan di halaman web
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

Laporan publik dapat dibaca tanpa kunci. Keluaran terminal di bawah ini hanya ilustrasi.

```text
Report ID      | EXAMPLE-A               | EXAMPLE-B
---------------+-------------------------+--------------------------
Provider       | RelayExampleA (default) | RelayExampleB (discount)
Model          | Claude Sonnet 4.6       | Claude Sonnet 4.6
Verdict        | Identitas Cocok (98)    | Identitas Cocok (96)
Protocol       | anthropic_messages      | chat_completions
Hidden Input   | Clean                   | +~3800t
Output Purity  | Clean                   | Clean
System Prompt  | Followed                | Followed
Prompt Cache   | 96% (normal)            | 0% (attention)
Context Window | 200K Lulus              | 128K Lulus
Thinking/Sig   | Tanda Tangan Normal     | Tanda Tangan Normal
Vision / PDF   | -                       | -

Side-by-side web view: …
```

### 3. Membaca laporan publik mana pun di terminal (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>Perluas untuk melihat seluruh parameter command line dan variabel lingkungan (konsisten dengan <code>mzz --help</code>)</summary>

| Parameter / Variabel Lingkungan | Keterangan |
| :--- | :--- |
| `--url <url>` | Base URL Penyedia API (otomatis menormalkan sufiks `/chat/completions`, `/messages`, `/models`; endpoint `/responses` dipertahankan apa adanya) |
| `--key <api-key>` | API Key untuk verifikasi kali ini (juga dapat dibaca melalui parameter `--from-*`) |
| `--model <m1,m2>` | Kode model yang akan diverifikasi (dipisahkan koma); jika dihilangkan, terlebih dahulu menanyakan daftar model yang dapat diverifikasi di bawah endpoint |
| `--full` | Mengaktifkan pemeriksaan menyeluruh (menambahkan pengujian khusus biaya cache `usage_cache`, panjang konteks `context_truth`, dan kemampuan `capability`) |
| `--extended-context` | Bersama `--full` menguji tambahan tingkat konteks panjang `400K` / `1M` |
| `--no-compat` | Melewati pengujian kompatibilitas integrasi perangkat lunak seperti Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Mode protokol antarmuka: `auto` (default) \| `responses` \| `chat_completions` |
| `--group <name>` | Label nama grup Penyedia API opsional |
| `--from-env` | Dibaca dari variabel lingkungan Shell saat ini (dikenali dalam urutan Anthropic / OpenAI / Gemini, kunci placeholder diabaikan otomatis) |
| `--from-claude` | Membaca endpoint, kunci, dan model default dari `~/.claude/settings.json` lokal |
| `--from-codex` | Dibaca dari `~/.codex/config.toml` lokal dan variabel lingkungan `env_key` yang sesuai (dikenali otomatis `wire_api = "responses"`) |
| `--from-gemini` | Dibaca dari `~/.gemini/.env` lokal dan variabel lingkungan yang sesuai |
| `--yes`, `-y` | Melewati konfirmasi interaktif `[y/N]` (untuk skrip atau CI) |
| `--json` | Menghasilkan keluaran hasil dalam format JSON terstruktur ke `stdout` |
| `--site <url>` | Menimpa alamat situs Mozhenzhen (default `https://mozhenzhen.com`, juga dapat ditimpa melalui variabel lingkungan `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | Menampilkan informasi bantuan perintah lengkap |

</details>

---

## Keamanan, privasi, dan standar verifikasi

- **Terpisah ketat dari MCP baca-saja tanpa kunci**: MCP publik Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) tetap 100% tanpa kunci dan sepenuhnya baca-saja. CLI ini adalah klien verifikasi aktif independen, hanya ketika Anda menjalankan `mzz verify` atau `mzz compare` daring, ia terhubung langsung via HTTPS ke `https://mozhenzhen.com/api/mzz/verification-jobs` (jika `--model` dihilangkan, akan terlebih dahulu memanggil `/api/mzz/verification-models` untuk mengambil daftar model yang dapat diverifikasi di bawah endpoint tersebut).
- **Konfirmasi penyamaran eksplisit dan intersepsi non-TTY**: Saat menggunakan `--from-claude`, `--from-codex`, `--from-gemini`, atau `--from-env`, CLI hanya membaca satu sumber yang Anda tentukan secara eksplisit, dan otomatis menyaring kunci placeholder umum; sebelum pengiriman akan menampilkan domain tujuan dan pratinjau kunci tersamarkan di `stderr` (`sk-a****5678`), terminal interaktif memerlukan konfirmasi `[y/N]`, pada lingkungan non-TTY jika `--yes` tidak diberikan secara eksplisit akan langsung dihentikan, guna mencegah kebocoran kunci yang tidak disengaja.
- **Tidak disimpan ke disk, laporan publik otomatis tersamarkan**: Alat ini tidak menulis API Key ke file atau log lokal mana pun; polling progres setelah pengiriman tugas hanya membawa `status_token` kali ini, tidak mengirim ulang kunci; laporan verifikasi publik yang dihasilkan otomatis menyembunyikan API Key, jalur endpoint mentah, dan konten percakapan sampling mentah. Untuk Penyedia API yang belum dikenal, tetap disarankan menggunakan API Key saldo rendah atau khusus pengujian.
- **Standar verifikasi yang ketat dan objektif**: Verifikasi didasarkan pada **sampling independen multi-putaran** dan perbandingan dengan **sampel dasar resmi**; kesimpulan secara ketat membedakan "identitas konsisten", "identitas tidak sesuai", dan "tidak dapat disimpulkan", saat mendeteksi "identitas tidak sesuai" hanya menyajikan kesimpulan publik apa adanya, tanpa spekulasi tanpa dasar atas model dasar, dan tidak mempublikasikan skor latensi atau stabilitas Penyedia API.

---
## Ekosistem Open Source Mozhenzhen

> **Data per · 2026-12-23** · [Tabel yang diperbarui setiap hari](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| Repositori / Pintu Masuk | Posisi | Skenario Penggunaan |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Halaman utama brand | Memahami kemampuan seluruh situs Mozhenzhen secara cepat (mencakup `10,900+` Penyedia API dan `1,300+` profil model publik) serta pintu masuk kerja sama mitra open source |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Repositori data perbandingan harga publik yang disinkronkan setiap hari | Menelusuri tabel data `143` paket yang dijual, `124` item kuota gratis resmi, `103` relay gratis, dan `30` item kredit cloud startup tanpa ekuitas |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill dan MCP resmi | Menghubungkan `22` alat kueri publik hanya-baca tanpa kunci ke Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/id/verify)** | Uji keaslian model versi web dan perbandingan laporan | Menjalankan uji keaslian model di browser atau membuka [Perbandingan laporan berdampingan](https://mozhenzhen.com/id/reports/compare) untuk dibagikan ke tim |

---

## Pengujian Lokal dan Lisensi Open Source

```bash
npm test
```

- Silakan baca [Panduan kontribusi](../../CONTRIBUTING.md) atau kirim Bug dan saran perbaikan melalui [Templat laporan masalah](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Repositori ini bersumber terbuka di bawah [MIT License](../../LICENSE).
