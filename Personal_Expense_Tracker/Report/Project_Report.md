# Personal Expense Tracker and Budget Dashboard

Project No. 9 | Banking and Finance

Student Name: __________________________________________

Roll Number: ____________________________________________

Branch / Section: _______________________________________

Course / Subject: _______________________________________

Submitted To: __________________________________________

Academic Session: _______________________________________

Synthetic coursework dataset | No real personal banking records

<!-- PAGEBREAK -->

## Abstract

This project demonstrates a small personal-finance analysis workflow using synthetic transaction and monthly budget data. The dataset contains 180 transaction rows across January to December 2025, with 24 income rows, 156 expense rows, and 12 negative refund entries. A separate file contains 96 monthly category budgets.

The project prepares Python/pandas code for data cleaning, KPI calculation, monthly and category aggregation, budget comparison, CSV export, and Matplotlib charts. Oracle SQL files define category, expense, and budget tables and include sample inserts and analytical queries. A PL/SQL procedure checks actual monthly spending against a category budget. The Power BI guide identifies the two prepared CSV files to import and describes a two-page dashboard, data model, slicers, and DAX measures.

Power BI Desktop, Oracle Database, and a runnable Python launcher were not available in the execution environment. Therefore, the report distinguishes prepared source code from executed results. The financial outputs and terminal screenshot were produced with PowerShell from the synthetic CSVs. The report includes these genuine results, generated charts, a 19-case validation record, diagrams, and clear limits on unexecuted components.

<!-- PAGEBREAK -->

## 1. Introduction

Personal budgeting requires a person to relate everyday purchases to monthly income and financial plans. A transaction list by itself does not make trends obvious. Grouping by time and category can reveal recurring costs, seasonal changes, savings, and overspending.

This project takes a data-analysis approach to the problem. Transaction rows are stored in a comma-separated file with a stable transaction ID, date, description, category, type, amount, and payment method. Monthly planned amounts are stored in a separate budget file. Processing turns these inputs into cleaned transaction rows, monthly summaries, category totals, key performance indicators, and budget variance results.

The project was selected as Project No. 9 in the supplied topic spreadsheet. It sits in the Banking and Finance domain and combines programming, database concepts, data analysis, and dashboard design. The sample data is synthetic, so it is suitable for demonstration without exposing personal financial information.

The report follows the supplied practical report's academic sequence, while its technical content, results, examples, and evidence are specific to this project.

<!-- PAGEBREAK -->

## 2. Project Overview and Problem Statement

The application is a data-analysis workflow for personal income and spending. It does not connect to a real bank, initiate payments, or provide financial advice. It demonstrates how records can be prepared for review and visualization.

### Problem statement

When income and expenses are stored as individual rows, a student or household may find it difficult to answer basic questions: How much was earned during a month? Which categories consumed the most money? How much remained after spending? Did any category exceed its planned budget? A manual calculation becomes error-prone as rows increase and refunds are mixed with purchases.

The project addresses these questions by standardizing input files and applying repeatable transformations. Monthly and category groups reduce many rows into understandable totals. A budget comparison joins actual net spending to the matching month/category plan. The output is intended to support observation, not replace responsible financial decisions.

### Intended users

The primary user is a student demonstrating data-analysis techniques. A secondary user is anyone learning how transaction data can be organized and summarized. The current implementation is a single-user offline coursework prototype with synthetic values.

<!-- PAGEBREAK -->

## 3. Objectives and Scope

### Objectives

- Store income and expense transactions in a consistent tabular schema.
- Keep a separate monthly budget for each expense category.
- Parse and validate dates and numeric amounts.
- Identify missing required fields and repeated transaction IDs.
- Treat refunds as negative expense values.
- Calculate total income, net expenses, savings, savings rate, and budget utilization.
- Summarize monthly income, expenses, and savings.
- Rank expense categories and identify the largest expense category.
- Compare actual net category spending with monthly budgets.
- Prepare Oracle SQL and PL/SQL source files.
- Identify the exact CSV handoff used by Power BI.
- Record only results that were actually computed and retain genuine evidence.

### Scope boundaries

This is an offline analytical prototype. It has no authentication, multi-user permissions, bank API, encryption-at-rest layer, transaction editing interface, or cloud service. It does not infer a user's intent or make investment recommendations. Production use would require security, access control, retention, consent, and stronger operational testing.

