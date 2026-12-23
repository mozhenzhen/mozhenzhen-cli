<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Công cụ dòng lệnh kiểm định mô hình AI và nhà cung cấp API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Trước khi mua AI, tra cứu Mozhenzhen trước — công cụ dòng lệnh không phụ thuộc kiểm định mô hình AI và nhà cung cấp API</h3>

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
  <strong>Tiếng Việt</strong> ·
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
  <a href="https://mozhenzhen.com/vi">Trang chủ mozhenzhen.com</a> ·
  <a href="https://github.com/mozhenzhen">Trang GitHub</a> ·
  <a href="https://github.com/mozhenzhen/ai-pricing-and-free-quota">Kho dữ liệu so sánh giá công khai</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-skill">Agent Skill và MCP</a> ·
  <a href="https://github.com/mozhenzhen/mozhenzhen-cli"><strong>CLI kiểm định dòng lệnh</strong></a>
</p>

---

**[Mozhenzhen](https://mozhenzhen.com/vi/verify)** là công cụ kiểm định dòng lệnh nhẹ, mã nguồn mở chính thức (lệnh: `mzz` / `mozhenzhen`). Không phụ thuộc bên thứ ba, dựa trên `fetch` gốc của Node.js ≥ 18, chỉ với một dòng lệnh trong terminal là có thể khởi chạy kiểm định mô hình của nhà cung cấp API, kiểm tra toàn diện và so sánh báo cáo nhiều nhà cung cấp trên cùng một màn hình.

> **Lập trường trung lập**: miễn phí cho người dùng · bản thân không bán dịch vụ AI · xếp hạng không thu phí · nguồn có thể đối chiếu

> **Mozhenzhen không thu phí xác minh. Lệnh gọi API thực tế tiêu tốn hạn mức và nhà cung cấp có thể tính phí. Kiểm tra toàn diện và ngữ cảnh dài tốn nhiều hơn. So sánh trực tiếp dùng hạn mức của cả hai bên.**
>
> Nếu chưa chọn mô hình, hãy xác nhận gửi khóa để lấy danh sách rồi xác nhận bước kiểm tra. Nhấn Enter để hủy. Chỉ dùng `--yes` khi đồng ý trước.

---

## Vì sao nên kiểm định bằng dòng lệnh

| Không phụ thuộc bên ngoài, mã nguồn minh bạch | Tự nhận diện cấu hình trên máy | Xác nhận che dữ liệu rõ ràng trước khi gửi | Kiểm tra toàn diện và so sánh ngang trên cùng màn hình |
| :--- | :--- | :--- | :--- |
| Không dùng bất kỳ gói npm bên thứ ba nào, chỉ dùng thư viện chuẩn tích hợp của Node.js ≥ 18, toàn bộ logic phân bố rõ ràng trong `bin/` và `lib/`, có thể đọc thẳng để kiểm toán trước khi dùng. | Hỗ trợ đọc biến môi trường hiện tại theo nhu cầu, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) và Gemini CLI (`~/.gemini/.env`), tự động lọc khóa giữ chỗ. | Trước khi gửi, hiển thị trên terminal tên miền đích và bản xem trước đã che dữ liệu (ví dụ `sk-a****5678`), chờ xác nhận bằng `[y/N]`; ở môi trường không tương tác, nếu không truyền `--yes` sẽ từ chối gửi. | Hỗ trợ nhiều vòng lấy mẫu độc lập đối chiếu với mẫu chuẩn chính thức, dò đầu vào ẩn và dấu vết ẩn, đo thực tế tính phí bộ nhớ đệm và độ dài ngữ cảnh, kiểm tra tương thích công cụ lập trình và so sánh ngang song song hai nhà cung cấp. |

---

## Bắt đầu trong một bước

> **Hướng dẫn cài đặt**: công cụ này được phân phối trực tiếp qua kho GitHub (không phụ thuộc bên ngoài), có thể cài và chạy ngay bằng bất kỳ cách nào dưới đây.

### 1. Cài đặt (chọn một trong các cách, yêu cầu Node.js ≥ 18)

```bash
# Cách A: Cài đặt toàn cục trực tiếp qua GitHub (khuyến nghị, tự động đăng ký lệnh mzz và mozhenzhen)
npm install -g github:mozhenzhen/mozhenzhen-cli
mzz --help
```

