# Script to extract real ticket patterns and build knowledge base files
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$wb = $excel.Workbooks.Open("c:\Users\inbal\rechesh-academy\backend\data\yotam.xlsx")
$ws = $wb.Worksheets.Item(1)
$rowCount = $ws.UsedRange.Rows.Count
Write-Host "Reading $rowCount rows..."

# Columns: 4=subject, 6=customer/org, 8=type, 12=body, 13=nature
$byNature = @{}
$maxPerNature = 15

for ($r = 2; $r -le $rowCount; $r++) {
    $nature = $ws.Cells($r, 13).Text.Trim()
    if ($nature -eq "") { continue }
    if (-not $byNature.ContainsKey($nature)) {
        $byNature[$nature] = [System.Collections.ArrayList]@()
    }
    if ($byNature[$nature].Count -lt $maxPerNature) {
        $subject = $ws.Cells($r, 4).Text.Trim()
        $body = $ws.Cells($r, 12).Text.Trim()
        # Anonymize PII
        $body = $body -replace '\b\d{9}\b', '[ת.ז]'
        $body = $body -replace '05\d[-\s]?\d{7}', '[טלפון]'
        $body = $body -replace '\d{2}-\d{7}', '[טלפון]'
        $body = $body -replace '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}', '[אימייל]'
        # Shorten body
        $body = $body -replace "`r`n", " " -replace "`n", " " -replace "\s+", " "
        if ($body.Length -gt 250) { $body = $body.Substring(0, 250).Trim() + "..." }
        $byNature[$nature].Add(@{subject=$subject; body=$body}) | Out-Null
    }
}

Write-Host "Found $($byNature.Count) categories"

# Sort by count
$sorted = $byNature.GetEnumerator() | Sort-Object { $_.Value.Count } -Descending

# Build requests.md - common request patterns
$lines = [System.Collections.ArrayList]@()
$lines.Add("# מערכת יותם - פניות נפוצות ודפוסי שאלות") | Out-Null
$lines.Add("") | Out-Null
$lines.Add("מסמך זה מבוסס על ניתוח אלפי פניות אמיתיות למוקד התמיכה של מערכת יותם.") | Out-Null
$lines.Add("") | Out-Null
$lines.Add("## סוגי הפניות השכיחים ביותר") | Out-Null
$lines.Add("") | Out-Null

$topNatures = $sorted | Select-Object -First 15
foreach ($entry in $topNatures) {
    $count = $entry.Value.Count
    $nature = $entry.Key
    $lines.Add("### $nature") | Out-Null
    $lines.Add("") | Out-Null
    # Extract unique subject patterns
    $subjects = $entry.Value | ForEach-Object { $_["subject"] } | Where-Object { $_ -ne "" } | Select-Object -Unique | Select-Object -First 6
    $lines.Add("**נושאים נפוצים:**") | Out-Null
    foreach ($subj in $subjects) {
        if ($subj -ne "") { $lines.Add("- $subj") | Out-Null }
    }
    $lines.Add("") | Out-Null
}

$outPath = "c:\Users\inbal\rechesh-academy\backend\data\systems\yotam\requests.md"
[System.IO.File]::WriteAllLines($outPath, $lines, [System.Text.Encoding]::UTF8)
Write-Host "Written: $outPath"

# Also build a faults_real.md with real fault patterns
$faultNatures = @("תקלה בשירות", "תקלה בשלב", "גלישה איטית/חסימה", "שגיאה בשליחת טופס", "תקלה במעבר לתשלום", "שדה לא נפתח", "בעיה למשתמש ספציפי")
$fLines = [System.Collections.ArrayList]@()
$fLines.Add("# מערכת יותם - תקלות אמיתיות מהשטח") | Out-Null
$fLines.Add("") | Out-Null
$fLines.Add("נתונים מפניות אמיתיות של משתמשים ומנהלים למוקד יותם.") | Out-Null
$fLines.Add("") | Out-Null

foreach ($nature in $faultNatures) {
    if (-not $byNature.ContainsKey($nature)) { continue }
    $fLines.Add("## $nature") | Out-Null
    $fLines.Add("") | Out-Null
    $items = $byNature[$nature] | Select-Object -First 8
    foreach ($item in $items) {
        if ($item["subject"] -ne "") {
            $fLines.Add("**תקלה:** $($item['subject'])") | Out-Null
        }
        if ($item["body"] -ne "") {
            $fLines.Add("$($item['body'])") | Out-Null
        }
        $fLines.Add("") | Out-Null
    }
}

$fOutPath = "c:\Users\inbal\rechesh-academy\backend\data\systems\yotam\faults_real.md"
[System.IO.File]::WriteAllLines($fOutPath, $fLines, [System.Text.Encoding]::UTF8)
Write-Host "Written: $fOutPath"

# Stats summary
$sLines = [System.Collections.ArrayList]@()
$sLines.Add("# סטטיסטיקות פניות יותם") | Out-Null
$sLines.Add("") | Out-Null
$sLines.Add("סה`"כ פניות: $($rowCount - 1)") | Out-Null
$sLines.Add("") | Out-Null
$sLines.Add("## סוגי פניות לפי שכיחות") | Out-Null
foreach ($entry in ($byNature.GetEnumerator() | Sort-Object { $_.Value.Count } -Descending | Select-Object -First 20)) {
    $sLines.Add("- **$($entry.Key)**: $($entry.Value.Count) פניות") | Out-Null
}

$sOutPath = "c:\Users\inbal\rechesh-academy\backend\data\systems\yotam\stats.md"
[System.IO.File]::WriteAllLines($sOutPath, $sLines, [System.Text.Encoding]::UTF8)
Write-Host "Written: $sOutPath"

$wb.Close($false)
$excel.Quit()
Write-Host "All done!"