The dataset uses 12 months so that the report can examine a full annual cycle. Student, roll-number, faculty, and institution fields remain blank for the submitter to complete.

<!-- PAGEBREAK -->

## 4. Requirements and Technologies

| Area | Requirement or use |
|---|---|
| Python | Planned runtime for repeatable analysis |
| pandas | CSV input, cleaning, grouping, joins, and output |
| Matplotlib | Monthly, category, and budget charts |
| Oracle SQL | Relational schema, seed statements, and analysis queries |
| PL/SQL | Stored monthly budget check procedure |
| Power BI | Interactive reporting from prepared output CSVs |
| PowerShell | Independent calculations and genuine terminal evidence in this environment |
| Node.js | Deterministic synthetic-data and PDF-building utilities |

The Python project declares pandas and Matplotlib in requirements.txt. Oracle execution requires an Oracle Database schema and a SQL client. Power BI requires Power BI Desktop to create and test a PBIX file.

The analysis code uses local relative paths derived from the Python file location, so it does not depend on a particular drive letter. The output folder is created when the Python script runs. The generated CSV files are also available in the current workspace from an independent PowerShell calculation; this is not evidence that the Python file itself ran.

<!-- PAGEBREAK -->

## 5. System Architecture

The solution has two parallel implementation tracks. The file-analysis track starts with synthetic transaction and budget CSVs, prepares data, and exports summaries for charts and dashboard import. The relational track represents categories, transactions, and budgets in Oracle tables and adds SQL and PL/SQL examples.

The diagram separates the Power BI handoff from the Oracle track. Power BI is designed to import the prepared CSV outputs. It is not configured to query Oracle directly. The report therefore avoids suggesting that the database and dashboard were connected or executed together.

The evidence track stores terminal output, CSV checks, generated charts, test results, and this report. In the available environment, PowerShell executed the cross-check; the Python, Oracle, and Power BI runtimes were unavailable. The architecture records the intended end-to-end design while the evidence section states which part actually ran.

<!-- PAGEBREAK -->

## 6. Data Flow Diagram and Power BI Source

The dashboard's data source is explicit. The original input files are Dataset/expenses.csv and Dataset/budgets.csv. The Python/pandas step is designed to clean transaction rows, derive the Month field, aggregate actual expense by Month and Category, and merge actuals against planned budgets.

Power BI imports these two files from Outputs:

| Power BI query/table | Exact file | Main fields |
|---|---|---|
| Transactions | Outputs/cleaned_transactions.csv | Date, Month, Category, Transaction_Type, Amount, Payment_Method |
| BudgetActual | Outputs/budget_vs_actual.csv | Month, Category, Budget_Amount, Actual_Expense, Remaining_Budget, Status |

In Power BI Desktop, the intended route is Home > Get Data > Text/CSV. Load each file, rename the query to the table name above, set data types, and choose Close & Apply. Dataset/expenses.csv and Dataset/budgets.csv are the upstream inputs; they are not the two files selected by the dashboard user.

The arrows on this page show that handoff. The project does not claim a live Oracle connection. The standalone diagram is also saved in PowerBI/data_flow.svg and Diagrams/data_flow.svg.

<!-- PAGEBREAK -->

## 7. Project Workflow

1. Generate the synthetic inputs from a deterministic local generator.
2. Check the transaction schema, IDs, dates, amount formats, and transaction types.
3. Parse amounts and dates, remove invalid required rows, and deduplicate by transaction ID.
4. Preserve refunds as negative Expense rows so they reduce net spend.
5. Derive the Month key from each transaction date.
6. Calculate income, net expense, savings, monthly and category summaries.
7. Match actual category spending with its month/category budget.
8. Export CSV outputs and create charts for evidence.
9. Prepare SQL schema and seed statements from the same input data.
10. Use the output CSVs as the specified Power BI import handoff.
11. Reconcile results independently and record runtime limitations.
12. Build the academic report from verified project artifacts.

This sequence separates data generation, transformation, validation, and presentation. A changed input can be reprocessed through the Python script in a runtime where pandas and Matplotlib are installed.

<!-- PAGEBREAK -->

## 8. Data Processing Method

The data-processing workflow follows five stages.

### Read and profile

Read expenses.csv and budgets.csv. Confirm row counts, column names, category coverage, transaction types, date range, and refund count before deriving metrics.

### Clean and normalize

