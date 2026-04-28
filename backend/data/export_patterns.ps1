[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$wb = $excel.Workbooks.Open("c:\Users\inbal\rechesh-academy\backend\data\yotam.xlsx")
$ws = $wb.Worksheets.Item(1)
$rowCount = $ws.UsedRange.Rows.Count
Write-Host "Processing $rowCount rows..."

$byNature = @{}
$maxPerNature = 6

for ($r = 2; $r -le $rowCount; $r++) {
    $nature = $ws.Cells($r, 13).Text
    if (-not $byNature.ContainsKey($nature)) { $byNature[$nature] = [System.Collections.ArrayList]@() }
    if ($byNature[$nature].Count -lt $maxPerNature) {
        $subject = $ws.Cells($r, 4).Text
        $body = $ws.Cells($r, 12).Text
        $body = $body -replace '\b\d{9}\b', '[ת.ז]'
        $body = $body -replace '[a-zA-Z0-9._%+-]+@[^\s]+', '[אימייל]'
        $body = $body -replace '05\d[-\s]?\d{7}', '[טלפון]'
        if ($body.Length -gt 350) { $body = $body.Substring(0, 350) + "..." }
        $obj = New-Object PSObject -Property @{subject=$subject; body=$body.Trim()}
        $byNature[$nature].Add($obj) | Out-Null
    }
}

$outLines = [System.Collections.ArrayList]@()
$sorted = $byNature.GetEnumerator() | Sort-Object { $_.Value.Count } -Descending | Select-Object -First 12
foreach ($entry in $sorted) {
    $outLines.Add("") | Out-Null
    $outLines.Add("### $($entry.Key)") | Out-Null
    foreach ($item in $entry.Value) {
        $outLines.Add("- נושא: $($item.subject)") | Out-Null
        if ($item.body -ne "") {
            $shortBody = $item.body -replace "`n", " " -replace "`r", ""
            if ($shortBody.Length -gt 200) { $shortBody = $shortBody.Substring(0, 200) }
            $outLines.Add("  $shortBody") | Out-Null
        }
        $outLines.Add("") | Out-Null
    }
}

[System.IO.File]::WriteAllLines("c:\Users\inbal\rechesh-academy\backend\data\yotam_patterns.txt", $outLines, [System.Text.Encoding]::UTF8)
Write-Host "Done. Natures: $($byNature.Count)"
$wb.Close($false)
$excel.Quit()