```bash
# Cách B: Sao chép mã nguồn để chạy trực tiếp hoặc liên kết cục bộ
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help

# Nếu cần dùng trực tiếp lệnh mzz toàn cục
npm link
```

### 2. Khởi chạy kiểm định và ví dụ kết quả trên terminal

```bash
# Đọc cấu hình Claude Code trên máy và khởi chạy kiểm tra toàn diện (trước khi gửi sẽ hiển thị bản xem trước đã che thông tin và chờ xác nhận)
mzz verify --from-claude --full
```

Kết quả trong thiết bị đầu cuối chỉ để minh họa.

```text
Ready to submit verification to https://mozhenzhen.com:
  Config source : claude-settings
  Endpoint host : api.example.com
  API Key       : sk-a****5678 (masked preview)
  Models        : claude-sonnet-4-6
  Plan          : Full Checkup
Real API calls. Each provider may charge for usage. Full and extended checks use more tokens.
Proceed? [y/N] y
  claude-sonnet-4-6: Lấy mẫu độc lập (40%)
  claude-sonnet-4-6: Hoàn tất (100%)

=== Mozhenzhen Verification Report: EXAMPLE-A ===
Provider : RelayExampleA (default)
Model    : Claude Sonnet 4.6  [Full Checkup]
Verdict  : Danh tính khớp (model 98/100, brand 100/100)
Protocol : anthropic_messages
HiddenIn : Clean (no notable hidden prompt overhead)
Purity   : Clean
SysPrompt: Followed
Cache    : normal (96%)
Context  : 200K Đạt
Thinking : Chữ ký hợp lệ
Clients  : Claude Code: OK | Cursor: OK
Report   : …
```

---

## Luồng dữ liệu và ranh giới an toàn

```mermaid
flowchart LR
    A["Đọc tham số hoặc cấu hình cục bộ<br/>--url/--key hoặc --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Xem trước và xác nhận bản đã che thông tin cục bộ<br/>Hiển thị host và sk-a****5678, không ghi đĩa, không ghi log"]
    B -->|"Sau khi người dùng xác nhận [y/N], kết nối HTTPS trực tiếp"| C["POST /api/mzz/verification-models (0–1)<br/>POST /api/mzz/verification-jobs"]
    C --> D["Bộ máy kiểm định Mozhenzhen<br/>Nhiều vòng lấy mẫu độc lập và so sánh với mẫu chuẩn chính thức"]
    D -->|"Chỉ dùng status_token để hỏi tiến độ"| E["Tóm tắt có cấu trúc trên terminal và báo cáo công khai đã che thông tin<br/>https://mozhenzhen.com/reports/..."]
```

---

## Tra cứu nhanh các lệnh thường dùng

### 1. Khởi chạy kiểm định mô hình (`mzz verify`)

```bash
# Kiểm định tiêu chuẩn: kết nối, tuân thủ giao diện, đầu vào ẩn, thủy vân ẩn, tuân thủ chỉ dẫn hệ thống và xác minh danh tính mô hình
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6

# Kiểm tra toàn diện: bổ sung tính phí bộ nhớ đệm Prompt Cache, độ dài ngữ cảnh thực, kiểm thử thực tế đa phương thức/gọi công cụ và khả năng tương thích ứng dụng khách
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full

# Kiểm tra thêm các mức ngữ cảnh siêu dài 400K / 1M và xuất định dạng JSON (thuận tiện tích hợp script hoặc CI)
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6 --full --extended-context --json

# Kiểm định đồng thời nhiều mô hình (phân tách bằng dấu phẩy); khi bỏ qua --model sẽ liệt kê trước các mô hình có thể kiểm định tại endpoint để chọn tương tác
mzz verify --url https://api.example.com/v1 --key sk-your-test-key --model claude-sonnet-4-6,claude-opus-4-6

# Đọc cấu hình cục bộ chỉ bằng một lệnh (xem trước đã che thông tin và chờ xác nhận trước khi gửi)
mzz verify --from-claude --full
mzz verify --from-codex
mzz verify --from-gemini
mzz verify --from-env
```

### 2. So sánh ngang nhiều nhà cung cấp và đối chiếu báo cáo trên cùng màn hình (`mzz compare`)