Convert Date to a date value and Amount to a numeric value. Remove rows missing required identifiers, dates, amounts, types, or categories. Drop duplicate transaction IDs after identifying them. Normalize type and category whitespace and capitalization.

### Derive and aggregate

Derive a year-month key such as 2025-06. Aggregate income and expenses by month, and net expenses by category. The budget join uses both Month and Category so a category's spending is compared to the correct month's plan.

### Export and verify

Write cleaned transaction, monthly, category, KPI, and budget comparison CSVs. Recompute critical totals independently and compare the budget variance formula for every row.

<!-- PAGEBREAK -->

## 9. Dataset Schema

The transaction dataset contains 180 rows from January 1 to December 28, 2025. Its seven columns are:

| Field | Meaning | Example |
|---|---|---|
| Transaction_ID | Unique row identifier | 5001 |
| Date | ISO calendar date | 2025-01-01 |
| Description | Short synthetic label | Monthly rent |
| Category | Income or spending group | Housing |
| Transaction_Type | Income or Expense | Expense |
| Amount | INR amount, with negative expenses for refunds | 18500.00 |
| Payment_Method | Synthetic payment channel | Bank transfer |

The separate budgets.csv contains Month, Category, and Budget_Amount. It has 96 rows: eight expense categories for each of 12 months. The Category key is shared with transactions; Month uses the stable YYYY-MM form to make monthly joins unambiguous.

The source files use UTF-8 CSV with a header row. The amount is stored to two decimal places. The ISO date format prevents day/month interpretation ambiguity.

<!-- PAGEBREAK -->

## 10. Synthetic Dataset Construction and Quality Profile

The dataset generator is deterministic, uses no internet source, and creates no real bank or personal account records. It generates 12 months with 15 transactions each: two income entries and thirteen expense entries, including one refund. In total there are 24 income rows, 156 Expense rows, and 12 refunds.

The transaction categories are Food, Transport, Housing, Utilities, Entertainment, Healthcare, Education, Shopping, Salary, and Other Income. Eight expense categories receive a monthly budget. Salary and Other Income are not budget categories.

The generator varies salary, secondary income, food, transport, utilities, entertainment, healthcare, education, and shopping amounts by month. Housing remains a recurring amount. Refunds are represented as negative shopping expenses. This creates visible trends and budget breaches while keeping the rules easy to inspect.

Quality checks found 180 transaction rows and 180 unique IDs, all dates parsed successfully, 10 distinct categories, 12 months, 12 refunds, and 96 unique month/category budgets. Each month contains 15 transactions. No missing required values or duplicate transaction IDs were found in the final generated file.

<!-- PAGEBREAK -->

## 11. Cleaning and Validation Rules

The Python analysis converts Date with error coercion and converts Amount to numeric. Invalid date or amount strings become missing values, which are then removed because those fields are necessary for time-based and financial calculations. Rows missing a transaction ID, type, or category are also removed. The ID deduplication rule keeps one row per Transaction_ID.

After cleaning, transaction types are stripped and title-cased. Category values are stripped. Month is derived using the calendar month from Date. The output retains all source fields plus Month, so dashboard users can filter by both an exact date and an aggregated month.

The current generated data does not intentionally include nulls or duplicates; its checks therefore demonstrate that none are present. The cleaning code is still written to handle those cases if a future CSV contains them. A test case should inject a duplicate or invalid row into a temporary copy before asserting the removal path; the original synthetic input remains intact.

<!-- PAGEBREAK -->

## 12. Financial Conventions and Refund Treatment

Income rows are positive. Ordinary expense rows are positive. A refund is a negative row whose Transaction_Type remains Expense. This convention lets the expense sum directly represent net expense after refunds.

Let I be the sum of Income amounts and E be the sum of Expense amounts, including negative refunds:

    Net Expenses = sum(Amount where Transaction_Type = Expense)
    Savings = I - E
    Savings Rate = Savings / I

The 12 refund rows total INR 5,400. Positive expense transactions total INR 426,480; after refunds the net expenses are INR 421,080. Excluding refunds from the expense group would overstate net spending by INR 5,400 and understate savings by the same amount.

The annual budget is the sum of all 96 monthly budget rows. Budget Remaining is Budget Amount minus Actual Expense. Negative remaining value means spending exceeded the plan. Budget Utilization is actual net expense divided by the budget amount; it is not a credit utilization measure.

