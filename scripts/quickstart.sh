#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="102"
SKILL_SLUG="ctr-nd30-decision-resolution"
REPO_URL="https://github.com/vbc-official/ctr-nd30-decision-resolution.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Cấp ban hành" "Chủ tịch HĐQT, HĐTV, Tổng Giám đốc hoặc Giám đốc theo Điều lệ công ty."
  printf '  - %s: %s\n' "Loại quyết định" "Quyết định trực tiếp (bổ nhiệm, khen thưởng, thành lập) hoặc gián tiếp (ban hành quy chế đính kèm)."
  printf '  - %s: %s\n' "Căn cứ ban hành" "Luật Doanh nghiệp, Điều lệ công ty, Nghị quyết họp (nếu có), Tờ trình đề xuất."
  printf '  - %s: %s\n' "Thông tin đối tượng áp dụng" "Họ tên, CCCD, chức danh cũ/mới (nếu bổ nhiệm) hoặc tên Quy chế/Quy định ban hành."
  printf '  - %s: %s\n' "Ngày hiệu lực & Thi hành" "Ngày bắt đầu có hiệu lực và danh sách các phòng ban/cá nhân chịu trách nhiệm thi hành."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Văn bản Quyết định hoặc Nghị quyết chuẩn thể thức NĐ 30/2020/NĐ-CP."
  printf '%s\n' "2. [ ] Hệ thống Căn cứ pháp lý đúng thứ bậc và dấu câu quy định."
  printf '%s\n' "3. [ ] Các Điều khoản rõ ràng về đối tượng, phạm vi, hiệu lực và trách nhiệm thi hành."
  printf '%s\n' "4. [ ] Ghi chú hướng dẫn đóng dấu giáp lai (nếu có văn bản đính kèm)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
