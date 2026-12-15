# Power BI dashboard guide

## Exact data source and handoff

Power BI imports two prepared CSV files from the project's Outputs folder. It does not currently connect directly to Oracle.

| Power BI table | Get Data source | Used for |
|---|---|---|
| Transactions | Outputs/cleaned_transactions.csv | Income, expenses, savings, monthly trend, category totals, transaction detail |
| BudgetActual | Outputs/budget_vs_actual.csv | Budget amount, actual expense, remaining amount, over-budget status |

The original inputs are Dataset/expenses.csv and Dataset/budgets.csv. The Python/pandas step cleans transactions and joins actual monthly category expenses to the budget file. Its handoff files are the two CSVs listed above. The complete path is shown in data_flow.svg.

### Load the files

1. From the project root, run py Python/expense_analysis.py after installing the requirements. This refreshes the analysis CSVs in Outputs.
2. In Power BI Desktop, choose Home > Get data > Text/CSV.
3. Select Outputs/cleaned_transactions.csv, choose Transform Data, and rename the query to Transactions.
4. Repeat for Outputs/budget_vs_actual.csv and name it BudgetActual.
5. Apply these types: Transactions[Date] = Date; both Month fields = Text; amounts/budget values = Decimal Number; categories and status = Text.
6. Select Close & Apply.

Current workspace note: the Python launcher could not start in the preparation environment. The existing output CSVs were generated and cross-checked in PowerShell, so Power BI can still import them; rerun the Python script later to reproduce those files through pandas.

## Model and measures

Create two small dimensions so a month or category slicer filters both imported tables:

    DimMonth =
    DISTINCT(
        UNION(
            SELECTCOLUMNS(Transactions, "Month", Transactions[Month]),
            SELECTCOLUMNS(BudgetActual, "Month", BudgetActual[Month])
        )
    )

    DimCategory =
    DISTINCT(
        UNION(
            SELECTCOLUMNS(Transactions, "Category", Transactions[Category]),
            SELECTCOLUMNS(BudgetActual, "Category", BudgetActual[Category])
        )
    )

For daily drill-down, an optional date dimension can be created:

    DimDate = CALENDAR(MIN(Transactions[Date]), MAX(Transactions[Date]))

Create one-to-many relationships from DimMonth[Month] to both fact tables' Month fields, and from DimCategory[Category] to both fact tables' Category fields. Use the dimension fields in slicers.

    Total Income =
    CALCULATE(SUM(Transactions[Amount]), Transactions[Transaction_Type] = "Income")

    Total Expenses =
    CALCULATE(SUM(Transactions[Amount]), Transactions[Transaction_Type] = "Expense")

    Net Savings = [Total Income] - [Total Expenses]
    Savings Rate = DIVIDE([Net Savings], [Total Income], 0)
    Total Transactions = COUNTROWS(Transactions)
    Monthly Income = [Total Income]
    Monthly Expenses = [Total Expenses]
    Budget Amount = SUM(BudgetActual[Budget_Amount])
    Actual Expense = SUM(BudgetActual[Actual_Expense])
    Budget Variance = [Budget Amount] - [Actual Expense]
    Budget Utilization = DIVIDE([Actual Expense], [Budget Amount], 0)
    Budget Remaining = [Budget Variance]
    Over Budget Status =
        IF([Budget Variance] < 0, "OVER BUDGET", "WITHIN BUDGET")

Refunds are negative expense amounts and reduce net expenses.

## Suggested report page 1: Financial Overview

- Cards: Total Income, Net Expenses, Savings, Savings Rate.
- KPI cards also show Total Transactions and Budget Utilization.
- Clustered columns: DimMonth[Month], Monthly Income and Monthly Expenses.
- Line chart: monthly savings trend.
- Donut chart: DimCategory[Category] by expense total.
- Clustered columns: Budget Amount and Actual Expense by category.
- Top five expense categories and recent transaction table.
- Slicers: month, category, transaction type, payment method.

## Suggested report page 2: Budget Analysis

- Monthly budget versus actual comparison with a month selector.
- Category variance chart using Budget Variance.
- Over-budget and within-budget categories, colored by Budget Status.
- Monthly expense trend for context.
- Detail table with month, category, budget, actual, variance, and utilization.
- Use conditional formatting: negative variance in red, remaining budget in teal.

Power BI Desktop was not available here, so there is no PBIX file or Power BI screenshot claimed.

Two design preview images are included in `previews/`. They use the actual project CSV summaries to illustrate the proposed overview and budget analysis pages. Each is labeled as a design preview and is not a Power BI Desktop capture.