<!-- PAGEBREAK -->

## 13. Database Design

The relational design uses three tables.

| Table | Role | Key relationship |
|---|---|---|
| CATEGORIES | Controlled category names | Parent of EXPENSES and BUDGETS |
| EXPENSES | Income and expense transaction records | Foreign key category_id |
| BUDGETS | Monthly category spending limits | Foreign key category_id; unique month/category |

CATEGORIES uses an identity numeric primary key and a unique required name. EXPENSES uses transaction_id as the primary key, requires a date, description, category, type, amount, and payment method, and restricts type to Income or Expense. BUDGETS uses an identity key, requires month/category/amount, rejects negative budgets, and prevents duplicate plans for one category in the same month.

The design normalizes category labels so a spelling correction is made once in the category dimension instead of repeated across every transaction. The budget foreign key ensures each budget refers to a known category.

<!-- PAGEBREAK -->

## 14. Entity Relationship Diagram

The one-to-many relationship from CATEGORIES to EXPENSES allows many transactions to use the same category. The one-to-many relationship from CATEGORIES to BUDGETS allows the same category to have a plan for each month. A unique constraint on budget_month and category_id enforces one budget per category/month.

EXPENSES stores both income and expense events in one fact table, distinguished by transaction_type. BUDGETS stores plans separately from actual transactions, so planned amounts are not mixed into actual cash flow. The diagram labels primary and foreign keys and shows the refund convention.

The SVG source is Diagrams/er_diagram.svg. Oracle execution was unavailable, so the diagram documents the intended schema and does not claim a live database inspection.

<!-- PAGEBREAK -->

## 15. Oracle DDL and Constraints

The DDL creates categories first, followed by expenses and budgets so foreign-key targets exist. The category identity key can be generated automatically. The transaction ID is supplied by the CSV and remains the transaction primary key.

Important constraints include:

- Primary keys on category_id, transaction_id, and budget_id.
- Unique category_name and unique budget_month/category_id.
- NOT NULL on required transaction, category, and budget columns.
- A CHECK constraint restricting transaction_type to Income or Expense.
- A CHECK constraint preventing a negative budget amount.
- Foreign keys from expenses and budgets to categories.

Representative Oracle SQL:

    CREATE TABLE expenses (
      transaction_id NUMBER PRIMARY KEY,
      transaction_date DATE NOT NULL,
      description VARCHAR2(120) NOT NULL,
      category_id NUMBER NOT NULL REFERENCES categories(category_id),
      transaction_type VARCHAR2(10) NOT NULL
        CHECK (transaction_type IN ('Income','Expense')),
      amount NUMBER(12,2) NOT NULL,
      payment_method VARCHAR2(20) NOT NULL
    );

The complete DDL is SQL/create_tables.sql. It was reviewed for required constraint declarations but was not executed against Oracle.

<!-- PAGEBREAK -->

## 16. Seed Data and Loading

SQL/insert_data.sql contains ten category inserts, 180 transaction inserts, and 96 budget inserts, followed by commits. Each transaction and budget statement looks up category_id by category_name, so the file does not assume that generated identity values have a particular number.

The transaction dates use Oracle DATE literals in YYYY-MM-DD form. Amounts are formatted with a decimal point and two fractional digits. Text values are quoted and escaped. The seed statements are generated from the synthetic CSVs to keep the database fixture aligned with the analysis input.

For a clean load, create the tables first, run the category seed statements, then transaction and budget rows. Running the file twice against the same schema will violate primary or unique keys; reset or recreate the sample tables before a fresh load. The SQL file is prepared but not executed because Oracle was unavailable.

<!-- PAGEBREAK -->

## 17. SQL Analysis Queries

analysis_queries.sql includes four query patterns.

1. Recent transaction listing filters by a starting date and orders newest first.
2. Monthly aggregation uses TRUNC(transaction_date, 'MM') and conditional sums to calculate income, net expenses, and savings.
3. Category analysis joins expenses to categories, filters Expense rows, groups by category, and orders by net expense.
4. Budget comparison left-joins expenses to each budget within a half-open month interval. NVL returns zero when no transaction exists, and CASE labels the result OVER or WITHIN.

The month interval uses transaction_date >= budget_month and transaction_date < ADD_MONTHS(budget_month, 1). This avoids including a date from the next month and does not depend on a time component being exactly midnight.

