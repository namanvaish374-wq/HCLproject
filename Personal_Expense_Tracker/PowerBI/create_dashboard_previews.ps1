Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'
$outDir = Join-Path $PSScriptRoot 'previews'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$root = Split-Path $PSScriptRoot -Parent
$monthly = Import-Csv (Join-Path $root 'Outputs/monthly_summary.csv')
$categories = Import-Csv (Join-Path $root 'Outputs/category_summary.csv')
$budget = Import-Csv (Join-Path $root 'Outputs/budget_vs_actual.csv')
$kpi = Import-Csv (Join-Path $root 'Outputs/kpi_summary.csv') | Select-Object -First 1
$annual = @($budget | Group-Object Category | ForEach-Object {
  $b=($_.Group | Measure-Object Budget_Amount -Sum).Sum
  $a=($_.Group | Measure-Object Actual_Expense -Sum).Sum
  [pscustomobject]@{Category=$_.Name; Budget=[double]$b; Actual=[double]$a; Variance=([double]$b-[double]$a)}
} | Sort-Object Actual -Descending)
$over = @($budget | Where-Object Status -eq 'Over budget' | Sort-Object Month,Category)
$ink=[Drawing.Color]::FromArgb(28,42,61); $muted=[Drawing.Color]::FromArgb(101,116,135)
$canvas=[Drawing.Color]::FromArgb(244,247,251); $panel=[Drawing.Color]::White
$teal=[Drawing.Color]::FromArgb(0,137,123); $blue=[Drawing.Color]::FromArgb(53,112,190)
$orange=[Drawing.Color]::FromArgb(235,151,61); $red=[Drawing.Color]::FromArgb(199,73,73)
function Txt($g,[string]$s,[single]$x,[single]$y,[single]$size=12,[Drawing.Color]$color=$ink,[bool]$bold=$false) {
  $style=if($bold){[Drawing.FontStyle]::Bold}else{[Drawing.FontStyle]::Regular}
  $font=New-Object Drawing.Font('Segoe UI',$size,$style,[Drawing.GraphicsUnit]::Pixel)
  $brush=New-Object Drawing.SolidBrush($color); $g.DrawString($s,$font,$brush,$x,$y); $font.Dispose();$brush.Dispose()
}
function Panel($g,[single]$x,[single]$y,[single]$w,[single]$h) {
  $r=New-Object Drawing.RectangleF($x,$y,$w,$h);$b=New-Object Drawing.SolidBrush($panel)
  $p=New-Object Drawing.Pen([Drawing.Color]::FromArgb(226,232,240),1)
  $g.FillRectangle($b,$r);$g.DrawRectangle($p,[int]$x,[int]$y,[int]$w,[int]$h);$b.Dispose();$p.Dispose()
}
function Money($n) { 'Rs ' + ([double]$n).ToString('#,##0') }
function StartCanvas([string]$title,[string]$page) {
  $bmp=New-Object Drawing.Bitmap(1600,900);$g=[Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode=[Drawing.Drawing2D.SmoothingMode]::AntiAlias;$g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::ClearTypeGridFit
  $g.Clear($canvas);$g.FillRectangle((New-Object Drawing.SolidBrush($ink)),0,0,1600,74)
  Txt $g 'PERSONAL FINANCE' 34 17 23 ([Drawing.Color]::White) $true
  Txt $g $page 1320 23 17 ([Drawing.Color]::FromArgb(202,218,232)) $true
  Txt $g $title 38 96 31 $ink $true
  Txt $g 'POWER BI REPORT DESIGN PREVIEW  |  SYNTHETIC DATA  |  NOT A CAPTURE FROM POWER BI DESKTOP' 38 143 14 $muted $true
  Txt $g 'Filters' 38 181 13 $muted $true
  foreach($chip in @('Year  2025','Month  All','Category  All','Payment Method  All')) {
    $i=[array]::IndexOf(@('Year  2025','Month  All','Category  All','Payment Method  All'),$chip)
    Panel $g (38+$i*255) 205 232 43; Txt $g $chip (52+$i*255) 217 15 $ink
  }
  return @($bmp,$g)
}
function Kpi($g,[int]$x,[string]$label,[string]$value,[string]$note) {
  Panel $g $x 270 350 104; Txt $g $label ($x+18) 286 15 $muted $true
  Txt $g $value ($x+18) 313 30 $ink $true; Txt $g $note ($x+18) 353 13 $muted
}
function Save($bmp,$g,[string]$name) {
  $g.Dispose();$bmp.Save((Join-Path $outDir ($name+'.png')),[Drawing.Imaging.ImageFormat]::Png)
  $bmp.Save((Join-Path $outDir ($name+'.jpg')),[Drawing.Imaging.ImageFormat]::Jpeg);$bmp.Dispose()
}

$c1=StartCanvas 'Financial Overview' 'PAGE 1 / 2';$bmp=$c1[0];$g=$c1[1]
Kpi $g 38 'TOTAL INCOME' (Money $kpi.Total_Income) 'Jan-Dec 2025'
Kpi $g 405 'NET EXPENSES' (Money $kpi.Net_Expenses) 'Refunds reduce net expense'
Kpi $g 772 'NET SAVINGS' (Money $kpi.Savings) 'Income less net expenses'
Kpi $g 1139 'SAVINGS RATE' (([double]$kpi.Savings_Rate*100).ToString('0.0')+'%') 'Savings / income'
Panel $g 38 395 930 445;Panel $g 988 395 574 445
Txt $g 'Monthly income and expenses' 60 412 19 $ink $true;Txt $g 'INR' 60 439 12 $muted
$left=93;$top=489;$plotW=820;$plotH=292;$max=80000
for($tick=0;$tick -le 4;$tick++){ $yy=$top+$plotH-$tick*($plotH/4);$pen=New-Object Drawing.Pen([Drawing.Color]::FromArgb(232,237,243),1);$g.DrawLine($pen,$left,$yy,$left+$plotW,$yy);$pen.Dispose();Txt $g ([string]([int]($max*$tick/4/1000))+'k') 51 ($yy-9) 11 $muted }
$bw=23;$gap=9
for($i=0;$i -lt $monthly.Count;$i++){
 $x=$left+14+$i*($bw*2+$gap+17);$inc=[double]$monthly[$i].Income;$exp=[double]$monthly[$i].Expense
 $h1=$inc/$max*$plotH;$h2=$exp/$max*$plotH
 $g.FillRectangle((New-Object Drawing.SolidBrush($blue)),$x,$top+$plotH-$h1,$bw,$h1)
 $g.FillRectangle((New-Object Drawing.SolidBrush($teal)),$x+$bw+3,$top+$plotH-$h2,$bw,$h2)
 Txt $g ([datetime]::ParseExact($monthly[$i].Month,'yyyy-MM',$null).ToString('MMM')) ($x-3) ($top+$plotH+10) 11 $muted
}
$g.FillRectangle((New-Object Drawing.SolidBrush($blue)),760,445,13,13);Txt $g 'Income' 779 443 12 $muted
$g.FillRectangle((New-Object Drawing.SolidBrush($teal)),843,445,13,13);Txt $g 'Net expenses' 862 443 12 $muted
Txt $g 'Expense by category' 1010 412 19 $ink $true
$catTop=462;$catMax=[double]$categories[0].Amount
for($i=0;$i -lt $categories.Count;$i++){
 $y=$catTop+$i*43;Txt $g $categories[$i].Category 1010 ($y+2) 13 $ink
 $w=([double]$categories[$i].Amount/$catMax)*300
 $g.FillRectangle((New-Object Drawing.SolidBrush([Drawing.Color]::FromArgb(232,238,244))),1115,$y,300,17)
 $g.FillRectangle((New-Object Drawing.SolidBrush($teal)),1115,$y,$w,17)
 Txt $g (Money $categories[$i].Amount) 1425 ($y-1) 12 $muted
}
Save $bmp $g 'overview_dashboard_preview'

$c2=StartCanvas 'Budget Analysis' 'PAGE 2 / 2';$bmp=$c2[0];$g=$c2[1]
$actual=[double]$kpi.Net_Expenses;$planned=($budget | Measure-Object -Property Budget_Amount -Sum).Sum
Kpi $g 38 'ANNUAL BUDGET' (Money $planned) '96 monthly category plans'
Kpi $g 405 'ACTUAL NET EXPENSE' (Money $actual) 'Across all 12 months'
Kpi $g 772 'BUDGET USED' (([double]$kpi.Budget_Utilization*100).ToString('0.0')+'%') 'Actual / planned budget'
Kpi $g 1139 'OVER-BUDGET CASES' ([string]$over.Count) 'Month and category pairs'
Panel $g 38 395 930 445;Panel $g 988 395 574 445
Txt $g 'Annual budget vs actual by category' 60 412 19 $ink $true
$maxCat=[math]::Max(($annual | Measure-Object Budget -Maximum).Maximum,($annual | Measure-Object Actual -Maximum).Maximum)
for($i=0;$i -lt $annual.Count;$i++){
 $item=$annual[$i];$y=463+$i*43;Txt $g $item.Category 60 ($y+2) 13 $ink
 $scale=620/$maxCat;$budgetW=$item.Budget*$scale;$actualW=$item.Actual*$scale
 $g.FillRectangle((New-Object Drawing.SolidBrush($blue)),185,$y,$budgetW,13)
 $g.FillRectangle((New-Object Drawing.SolidBrush($teal)),185,$y+16,$actualW,13)
 Txt $g (Money $item.Budget) (810) ($y-1) 11 $muted;Txt $g (Money $item.Actual) (810) ($y+14) 11 $muted
}
$g.FillRectangle((New-Object Drawing.SolidBrush($blue)),60,803,13,13);Txt $g 'Budget' 79 801 12 $muted
$g.FillRectangle((New-Object Drawing.SolidBrush($teal)),145,803,13,13);Txt $g 'Actual' 164 801 12 $muted
Txt $g 'Monthly categories over budget' 1010 412 19 $ink $true
Txt $g '11 cases across Entertainment and Shopping' 1010 443 14 $red $true
Txt $g 'MONTH' 1010 482 11 $muted $true;Txt $g 'CATEGORY' 1110 482 11 $muted $true;Txt $g 'OVER BY' 1432 482 11 $muted $true
for($i=0;$i -lt [math]::Min(7,$over.Count);$i++){
 $item=$over[$i];$y=510+$i*39;$overBy=[double]$item.Actual_Expense-[double]$item.Budget_Amount
 $pen=New-Object Drawing.Pen([Drawing.Color]::FromArgb(232,237,243),1);$g.DrawLine($pen,1010,$y+28,1538,$y+28);$pen.Dispose()
 Txt $g $item.Month 1010 $y 12 $ink;Txt $g $item.Category 1110 $y 12 $ink;Txt $g (Money $overBy) 1432 $y 12 $red $true
}
if($over.Count -gt 7){Txt $g ('+'+($over.Count-7)+' more cases shown in report detail') 1010 793 12 $muted}
Save $bmp $g 'budget_dashboard_preview'
Write-Output "Created clearly labeled dashboard design previews in $outDir from the project's actual CSV summaries."
