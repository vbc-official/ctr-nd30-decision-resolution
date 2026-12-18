#!/usr/bin/env python3
"""Python runner and input validator for ctr-nd30-decision-resolution."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "102",
  "slug": "ctr-nd30-decision-resolution",
  "title": "Soạn thảo Quyết định ban hành và bổ nhiệm chuẩn Nghị định 30/2020",
  "description": "Soạn thảo Quyết định (quy định trực tiếp hoặc quy định gián tiếp ban hành quy chế) và Nghị quyết Hội đồng thành viên/HĐQT trong doanh nghiệp chuẩn thể thức Nghị định 30/2020/NĐ-CP và Luật Doanh nghiệp 2020.",
  "category": "Hợp đồng B2B & Hành chính Nghị định 30/2020",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Cấp ban hành",
      "detail": "Chủ tịch HĐQT, HĐTV, Tổng Giám đốc hoặc Giám đốc theo Điều lệ công ty."
    },
    {
      "field": "Loại quyết định",
      "detail": "Quyết định trực tiếp (bổ nhiệm, khen thưởng, thành lập) hoặc gián tiếp (ban hành quy chế đính kèm)."
    },
    {
      "field": "Căn cứ ban hành",
      "detail": "Luật Doanh nghiệp, Điều lệ công ty, Nghị quyết họp (nếu có), Tờ trình đề xuất."
    },
    {
      "field": "Thông tin đối tượng áp dụng",
      "detail": "Họ tên, CCCD, chức danh cũ/mới (nếu bổ nhiệm) hoặc tên Quy chế/Quy định ban hành."
    },
    {
      "field": "Ngày hiệu lực & Thi hành",
      "detail": "Ngày bắt đầu có hiệu lực và danh sách các phòng ban/cá nhân chịu trách nhiệm thi hành."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra thẩm quyền ban hành theo Điều lệ và Luật Doanh nghiệp",
      "actions": [
        "Đối chiếu nội dung quyết định với phân quyền trong Điều lệ (ví dụ: bổ nhiệm Kế toán trưởng thuộc HĐQT/HĐTV hay Giám đốc).",
        "Xác định cần họp lấy biểu quyết trước để ra Nghị quyết (nếu là cơ quan tập thể) hay người đứng đầu ký Quyết định trực tiếp."
      ]
    },
    {
      "stepTitle": "Trình bày phần đầu và Tên loại văn bản",
      "actions": [
        "Đặt Quốc hiệu, Tiêu ngữ, Tên doanh nghiệp ban hành và Số ký hiệu (ví dụ: 12/2026/QĐ-HĐQT hoặc 12/QĐ-GĐ).",
        "Ghi tên loại văn bản 'QUYẾT ĐỊNH' hoặc 'NGHỊ QUYẾT' (in hoa, đậm, cỡ 13-14, căn giữa) và trích yếu nội dung ngay bên dưới (chữ thường, đậm, cỡ 13-14)."
      ]
    },
    {
      "stepTitle": "Soạn thảo phần Căn cứ pháp lý (lùi đầu dòng, chữ nghiêng)",
      "actions": [
        "Liệt kê căn cứ theo thứ tự hiệu lực pháp lý giảm dần: Luật -> Nghị định -> Điều lệ Công ty -> Nghị quyết/Tờ trình nội bộ.",
        "Mỗi căn cứ bắt đầu bằng 'Căn cứ ...;' kết thúc bằng dấu chấm phẩy, căn cứ cuối cùng kết thúc bằng dấu phẩy."
      ]
    },
    {
      "stepTitle": "Soạn thảo phần Quyết định / Nghị quyết theo Điều, Khoản",
      "actions": [
        "Ghi từ 'QUYẾT ĐỊNH:' (in hoa, đậm, căn giữa) trước các Điều.",
        "Điều 1 nêu rõ nội dung chính (bổ nhiệm ai, giữ chức vụ gì, hoặc ban hành văn bản nào kèm theo); Điều 2 nêu quyền hạn, nghĩa vụ hoặc thay thế văn bản cũ; Điều cuối nêu hiệu lực thi hành và đối tượng chịu trách nhiệm thực hiện."
      ]
    },
    {
      "stepTitle": "Hoàn thiện phụ lục đính kèm (nếu có) và Nơi nhận",
      "actions": [
        "Nếu là Quyết định gián tiếp ban hành Quy chế, đóng dấu giáp lai toàn bộ Quy chế và ghi rõ 'Ban hành kèm theo Quyết định số ...' ở góc trên trang đầu Quy chế.",
        "Kiểm tra mục Nơi nhận: Như Điều X, Lưu: VT, Nhân sự/Thư ký HĐQT."
      ]
    }
  ],
  "rules": [
    "Quy tắc kết thúc dòng Căn cứ: Dòng trên dùng dấu chấm phẩy (;), dòng cuối cùng trước 'Xét đề nghị của...' hoặc 'QUYẾT ĐỊNH:' dùng dấu phẩy (,).",
    "Ký hiệu Quyết định: [Số]/QĐ-[Tên viết tắt CQ ban hành] hoặc [Số]/[Năm]/QĐ-[Tên CQ].",
    "Quyết định bổ nhiệm nhân sự quản lý phải ghi rõ ngày bắt đầu giữ chức vụ và thời hạn bổ nhiệm (ví dụ: 03 năm hoặc không xác định thời hạn)."
  ],
  "pitfalls": [
    "Không ghi rõ văn bản mới thay thế cho Quyết định cũ nào dẫn đến chồng chéo hiệu lực.",
    "Quyết định ban hành Quy chế nhưng không ghi dòng 'Ban hành kèm theo Quyết định số...' trên trang đầu Quy chế.",
    "Sai thẩm quyền ký (Giám đốc ký quyết định thuộc thẩm quyền HĐQT/HĐTV) khiến giao dịch hoặc bổ nhiệm vô hiệu."
  ],
  "checklist": [
    "Văn bản Quyết định hoặc Nghị quyết chuẩn thể thức NĐ 30/2020/NĐ-CP.",
    "Hệ thống Căn cứ pháp lý đúng thứ bậc và dấu câu quy định.",
    "Các Điều khoản rõ ràng về đối tượng, phạm vi, hiệu lực và trách nhiệm thi hành.",
    "Ghi chú hướng dẫn đóng dấu giáp lai (nếu có văn bản đính kèm)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
