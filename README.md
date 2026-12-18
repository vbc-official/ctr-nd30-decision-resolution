# Soạn thảo Quyết định ban hành và bổ nhiệm chuẩn Nghị định 30/2020

> **Nhóm chuyên môn:** Hợp đồng B2B & Hành chính Nghị định 30/2020 | **Kho độc lập:** `vbc-official/ctr-nd30-decision-resolution` | **Giấy phép:** MIT

Soạn thảo Quyết định (quy định trực tiếp hoặc quy định gián tiếp ban hành quy chế) và Nghị quyết Hội đồng thành viên/HĐQT trong doanh nghiệp chuẩn thể thức Nghị định 30/2020/NĐ-CP và Luật Doanh nghiệp 2020.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Soạn thảo Quyết định ban hành và bổ nhiệm chuẩn Nghị định 30/2020** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 5 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Ban hành quy chế nội bộ, nội quy lao động, quy trình tài chính hoặc thang bảng lương kèm theo Quyết định.
- Thực hiện bổ nhiệm, miễn nhiệm, điều động nhân sự quản lý (Giám đốc điều hành, Kế toán trưởng, Trưởng phòng).
- Soạn Nghị quyết của Hội đồng thành viên (Công ty TNHH) hoặc Hội đồng quản trị (Công ty Cổ phần) thông qua giao dịch lớn.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ctr-nd30-decision-resolution` để thực hiện: Soạn thảo Quyết định ban hành và bổ nhiệm chuẩn Nghị định 30/2020."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Soạn thảo Quyết định ban hành và bổ nhiệm chuẩn Nghị định 30/2020."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Soạn thảo Quyết định ban hành và bổ nhiệm chuẩn Nghị định 30/2020."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 30/2020/NĐ-CP (thể thức văn bản có tên loại: QUYẾT ĐỊNH, NGHỊ QUYẾT).
- Luật Doanh nghiệp 59/2020/QH14 (thẩm quyền thông qua quyết định/nghị quyết của ĐHĐCĐ, HĐQT, HĐTV, Giám đốc).
- Điều lệ công ty hiện hành và Bộ luật Lao động 2019 (nếu liên quan nhân sự, nội quy).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Cấp ban hành** | Chủ tịch HĐQT, HĐTV, Tổng Giám đốc hoặc Giám đốc theo Điều lệ công ty. |
| **Loại quyết định** | Quyết định trực tiếp (bổ nhiệm, khen thưởng, thành lập) hoặc gián tiếp (ban hành quy chế đính kèm). |
| **Căn cứ ban hành** | Luật Doanh nghiệp, Điều lệ công ty, Nghị quyết họp (nếu có), Tờ trình đề xuất. |
| **Thông tin đối tượng áp dụng** | Họ tên, CCCD, chức danh cũ/mới (nếu bổ nhiệm) hoặc tên Quy chế/Quy định ban hành. |
| **Ngày hiệu lực & Thi hành** | Ngày bắt đầu có hiệu lực và danh sách các phòng ban/cá nhân chịu trách nhiệm thi hành. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Cấp ban hành": "<Chủ tịch HĐQT, HĐTV, Tổng Giám đốc hoặc Giám đốc>",
  "Loại quyết định": "<Quyết định trực tiếp (bổ nhiệm, khen thưởng, thà>",
  "Căn cứ ban hành": "<Luật Doanh nghiệp, Điều lệ công ty, Nghị quyết h>",
  "Thông tin đối tượng áp dụng": "<Họ tên, CCCD, chức danh cũ/mới (nếu bổ nhiệm) ho>",
  "Ngày hiệu lực & Thi hành": "<Ngày bắt đầu có hiệu lực và danh sách các phòng >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra thẩm quyền ban hành theo Điều lệ và Luật Doanh nghiệp
  - Đối chiếu nội dung quyết định với phân quyền trong Điều lệ (ví dụ: bổ nhiệm Kế toán trưởng thuộc HĐQT/HĐTV hay Giám đốc).
  - Xác định cần họp lấy biểu quyết trước để ra Nghị quyết (nếu là cơ quan tập thể) hay người đứng đầu ký Quyết định trực tiếp.

### Bước 2: Trình bày phần đầu và Tên loại văn bản
  - Đặt Quốc hiệu, Tiêu ngữ, Tên doanh nghiệp ban hành và Số ký hiệu (ví dụ: 12/2026/QĐ-HĐQT hoặc 12/QĐ-GĐ).
  - Ghi tên loại văn bản 'QUYẾT ĐỊNH' hoặc 'NGHỊ QUYẾT' (in hoa, đậm, cỡ 13-14, căn giữa) và trích yếu nội dung ngay bên dưới (chữ thường, đậm, cỡ 13-14).

### Bước 3: Soạn thảo phần Căn cứ pháp lý (lùi đầu dòng, chữ nghiêng)
  - Liệt kê căn cứ theo thứ tự hiệu lực pháp lý giảm dần: Luật -> Nghị định -> Điều lệ Công ty -> Nghị quyết/Tờ trình nội bộ.
  - Mỗi căn cứ bắt đầu bằng 'Căn cứ ...;' kết thúc bằng dấu chấm phẩy, căn cứ cuối cùng kết thúc bằng dấu phẩy.

### Bước 4: Soạn thảo phần Quyết định / Nghị quyết theo Điều, Khoản
  - Ghi từ 'QUYẾT ĐỊNH:' (in hoa, đậm, căn giữa) trước các Điều.
  - Điều 1 nêu rõ nội dung chính (bổ nhiệm ai, giữ chức vụ gì, hoặc ban hành văn bản nào kèm theo); Điều 2 nêu quyền hạn, nghĩa vụ hoặc thay thế văn bản cũ; Điều cuối nêu hiệu lực thi hành và đối tượng chịu trách nhiệm thực hiện.

### Bước 5: Hoàn thiện phụ lục đính kèm (nếu có) và Nơi nhận
  - Nếu là Quyết định gián tiếp ban hành Quy chế, đóng dấu giáp lai toàn bộ Quy chế và ghi rõ 'Ban hành kèm theo Quyết định số ...' ở góc trên trang đầu Quy chế.
  - Kiểm tra mục Nơi nhận: Như Điều X, Lưu: VT, Nhân sự/Thư ký HĐQT.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy tắc kết thúc dòng Căn cứ: Dòng trên dùng dấu chấm phẩy (;), dòng cuối cùng trước 'Xét đề nghị của...' hoặc 'QUYẾT ĐỊNH:' dùng dấu phẩy (,).
- Ký hiệu Quyết định: [Số]/QĐ-[Tên viết tắt CQ ban hành] hoặc [Số]/[Năm]/QĐ-[Tên CQ].
- Quyết định bổ nhiệm nhân sự quản lý phải ghi rõ ngày bắt đầu giữ chức vụ và thời hạn bổ nhiệm (ví dụ: 03 năm hoặc không xác định thời hạn).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Không ghi rõ văn bản mới thay thế cho Quyết định cũ nào dẫn đến chồng chéo hiệu lực.
- [!] Quyết định ban hành Quy chế nhưng không ghi dòng 'Ban hành kèm theo Quyết định số...' trên trang đầu Quy chế.
- [!] Sai thẩm quyền ký (Giám đốc ký quyết định thuộc thẩm quyền HĐQT/HĐTV) khiến giao dịch hoặc bổ nhiệm vô hiệu.

### Checklist đầu ra bắt buộc
- [ ] Văn bản Quyết định hoặc Nghị quyết chuẩn thể thức NĐ 30/2020/NĐ-CP.
- [ ] Hệ thống Căn cứ pháp lý đúng thứ bậc và dấu câu quy định.
- [ ] Các Điều khoản rõ ràng về đối tượng, phạm vi, hiệu lực và trách nhiệm thi hành.
- [ ] Ghi chú hướng dẫn đóng dấu giáp lai (nếu có văn bản đính kèm).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ctr-nd30-decision-resolution.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ctr-nd30-decision-resolution` (Windows) hoặc `~/.gemini/config/plugins/ctr-nd30-decision-resolution` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ctr-nd30-decision-resolution/` vào `.agents/skills/ctr-nd30-decision-resolution` hoặc `.claude/skills/ctr-nd30-decision-resolution`.

### Cấu trúc tệp trong Repository
```text
ctr-nd30-decision-resolution/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ctr-nd30-decision-resolution/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
