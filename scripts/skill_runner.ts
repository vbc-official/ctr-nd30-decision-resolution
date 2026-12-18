import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
