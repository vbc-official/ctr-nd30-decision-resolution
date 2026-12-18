<#
.SYNOPSIS
PowerShell runner for standalone skill repository ctr-nd30-decision-resolution.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ctr-nd30-decision-resolution'
)

$ErrorActionPreference = 'Stop'
$SkillId = '102'
$SkillSlug = 'ctr-nd30-decision-resolution'
$RepoUrl = 'https://github.com/vbc-official/ctr-nd30-decision-resolution.git'

$RequiredInputs = @(
    @{ Field = 'Cấp ban hành'; Detail = 'Chủ tịch HĐQT, HĐTV, Tổng Giám đốc hoặc Giám đốc theo Điều lệ công ty.' },
    @{ Field = 'Loại quyết định'; Detail = 'Quyết định trực tiếp (bổ nhiệm, khen thưởng, thành lập) hoặc gián tiếp (ban hành quy chế đính kèm).' },
    @{ Field = 'Căn cứ ban hành'; Detail = 'Luật Doanh nghiệp, Điều lệ công ty, Nghị quyết họp (nếu có), Tờ trình đề xuất.' },
    @{ Field = 'Thông tin đối tượng áp dụng'; Detail = 'Họ tên, CCCD, chức danh cũ/mới (nếu bổ nhiệm) hoặc tên Quy chế/Quy định ban hành.' },
    @{ Field = 'Ngày hiệu lực & Thi hành'; Detail = 'Ngày bắt đầu có hiệu lực và danh sách các phòng ban/cá nhân chịu trách nhiệm thi hành.' }
)
$Checklist = @(
    'Văn bản Quyết định hoặc Nghị quyết chuẩn thể thức NĐ 30/2020/NĐ-CP.',
    'Hệ thống Căn cứ pháp lý đúng thứ bậc và dấu câu quy định.',
    'Các Điều khoản rõ ràng về đối tượng, phạm vi, hiệu lực và trách nhiệm thi hành.',
    'Ghi chú hướng dẫn đóng dấu giáp lai (nếu có văn bản đính kèm).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn thảo Quyết định ban hành và bổ nhiệm chuẩn Nghị định 30/2020'
            Category = 'Hợp đồng B2B & Hành chính Nghị định 30/2020'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