```bash
# So sánh trực tiếp 2–3 báo cáo công khai đã có (hỗ trợ ID báo cáo hoặc URL báo cáo đầy đủ)
mzz compare MZZR20261223124529D8FACE MZZR202612231134494DC436

# Kiểm định song song cùng một mô hình với hai nhà cung cấp API, sau khi kết thúc tự động xuất bảng so sánh trên terminal và liên kết so sánh cùng màn hình trên web
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full
```

Không cần khóa để đọc báo cáo công khai. Kết quả trong thiết bị đầu cuối chỉ để minh họa.

```text
Report ID      | EXAMPLE-A               | EXAMPLE-B
---------------+-------------------------+--------------------------
Provider       | RelayExampleA (default) | RelayExampleB (discount)
Model          | Claude Sonnet 4.6       | Claude Sonnet 4.6
Verdict        | Danh tính khớp (98)     | Danh tính khớp (96)
Protocol       | anthropic_messages      | chat_completions
Hidden Input   | Clean                   | +~3800t
Output Purity  | Clean                   | Clean
System Prompt  | Followed                | Followed
Prompt Cache   | 96% (normal)            | 0% (attention)
Context Window | 200K Đạt                | 128K Đạt
Thinking/Sig   | Chữ ký hợp lệ           | Chữ ký hợp lệ
Vision / PDF   | -                       | -

Side-by-side web view: …
```

### 3. Đọc bất kỳ báo cáo công khai nào ngay trên terminal (`mzz report`)

```bash
mzz report MZZR20261223124529D8FACE
mzz report https://mozhenzhen.com/reports/MZZR20261223124529D8FACE --json
```

<details>
<summary>Mở rộng để xem toàn bộ tham số dòng lệnh và biến môi trường (đồng bộ với <code>mzz --help</code>)</summary>

