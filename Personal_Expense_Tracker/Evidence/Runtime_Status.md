# Runtime and evidence status

The following work was performed in the local terminal on 15 December 2026.

- The Python command py Python/expense_analysis.py was attempted. Windows could not launch py.exe (The file cannot be accessed by the system), so the pandas implementation itself was not executed.
- Direct execution of the optional PowerShell helper file was blocked by the machine's script execution policy. Dataset calculations and output CSV generation were therefore run as interactive PowerShell commands in the terminal instead.
- The genuine terminal transcript is saved at PowerShell/dataset_verification.txt; it records 180 rows, 180 unique IDs, 12 months, INR 866,400 income, INR 421,080 net expenses, INR 445,320 savings, and 11 over-budget month/category pairs.
- Five CSV outputs and three PNG charts were generated from those PowerShell calculations. They are usable analysis outputs, but they are not evidence of running the Python file.
- Oracle SQL/PL/SQL and Power BI were not executed; their applications were not found in the available command list. Scripts and a dashboard guide are included, with no fabricated results or screenshots.
- Restoring the visible terminal succeeded; genuine screenshots are saved at PowerShell/terminal_verification.png, budget_cases.png, and validation_summary.png.
- The final report is a 39-page academic report with a cover, two contents pages, ordered technical chapters, practical evidence, results, conclusion, viva, and references. It embeds the analytical charts, genuine terminal evidence, and two explicitly labeled dashboard design previews made from the actual CSV summaries. The previews are not Power BI Desktop captures. The exact Power BI import files and source flow are shown. PDF structure is checked with Report/verify_pdf.js.
