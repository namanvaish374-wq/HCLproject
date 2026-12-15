# Personal Expense Tracker and Budget Dashboard

Fresh implementation for spreadsheet topic Project 9. Not modeled on the supplied PDF. Personal details are blank.

## Contents
- Dataset/expenses.csv: 180 deterministic synthetic transactions across 12 months.
- Dataset/budgets.csv: 96 monthly category budgets.
- Dataset/generate_synthetic_data.js: reproducible synthetic CSV generator.
- Python/expense_analysis.py: pandas cleaning, KPIs, CSV outputs and charts.
- SQL/: Oracle DDL, seed data and analysis queries.
- PL_SQL/budget_procedure.sql: monthly budget check.
- PowerBI/PowerBI_Guide.md: exact Get Data sources, model, DAX, and two-page design.
- PowerBI/data_flow.svg: source-to-Power-BI handoff diagram.
- PowerBI/previews/: two clearly labeled dashboard design previews using actual project summaries (not Power BI Desktop captures).
- Diagrams/: system architecture, data flow, ER, workflow, and processing diagrams.
- Tests/test_cases.csv: test cases with honest run status.
- Report/Project_Report.md: report on this implementation.
- Report/Final_Project_Report.pdf: structured report with contents pages, actual figures, dashboard design previews, and terminal evidence.
- Report/build_report.js: reproducible PDF builder.
- Evidence/Runtime_Status.md: actual tool availability and execution record.
- Evidence/PowerShell/terminal_verification.png: genuine PowerShell output screenshot.
- Evidence/PowerShell/budget_cases.png: genuine budget-overrun terminal screenshot.
- Evidence/PowerShell/validation_summary.png: genuine test-summary terminal screenshot.

## Run
Install requirements with py -m pip install -r requirements.txt, then run py Python/expense_analysis.py from this folder. Current CSV outputs and three charts were generated and cross-checked in PowerShell because py.exe could not launch here; see Evidence for details.

Transactions span January-December 2025. Income is positive; expenses are positive except refunds, represented by negative expense amounts. Power BI imports Outputs/cleaned_transactions.csv and Outputs/budget_vs_actual.csv.

Student: ____________________  Roll number: ____________________  Institution: ____________________