These are valid-looking Oracle SQL scripts by syntax review; no query result is claimed from Oracle. The report's numerical totals come from the CSV cross-check, not SQL execution.

<!-- PAGEBREAK -->

## 18. PL/SQL Budget Procedure

check_monthly_budget accepts a month and category ID. It rejects null arguments, reads the budget for the truncated month, sums actual Expense rows for the same month/category, and prints either OVER BUDGET or WITHIN BUDGET with the actual and planned values.

Exception branches distinguish a missing budget (NO_DATA_FOUND), duplicate configuration (TOO_MANY_ROWS), and other database errors. The generic branch prints the error and re-raises it rather than silently hiding a failure. A zero-activity month is handled with NVL and compares actual zero against the configured plan.

The intended test cases are: Entertainment in an overspend month, a category within budget, and a month/category without a configured budget. They remain NOT RUN because no Oracle runtime was available. The procedure is in PL_SQL/budget_procedure.sql.

<!-- PAGEBREAK -->

## 19. Python Application Architecture

Python/expense_analysis.py is organized as a single readable command-line analysis. ROOT is resolved from the script path, and OUT points to the project's Outputs folder. main() creates output directories, reads the raw CSV, converts types, cleans required fields and duplicate IDs, derives Month, calculates aggregates, writes CSVs, creates charts, and prints a short run summary.

The principal in-memory objects are:

- raw: original transaction DataFrame.
- df: cleaned transactions with a derived Month.
- monthly: one row per month with income, expense, savings, and transaction count.
- category: net expense total grouped by category.
- budgets: monthly budget rows.
- comparison: budget rows joined to actual expense by Month and Category.

This division keeps source data, cleaned data, and aggregated results distinct. Python did not run in this environment because py.exe could not launch, so code behavior is explained from source and cross-checked outputs are separately labeled PowerShell results.

<!-- PAGEBREAK -->

## 20. Python Cleaning and Export

The required-field list includes Transaction_ID, Date, Amount, Transaction_Type, and Category. Date conversion uses pandas.to_datetime with errors='coerce'. Amount conversion uses pandas.to_numeric with the same error handling. Rows that cannot support the required calculations are removed, and duplicated IDs are removed after recording a duplicate count.

The transformation normalizes text fields and derives Month from Date. Income and expense values are not made absolute: the negative refund amount must remain negative to reduce net expenses. The script exports cleaned_transactions.csv, monthly_summary.csv, category_summary.csv, budget_vs_actual.csv, and kpi_summary.csv.

Representative source logic:

    raw["Date"] = pd.to_datetime(raw["Date"], errors="coerce")
    raw["Amount"] = pd.to_numeric(raw["Amount"], errors="coerce")
    df = raw.dropna(subset=required)
    df = df.drop_duplicates(subset=["Transaction_ID"])
    df["Month"] = df["Date"].dt.to_period("M").astype(str)

Outputs are intended for reproducible analysis and direct Power BI import. The currently populated outputs came from PowerShell because the Python launcher was unavailable.

<!-- PAGEBREAK -->

## 21. Financial Calculations with Worked Example

The annual income is the sum of all 24 income rows. Net expenses sum all 156 Expense rows, including 12 negative refunds. Savings is income less net expenses.

| Measure | Calculation | Verified value |
|---|---|---:|
| Income | Sum of Income amounts | INR 866,400 |
| Net expenses | Sum of Expense amounts, refunds included | INR 421,080 |
| Savings | 866,400 - 421,080 | INR 445,320 |
| Savings rate | 445,320 / 866,400 | 51.40% |

Example: the June Entertainment transaction is INR 1,820. Its planned monthly budget is INR 1,800. Remaining budget is 1,800 - 1,820 = -INR 20, so the row is Over budget. For January Shopping, the purchase of INR 2,200 and refund of INR 450 produce net actual spending of INR 1,750. Against a budget of INR 2,500, the category remains INR 750 within plan.

<!-- PAGEBREAK -->

## 22. Monthly and Category Analysis

Each month has 15 transactions. Monthly income rises from INR 67,800 in January to INR 76,600 in December. Net monthly expenses rise from INR 31,460 to INR 38,720. Monthly savings therefore move from INR 36,340 to INR 37,880.

Annual category totals show Housing as the largest expense at INR 222,000, approximately 52.7% of net expenses. Food is next at INR 54,000. Utilities total INR 34,650, Shopping INR 27,600, Education INR 25,800, Entertainment INR 22,560, Transport INR 22,230, and Healthcare INR 12,240.

