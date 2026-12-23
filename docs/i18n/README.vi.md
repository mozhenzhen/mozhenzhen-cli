<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-intl-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-intl-light.png" />
    <img alt="Mozhenzhen — Công cụ CLI kiểm định mô hình AI và Nhà cung cấp API" src="../../assets/hero-intl-light.png" width="100%" />
  </picture>
</div>

<h3 align="center">Trước khi mua AI, tra cứu Mozhenzhen trước — Công cụ dòng lệnh không phụ thuộc để kiểm định mô hình AI và Nhà cung cấp API</h3>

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

Công cụ dòng lệnh kiểm định mã nguồn mở gọn nhẹ chính thức của **[Mozhenzhen](https://mozhenzhen.com/vi/verify)** (lệnh: `mzz` / `mozhenzhen`). Không phụ thuộc bên thứ ba, dựa trên `fetch` gốc của Node.js ≥ 18, chỉ với một dòng lệnh trong terminal là có thể khởi tạo kiểm định mô hình Nhà cung cấp API AI, kiểm tra toàn diện và đối chiếu báo cáo nhiều nhà cung cấp trên cùng một màn hình.

> **Lập trường trung lập**: Miễn phí cho người dùng · Tự thân không bán dịch vụ AI · Xếp hạng không nhận tiền · Nguồn có thể kiểm chứng

---

## Tại sao dùng CLI để kiểm định

| Không phụ thuộc ngoài, mã nguồn minh bạch | Tự động nhận diện cấu hình cục bộ | Xác nhận ẩn bớt thông tin rõ ràng trước khi gửi | Kiểm tra toàn diện và đối chiếu ngang trên cùng màn hình |
| :--- | :--- | :--- | :--- |
| Không cài bất kỳ gói npm bên thứ ba nào, chỉ dùng thư viện chuẩn tích hợp sẵn của Node.js ≥ 18; toàn bộ logic được phân bố rõ ràng trong `bin/` và `lib/`, có thể đọc và kiểm tra trực tiếp trước khi dùng. | Hỗ trợ đọc theo yêu cầu từ biến môi trường hiện tại, Claude Code (`~/.claude/settings.json`), Codex (`~/.codex/config.toml`) và Gemini CLI (`~/.gemini/.env`), tự động lọc bỏ khóa giữ chỗ. | Trước khi gửi sẽ hiển thị tên miền đích và bản xem trước đã ẩn bớt trên terminal (như `sk-a****5678`), chờ xác nhận `[Y/n]`; ở môi trường không tương tác nếu không truyền `--yes` sẽ từ chối gửi ngay. | Hỗ trợ lấy mẫu độc lập nhiều vòng để đối chiếu với mẫu chuẩn đối chiếu chính thức, rà soát đầu vào ẩn và thủy vân vô hình, đo thực tế tính phí bộ nhớ đệm và độ dài ngữ cảnh, kiểm tra tương thích công cụ lập trình và đối chiếu ngang song song hai nhà cung cấp. |

---

## Bắt đầu nhanh trong một bước

> **Hướng dẫn cài đặt**: Công cụ này được phân phối trực tiếp qua kho GitHub (không phụ thuộc ngoài), có thể cài đặt và chạy trực tiếp bằng bất kỳ cách nào dưới đây.

### 1. Cài đặt (chọn một cách bất kỳ, yêu cầu Node.js ≥ 18)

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

### 2. Khởi tạo kiểm định và ví dụ kết quả trên terminal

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

## Luồng dữ liệu và ranh giới bảo mật

```mermaid
flowchart LR
    A["Đọc tham số hoặc cấu hình cục bộ<br/>--url/--key hoặc --from-claude/--from-codex/--from-gemini/--from-env"] --> B["Xem trước đã che nhạy cảm & xác nhận cục bộ<br/>Hiện host và sk-a****5678, không lưu đĩa, không ghi nhật ký"]
    B -->|"Kết nối trực tiếp HTTPS sau khi xác nhận [Y/n]"| C["POST mozhenzhen.com/api/mzz/verification-jobs<br/>Chỉ gửi khóa cho lần kiểm định này"]
    C --> D["Công cụ kiểm định Mozhenzhen<br/>Lấy mẫu độc lập nhiều vòng & đối chiếu mẫu chuẩn chính thức"]
    D -->|"Chỉ dùng status_token để thăm dò tiến độ"| E["Tóm tắt có cấu trúc trên terminal & báo cáo công khai đã che<br/>https://mozhenzhen.com/reports/..."]
```

---

## Tra cứu nhanh các lệnh thường dùng

### 1. Khởi tạo kiểm định mô hình (`mzz verify`)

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

### 2. Đối chiếu ngang nhiều nhà cung cấp và so sánh báo cáo trên cùng màn hình (`mzz compare`)

```bash
# 直接对比 2–3 份已有公开报告（支持报告 ID 或完整报告 URL）
mzz compare MZZR20261223A01 MZZR20261223B02

# 并行对两家中转服务商测同一模型，结束后自动输出终端对比表与网页同屏对比链接
mzz compare \
  --url-a https://relay-a.example/v1 --key-a sk-key-a \
  --url-b https://relay-b.example/v1 --key-b sk-key-b \
  --model claude-sonnet-4-6 --full --yes
```

Ví dụ bảng so sánh xuất ra trên terminal:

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

### 3. Đọc báo cáo công khai bất kỳ trên terminal (`mzz report`)

```bash
mzz report MZZR20261223A01
mzz report https://mozhenzhen.com/reports/MZZR20261223A01 --json
```

<details>
<summary>Mở rộng để xem toàn bộ tham số dòng lệnh và biến môi trường (đồng bộ với <code>mzz --help</code>)</summary>

| Tham số / Biến môi trường | Mô tả |
| :--- | :--- |
| `--url <url>` | Base URL của Nhà cung cấp API (tự động chuẩn hóa hậu tố `/chat/completions`, `/messages`, `/models`; giữ nguyên điểm cuối `/responses`) |
| `--key <api-key>` | API Key dùng cho lần kiểm định này (cũng có thể đọc qua tham số `--from-*`) |
| `--model <m1,m2>` | Mã mô hình cần kiểm định (phân tách bằng dấu phẩy); nếu bỏ qua sẽ truy vấn danh sách mô hình có thể kiểm định tại điểm cuối trước |
| `--full` | Bật kiểm tra toàn diện (bổ sung bài kiểm tra chuyên sâu về tính phí bộ nhớ đệm `usage_cache`, độ dài ngữ cảnh `context_truth` và năng lực `capability`) |
| `--extended-context` | Kết hợp với `--full` để kiểm tra thêm các mức ngữ cảnh siêu dài `400K` / `1M` |
| `--no-compat` | Bỏ qua kiểm tra thực tế độ tương thích tích hợp các phần mềm như Claude Code / Codex / Gemini CLI |
| `--protocol <mode>` | Chế độ giao thức API: `auto` (mặc định) \| `responses` \| `chat_completions` |
| `--group <name>` | Nhãn tên nhóm tùy chọn của Nhà cung cấp API |
| `--from-env` | Đọc từ biến môi trường Shell hiện tại (nhận diện theo thứ tự Anthropic / OpenAI / Gemini, tự động bỏ qua khóa giữ chỗ) |
| `--from-claude` | Đọc điểm cuối, khóa và mô hình mặc định từ `~/.claude/settings.json` cục bộ |
| `--from-codex` | Đọc từ `~/.codex/config.toml` cục bộ và biến môi trường `env_key` tương ứng (tự động nhận diện `wire_api = "responses"`) |
| `--from-gemini` | Đọc từ `~/.gemini/.env` cục bộ và biến môi trường tương ứng |
| `--yes`, `-y` | Bỏ qua xác nhận tương tác `[Y/n]` (dùng cho script hoặc CI) |
| `--json` | Xuất kết quả dạng JSON có cấu trúc ra `stdout` |
| `--site <url>` | Ghi đè địa chỉ trang Mozhenzhen (mặc định `https://mozhenzhen.com`, cũng có thể ghi đè qua biến môi trường `MZZ_SITE_URL` / `MZZ_API_BASE`) |
| `-h`, `--help` | In toàn bộ thông tin trợ giúp lệnh |

</details>

---

## Bảo mật, quyền riêng tư và tiêu chuẩn kiểm định

- **Tách biệt nghiêm ngặt với MCP chỉ đọc không cần khóa**: MCP công khai của Mozhenzhen ([`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill) / `https://mozhenzhen.com/api/mzz/mcp`) duy trì 100% không cần khóa và thuần chỉ đọc. CLI này là ứng dụng khách kiểm định chủ động độc lập; chỉ khi bạn chạy `mzz verify` hoặc `mzz compare` trực tuyến, công cụ mới kết nối trực tiếp qua HTTPS tới `https://mozhenzhen.com/api/mzz/verification-jobs` (nếu bỏ qua `--model`, sẽ gọi `/api/mzz/verification-models` trước để lấy danh sách mô hình có thể kiểm định tại điểm cuối đó).
- **Xác nhận ẩn bớt rõ ràng và chặn khi không có TTY**: Khi dùng `--from-claude`, `--from-codex`, `--from-gemini` hoặc `--from-env`, CLI chỉ đọc từ một nguồn duy nhất bạn chỉ định rõ và tự động lọc các khóa giữ chỗ phổ biến; trước khi gửi sẽ hiển thị tên miền đích và bản xem trước khóa đã ẩn bớt (`sk-a****5678`) trên `stderr`, terminal tương tác yêu cầu xác nhận `[Y/n]`, còn trong môi trường không có TTY nếu không truyền rõ `--yes` sẽ dừng ngay để tránh gửi nhầm khóa ra ngoài.
- **Không lưu xuống đĩa, tự động ẩn bớt trong báo cáo công khai**: Công cụ không ghi API Key vào bất kỳ tệp cục bộ hay nhật ký nào; sau khi gửi tác vụ, việc thăm dò tiến độ chỉ mang theo `status_token` của lần đó và không gửi lại khóa; báo cáo kiểm định công khai được tạo ra sẽ tự động ẩn API Key, đường dẫn điểm cuối gốc và nội dung hội thoại lấy mẫu gốc. Với Nhà cung cấp API chưa quen thuộc, vẫn khuyến nghị dùng API Key có số dư thấp hoặc dành riêng cho kiểm thử.
- **Tiêu chuẩn kiểm định chặt chẽ và khách quan**: Quá trình kiểm định dựa trên **lấy mẫu độc lập nhiều vòng** và đối chiếu với **mẫu chuẩn đối chiếu chính thức**; kết luận phân biệt rạch ròi giữa "danh tính khớp", "danh tính không khớp" và "không thể kết luận". Khi kiểm định ra "danh tính không khớp", chỉ trình bày trung thực kết luận công khai, không suy đoán vô căn cứ về mô hình nền bên dưới và cũng không công bố điểm đánh giá độ trễ hay độ ổn định của Nhà cung cấp API.

---
## Hệ sinh thái mã nguồn mở Mozhenzhen

| Kho lưu trữ / Cổng truy cập | Định vị | Tình huống sử dụng |
| :--- | :--- | :--- |
| **[`mozhenzhen/mozhenzhen`](https://github.com/mozhenzhen)** | Trang chủ thương hiệu | Tìm hiểu nhanh toàn bộ năng lực của Mozhenzhen (bao gồm `10,900+` nhà cung cấp API và `1,300+` hồ sơ mô hình công khai) cùng cổng hợp tác đối tác mã nguồn mở |
| **[`mozhenzhen/ai-pricing-and-free-quota`](https://github.com/mozhenzhen/ai-pricing-and-free-quota)** | Kho dữ liệu so sánh giá công khai đồng bộ hàng ngày | Tra cứu bảng dữ liệu gồm `141` gói cước đang bán, `124` hạn mức miễn phí chính thức, `102` relay miễn phí và `30` gói tín dụng đám mây khởi nghiệp không đổi cổ phần |
| **[`mozhenzhen/mozhenzhen-skill`](https://github.com/mozhenzhen/mozhenzhen-skill)** | Agent Skill & MCP chính thức | Tích hợp `22` công cụ tra cứu công khai chỉ đọc không cần khóa API cho Claude Code / Cursor / Codex / OpenClaw |
| **[`mozhenzhen.com/verify`](https://mozhenzhen.com/vi/verify)** | Kiểm định mô hình & đối chiếu báo cáo bản web | Khởi tạo kiểm định mô hình trên trình duyệt hoặc mở [Đối chiếu báo cáo song song](https://mozhenzhen.com/vi/reports/compare) để chia sẻ với đội ngũ |

---

## Kiểm thử cục bộ & Giấy phép mã nguồn mở

```bash
npm test
```

- Hoan nghênh đọc [Hướng dẫn đóng góp](../../CONTRIBUTING.md) hoặc gửi báo lỗi và đề xuất cải tiến qua [Mẫu báo cáo sự cố](../../.github/ISSUE_TEMPLATE/bug-report.md).
- Kho lưu trữ này được phát hành mã nguồn mở theo [MIT License](../../LICENSE).
