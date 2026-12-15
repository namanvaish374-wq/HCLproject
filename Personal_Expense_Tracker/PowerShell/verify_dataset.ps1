$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$dataset = Import-Csv (Join-Path $root 'Dataset/expenses.csv')
$budgets = Import-Csv (Join-Path $root 'Dataset/budgets.csv')
$out = Join-Path $root 'Outputs'
$evidence = Join-Path $root 'Evidence/PowerShell'
New-Item -ItemType Directory -Force -Path $out,$evidence | Out-Null
$clean = foreach ($row in $dataset) {
    $date = [datetime]::ParseExact($row.Date,'yyyy-MM-dd',[Globalization.CultureInfo]::InvariantCulture)
    [pscustomobject]@{
        Transaction_ID = [int]$row.Transaction_ID
        Date = $date.ToString('yyyy-MM-dd')
        Description = $row.Description
        Category = $row.Category
        Transaction_Type = $row.Transaction_Type
        Amount = [decimal]::Parse($row.Amount,[Globalization.CultureInfo]::InvariantCulture)
        Payment_Method = $row.Payment_Method
        Month = $date.ToString('yyyy-MM')
    }
}
$income = ($clean | Where-Object Transaction_Type -eq 'Income' | Measure-Object Amount -Sum).Sum
$expense = ($clean | Where-Object Transaction_Type -eq 'Expense' | Measure-Object Amount -Sum).Sum
$monthly = foreach ($group in ($clean | Group-Object Month | Sort-Object Name)) {
    $m = $group.Group
    $mi = ($m | Where-Object Transaction_Type -eq 'Income' | Measure-Object Amount -Sum).Sum
    $me = ($m | Where-Object Transaction_Type -eq 'Expense' | Measure-Object Amount -Sum).Sum
    [pscustomobject]@{Month=$group.Name;Income=$mi;Expense=$me;Savings=$mi-$me}
}
$category = $clean | Where-Object Transaction_Type -eq 'Expense' | Group-Object Category | ForEach-Object {
    [pscustomobject]@{Category=$_.Name;Amount=(($_.Group | Measure-Object Amount -Sum).Sum)}
} | Sort-Object Amount -Descending
$comparison = foreach ($b in $budgets) {
    $actual = ($clean | Where-Object { $_.Month -eq $b.Month -and $_.Category -eq $b.Category -and $_.Transaction_Type -eq 'Expense' } | Measure-Object Amount -Sum).Sum
    if ($null -eq $actual) { $actual = 0 }
    $remaining = [decimal]$b.Budget_Amount - [decimal]$actual
    [pscustomobject]@{Month=$b.Month;Category=$b.Category;Budget_Amount=[decimal]$b.Budget_Amount;Actual_Expense=[decimal]$actual;Remaining_Budget=$remaining;Status=$(if($remaining -lt 0){'Over budget'}else{'Within budget'})}
}
$clean | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $out 'cleaned_transactions.csv')
$monthly | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $out 'monthly_summary.csv')
$category | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $out 'category_summary.csv')
$comparison | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $out 'budget_vs_actual.csv')
$top = $category | Select-Object -First 1
[pscustomobject]@{Total_Income=$income;Net_Expenses=$expense;Savings=($income-$expense);Highest_Spending_Category=$top.Category} | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $out 'kpi_summary.csv')
$log = @(
    'PowerShell dataset verification (independent of the Python script)'
    ('Transactions loaded: {0}' -f $dataset.Count)
    ('Unique transaction IDs: {0}' -f (($dataset.Transaction_ID | Select-Object -Unique).Count))
    ('Months represented: {0}' -f (($monthly | Measure-Object).Count))
    ('Total income: INR {0:N2}' -f $income)
    ('Net expenses: INR {0:N2}' -f $expense)
    ('Savings: INR {0:N2}' -f ($income-$expense))
    ('Highest spending category: {0} (INR {1:N2})' -f $top.Category,$top.Amount)
    'Monthly totals:'
    ($monthly | Format-Table -AutoSize | Out-String).TrimEnd()
    'Budget status counts:'
    ($comparison | Group-Object Status | Select-Object Name,Count | Format-Table -AutoSize | Out-String).TrimEnd()
    'Generated five output CSV files under Outputs.'
)
$log | Tee-Object -FilePath (Join-Path $evidence 'dataset_verification.txt')