The annual budget total is INR 511,200. Actual net expense of INR 421,080 gives budget utilization of approximately 82.37%. There are 11 over-budget month/category rows out of 96; the remaining 85 rows are within budget. Entertainment exceeds its monthly budget in seven months, while Shopping exceeds its plan in four months.

<!-- PAGEBREAK -->

## 23. Monthly Income and Expense Chart

The monthly clustered column chart compares income and net expense for each month. The income bars remain above the expense bars in all 12 months, consistent with positive savings for every monthly group. The difference between bars is the monthly savings amount.

The chart uses a shared vertical scale and a separate legend for Income and Net Expenses. The chart is generated from the verified monthly_summary.csv calculations and saved as Outputs/charts/monthly_spending.png. It is a data visualization, not a screenshot of a Python run.

Observation: both income and expenses increase through the year in the synthetic generator. This pattern is deliberate and reproducible; it should not be interpreted as a real household forecast. The monthly CSV retains exact values for independent checking and Power BI import.

<!-- PAGEBREAK -->

## 24. Category and Budget Charts

The category distribution chart visualizes the net expense totals from category_summary.csv. Housing dominates the sample, while Healthcare is the smallest category. Negative refunds reduce the Shopping category total before the chart is drawn.

The annual budget comparison chart groups the 96 budget rows and actual expense rows by category. It shows that the annual totals for Housing and several other categories remain within their combined plans, while Entertainment and Shopping exceed the annualized plan because of repeated monthly breaches.

| Chart file | Purpose |
|---|---|
| Outputs/charts/category_distribution.png | Share of net expense by category |
| Outputs/charts/budget_vs_actual.png | Annual planned budget versus actual by category |

Charts are generated from the actual PowerShell cross-check outputs in this workspace. The Python source also defines equivalent Matplotlib figures but was not executed here.

<!-- PAGEBREAK -->

## 25. Power BI Data Source and Semantic Model

Power BI's two source queries are not the original CSVs. The dashboard imports Outputs/cleaned_transactions.csv as Transactions and Outputs/budget_vs_actual.csv as BudgetActual using Home > Get Data > Text/CSV. This is the exact handoff shown in the data-flow diagram on page 10 and in PowerBI/data_flow.svg.

Transactions supports income, expenses, savings, month trends, categories, payment method, and transaction details. BudgetActual supplies planned amount, actual expense, remaining amount, and status. It does not currently connect directly to Oracle. The Oracle scripts form a separate prepared implementation track.

For cross-filtering, create DimMonth and DimCategory tables from the union of their values in both fact tables. Relate each dimension one-to-many to both facts. Use dimension fields for slicers. An optional DimDate supports daily drill-down from Transactions[Date]. Set Month as text in YYYY-MM form and all amounts as decimal number.

Because Power BI Desktop was not installed, the file handoff and semantic model are documented rather than represented as a created PBIX.

<!-- PAGEBREAK -->

## 26. Dashboard Page 1 - Financial Overview

The overview page answers “How is the sample budget performing overall?” KPI cards should show Total Income, Total Expenses, Net Savings, Savings Rate, Total Transactions, and Budget Utilization. These cards provide a quick annual or filtered summary.

The clustered column chart compares monthly income and expenses. A line chart shows monthly savings. A donut chart shows category spending. A horizontal bar chart ranks the top five expense categories. A recent transaction table includes date, description, category, transaction type, amount, and payment method.

Slicers for month, category, transaction type, and payment method allow a user to narrow the view. The month and category dimensions should filter both transaction and budget facts. The report guide includes visual field mappings and the DAX measure definitions.

The following dashboard design preview uses actual project summaries to show the intended visual arrangement and KPI values. It is locally rendered, not captured from Power BI Desktop; no PBIX was available to render or verify.

<!-- PAGEBREAK -->

## 27. Dashboard Page 2 - Budget Analysis

The budget page focuses on planned versus actual category spending. A clustered column or bar chart compares Budget Amount with Actual Expense by category and month. A variance chart shows Budget Variance, with negative values highlighted as overspend.

Add separate cards or tables for over-budget and within-budget categories. A conditional-formatting rule can use the Status field: red for Over budget and teal/green for Within budget. A monthly net expense line provides time context, while a detail table lists Month, Category, Budget Amount, Actual Expense, Budget Remaining, and Status.