| Tham số / Biến môi trường | Mô tả |
| :--- | :--- |
| `--url <url>` | Base URL của nhà cung cấp API (tự động chuẩn hóa hậu tố `/chat/completions`, `/messages`, `/models`; endpoint `/responses` giữ nguyên) |
| `--key <api-key>` | API Key dùng cho lần kiểm định này (cũng có thể đọc qua tham số `--from-*`) |
| `--model <m1,m2>` | Mã mô hình cần kiểm định (phân tách bằng dấu phẩy); nếu bỏ qua sẽ truy vấn trước danh sách mô hình có thể kiểm định dưới endpoint |
| `--full` | Bật kiểm tra toàn diện (bổ sung bài kiểm tra chuyên biệt về tính phí bộ nhớ đệm `usage_cache`, độ dài ngữ cảnh `context_truth` và năng lực `capability`) |
| `--extended-context` | Kết hợp với `--full` để kiểm tra thêm mức ngữ cảnh siêu dài `400K` / `1M` |
| `--no-compat` | Bỏ qua kiểm tra thực tế tương thích tích hợp các phần mềm như Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Chế độ giao thức API: `auto` (mặc định) \| `responses` \| `chat_completions` |
| `--group <name>` | Nhãn tên nhóm nhà cung cấp API tùy chọn |
| `--from-env` | Đọc từ biến môi trường của Shell hiện tại (nhận diện theo thứ tự Anthropic / OpenAI / Gemini, tự động bỏ qua khóa giữ chỗ) |
| `--from-claude` | Đọc endpoint, khóa và mô hình mặc định từ `~/.claude/settings.json` trên máy |
| `--from-codex` | Đọc từ `~/.codex/config.toml` trên máy và biến môi trường `env_key` tương ứng (tự động nhận diện `wire_api = "responses"`) |
| `--from-gemini` | Đọc từ `~/.gemini/.env` trên máy và biến môi trường tương ứng |
| `--yes`, `-y` | Bỏ qua xác nhận `[y/N]` tương tác (dùng cho script hoặc CI) |
| `--json` | Xuất kết quả dạng JSON có cấu trúc ra `stdout` |
| `--site <url>` | Ghi đè địa chỉ trang Mozhenzhen (mặc định `https://mozhenzhen.com`, cũng có thể ghi đè qua biến môi trường `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | In thông tin trợ giúp đầy đủ của lệnh |

</details>

---

## Bảo mật, quyền riêng tư và tiêu chí kiểm định

- **Tách biệt hoàn toàn với MCP chỉ đọc không cần khóa**: MCP công khai của Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) giữ 100% không cần khóa, thuần chỉ đọc. CLI này là client kiểm định chủ động độc lập, chỉ khi bạn chạy `mzz verify` hoặc `mzz compare` trực tuyến, nó mới kết nối trực tiếp qua HTTPS tới `https://mozhenzhen.com/api/mzz/verification-jobs` (nếu bỏ qua `--model`, trước tiên sẽ gọi `/api/mzz/verification-models` để lấy danh sách mô hình có thể kiểm định dưới endpoint đó).
- **Xác nhận che dữ liệu rõ ràng và chặn ở môi trường không TTY**: Khi dùng `--from-claude`, `--from-codex`, `--from-gemini` hoặc `--from-env`, CLI chỉ đọc nguồn duy nhất mà bạn chỉ định rõ ràng, tự động lọc các khóa giữ chỗ thường gặp; trước khi gửi sẽ hiển thị trên `stderr` tên miền đích và bản xem trước khóa đã che (`sk-a****5678`), terminal tương tác cần xác nhận bằng `[y/N]`, ở môi trường không TTY nếu không truyền rõ ràng `--yes` sẽ dừng ngay, ngăn ngừa lộ khóa ngoài ý muốn.
- **Không ghi xuống đĩa, báo cáo công khai tự động che dữ liệu**: công cụ này không ghi API Key vào bất kỳ tệp hay log cục bộ nào; việc hỏi tiến độ sau khi gửi nhiệm vụ chỉ mang `status_token` của lần đó, không gửi lại khóa; báo cáo kiểm định công khai được tạo sẽ tự động ẩn API Key, đường dẫn endpoint gốc và nội dung hội thoại mẫu gốc. Với những nhà cung cấp API chưa quen, vẫn nên dùng API Key số dư thấp hoặc API Key chuyên dụng để thử nghiệm.
- **Tiêu chí kiểm định chặt chẽ và khách quan**: kiểm định dựa trên **nhiều vòng lấy mẫu độc lập** đối chiếu với **mẫu chuẩn chính thức**; kết luận phân biệt chặt chẽ giữa "danh tính khớp", "danh tính không khớp" và "không thể xác định", khi phát hiện "danh tính không khớp" chỉ trình bày trung thực kết luận công khai, không suy đoán vô căn cứ về mô hình nền tảng, cũng không công bố điểm đánh giá độ trễ hay độ ổn định của nhà cung cấp API.

---
## Hệ sinh thái mã nguồn mở Mozhenzhen

> **Dữ liệu ngày · 2026-12-23** · [Bảng dữ liệu cập nhật hằng ngày](https://github.com/mozhenzhen/ai-pricing-and-free-quota/tree/main/data)

| Kho / Lối vào | Định vị | Trường hợp sử dụng |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Trang chủ thương hiệu | Tìm hiểu nhanh toàn bộ năng lực của Mozhenzhen (bao gồm `10,900+` nhà cung cấp API và `1,300+` hồ sơ mô hình công khai) và lối vào hợp tác với đối tác mã nguồn mở |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Kho dữ liệu so sánh giá công khai đồng bộ hàng ngày | Tra cứu `143` gói cước đang bán, `124` hạn mức miễn phí chính thức, `103` relay miễn phí và `30` bảng dữ liệu hạn mức cloud khởi nghiệp không cổ phần |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill và MCP chính thức | Tích hợp `22` công cụ truy vấn công khai chỉ đọc, không cần khóa cho Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/vi/verify)** | Kiểm định mô hình bản web và so sánh báo cáo | Khởi tạo kiểm định mô hình ngay trên trình duyệt hoặc mở [so sánh báo cáo trên cùng màn hình](https://mozhenzhen.com/vi/reports/compare) để chia sẻ với nhóm |

---

## Kiểm thử cục bộ và giấy phép mã nguồn mở

```bash
npm test
```

- Hoan nghênh đọc [Hướng dẫn đóng góp](../../CONTRIBUTING.md) hoặc gửi Bug và đề xuất cải tiến qua [mẫu phản hồi vấn đề](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Kho lưu trữ này được mã nguồn mở theo [MIT License](../../LICENSE).