The filter context should be visible so viewers know whether they are looking at one month or all 12 months. A month slicer should control category comparisons, and category selection should cross-filter detail rows. The following dashboard design preview shows actual annual category budgets, actual spending, and over-budget cases. It is locally rendered, not captured from Power BI Desktop. Interaction tests require Power BI Desktop and remain not run.

<!-- PAGEBREAK -->

## 28. DAX Measures

The Power BI guide provides explicit measures:

    Total Income =
    CALCULATE(SUM(Transactions[Amount]), Transactions[Transaction_Type] = "Income")

    Total Expenses =
    CALCULATE(SUM(Transactions[Amount]), Transactions[Transaction_Type] = "Expense")

    Net Savings = [Total Income] - [Total Expenses]
    Savings Rate = DIVIDE([Net Savings], [Total Income], 0)
    Total Transactions = COUNTROWS(Transactions)
    Budget Amount = SUM(BudgetActual[Budget_Amount])
    Actual Expense = SUM(BudgetActual[Actual_Expense])
    Budget Variance = [Budget Amount] - [Actual Expense]
    Budget Utilization = DIVIDE([Actual Expense], [Budget Amount], 0)
    Over Budget Status =
        IF([Budget Variance] < 0, "OVER BUDGET", "WITHIN BUDGET")

Income and expense measures respect the current filter context. The Month and Category dimensions make the same slicers filter both imported fact tables. DIVIDE returns zero when the denominator is zero, avoiding a divide-by-zero error.

Budget Variance is positive when plan remains and negative when spending exceeds plan. Budget Utilization is Actual Expense divided by Budget Amount. The DAX is proposed and documented, not executed in a PBIX.

<!-- PAGEBREAK -->

## 29. Actual Terminal Screenshot and Observations

The screenshot on this page is a genuine capture of a visible PowerShell terminal displaying the current CSV cross-check. It shows the 180-row count, unique IDs, 12 months, annual income, net expenses, savings, the highest category, monthly results, and budget status count. The screenshot is also stored at Evidence/PowerShell/terminal_verification.png.

The matching text log is Evidence/PowerShell/dataset_verification.txt. The screenshot states that PowerShell performed the cross-check and Python was not run. The terminal display is therefore evidence of the PowerShell calculation, not of pandas execution.

The report also includes three analytical charts and two clearly labeled Power BI design previews. They illustrate the proposed report pages with actual project CSV values, but are not screenshots of Power BI Desktop. Oracle SQL and PL/SQL execution screenshots are not included because those runtimes were unavailable.

<!-- PAGEBREAK -->

## 30. Testing Methodology and Cases TC01-TC10

Validation uses the final source CSVs and output CSVs. PowerShell independently parses dates, checks identifiers and domains, recomputes financial totals, and verifies group and budget-variance formulas. A case is marked PASS only when the corresponding check was actually computed. Software-dependent cases remain NOT RUN.

| ID | Test | Expected | Actual status |
|---|---|---|---|
| TC01 | Load transaction CSV | 180 rows | PASS |
| TC02 | Required fields | Seven expected columns | PASS |
| TC03 | Transaction ID uniqueness | 180 unique IDs | PASS |
| TC04 | ISO date parse | 180 valid dates | PASS |
| TC05 | Type domain | Income or Expense only | PASS |
| TC06 | Refund encoding | 12 negative Expense rows | PASS |
| TC07 | Income total | Reconcile to KPI CSV | PASS |
| TC08 | Net expense total | Include negative refunds | PASS |
| TC09 | Savings identity | Income minus net expense | PASS |
| TC10 | Monthly groups | 12 groups, 15 rows each | PASS |

The detailed inputs and actual results are in Tests/test_cases.csv and Evidence/Testing/validation_results.csv.

<!-- PAGEBREAK -->

## 31. Testing Results TC11-TC19

| ID | Test | Expected | Actual status |
|---|---|---|---|
| TC11 | Category sum | Equals total net expenses | PASS |
| TC12 | Budget coverage | 96 comparison rows | PASS |
| TC13 | Budget key uniqueness | No duplicate month/category | PASS |
| TC14 | Variance arithmetic | Plan minus actual per row | PASS |
| TC15 | Status sign rule | Label matches variance sign | PASS |
| TC16 | Oracle DDL static review | PK/FK/NOT NULL/CHECK present | PASS - static review |
| TC17 | Oracle execution | Run DDL and analysis queries | NOT RUN - unavailable |
| TC18 | PL/SQL execution | Test over/within/missing budget | NOT RUN - unavailable |
| TC19 | Power BI interactions | Test slicers and filters | NOT RUN - unavailable |

The validation summary records 16 PASS cases, three NOT RUN cases, and zero failures. TC16 is only a source-file content check; it is not an Oracle syntax execution test. No SQL or dashboard runtime pass is implied.

<!-- PAGEBREAK -->

## 32. Results and Conclusion

The independently verified sample totals are INR 866,400 income, INR 421,080 net expenses, INR 445,320 savings, and a 51.40% savings rate. Total budget is INR 511,200, with 82.37% utilization. Housing is the largest category at INR 222,000. The analysis identifies 11 overspent month/category rows and 85 within-budget rows.

The work demonstrates how a consistent transaction schema, refund convention, group-by calculations, and budget joins support clear financial summaries. The CSV outputs and charts are reproducible from the deterministic inputs. The Power BI handoff now names the exact two output files to load.

The project is a coursework prototype, not a production finance application. The Python, Oracle, PL/SQL, and Power BI source components are prepared, but actual runtime validation of those programs remains dependent on installing or accessing those tools.

<!-- PAGEBREAK -->

## 33. Limitations, Security, and Future Scope

### Limitations

The data is synthetic and deliberately regular. It does not model bank settlement delays, split transactions, multiple currencies, chargebacks, recurring-payment detection, or user edits. Python, Oracle, PL/SQL, and Power BI could not be executed in this environment. The current report therefore separates verified PowerShell results from proposed implementations.

### Security considerations

Real financial records should be stored with access controls and encryption appropriate to the deployment environment. Do not commit private transaction data, credentials, or account identifiers to a public repository. A personal expense tool should minimize data collection and define retention and backup rules.

### Future scope

Run the pandas pipeline in a Python environment, execute the SQL and procedure in Oracle, and build the two-page PBIX. Add calendar tables and account-level dimensions, allow user-defined budgets, support import validation messages, and compare results across categories and years. Add automated tests for nulls, duplicates, invalid amounts, and missing budgets before expanding to real data.

<!-- PAGEBREAK -->

## 34. Viva Questions and Answers

1. What does the project analyze? Income, net expenses, savings, category spending, and budgets.
2. Why keep budgets separate from transactions? Planned amounts and actual cash movements have different meanings.
3. How does a refund affect the total? A negative Expense amount reduces net spending.
4. How is savings calculated? Total income minus net expenses.
5. What is the savings rate here? Savings divided by income, approximately 51.40%.
6. What does a primary key do? It uniquely identifies each row.
7. Why use a foreign key for category_id? It ensures referenced categories exist.
8. What does GROUP BY do? It calculates aggregates per month or category.
9. What is the budget variance formula? Budget amount minus actual expense.
10. Which two files does Power BI import? cleaned_transactions.csv and budget_vs_actual.csv from Outputs.
11. Does Power BI connect directly to Oracle in this project? No, the documented handoff is CSV import.
12. Were Python and Oracle executed? No; the launcher and database tools were unavailable.

<!-- PAGEBREAK -->

## References and Project File Index

1. ABES 2nd Year B.Tech Data Analyst Project List, user-provided spreadsheet, Project No. 9.
2. Project synthetic inputs and generated outputs in Dataset and Outputs.
3. pandas documentation, User Guide and API reference.
4. Matplotlib documentation, Pyplot tutorials.
5. Oracle Database SQL Language Reference.
6. Oracle PL/SQL Language Reference.
7. Microsoft Learn, Power BI documentation.

Important files:

- Python/expense_analysis.py and requirements.txt
- SQL/create_tables.sql, SQL/insert_data.sql, SQL/analysis_queries.sql
- PL_SQL/budget_procedure.sql
- PowerBI/PowerBI_Guide.md and PowerBI/data_flow.svg
- Diagrams/system_architecture.svg, data_flow.svg, project_workflow.svg, data_processing.svg, er_diagram.svg
- Outputs/*.csv and Outputs/charts/*.png
- Evidence/PowerShell, Evidence/Testing, Tests/test_cases.csv
- Report/Final_Project_Report.pdf and Report/Project_Report.md
