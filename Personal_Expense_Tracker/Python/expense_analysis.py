"""Analyze the synthetic Personal Expense Tracker dataset."""
from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "Outputs"

def main():
    OUT.mkdir(exist_ok=True)
    charts = OUT / "charts"
    charts.mkdir(exist_ok=True)
    raw = pd.read_csv(ROOT / "Dataset" / "expenses.csv")
    print(f"Loaded {len(raw)} rows")
    raw["Date"] = pd.to_datetime(raw["Date"], errors="coerce")
    raw["Amount"] = pd.to_numeric(raw["Amount"], errors="coerce")
    required = ["Transaction_ID", "Date", "Amount", "Transaction_Type", "Category"]
    before = len(raw)
    missing_required = int(raw[required].isna().any(axis=1).sum())
    df = raw.dropna(subset=required).drop_duplicates(subset=["Transaction_ID"]).copy()
    df["Transaction_Type"] = df["Transaction_Type"].str.strip().str.title()
    df["Category"] = df["Category"].fillna("Uncategorised").str.strip()
    df["Month"] = df["Date"].dt.to_period("M").astype(str)
    # Count duplicates before drop_duplicates for a transparent cleaning log.
    duplicate_ids = int(raw.dropna(subset=required)["Transaction_ID"].duplicated().sum())
    print(f"Clean rows: {len(df)}; removed {before-len(df)} invalid/duplicate rows")
    print(f"Missing required rows: {missing_required}; duplicate IDs removed: {duplicate_ids}")
    income = df.loc[df.Transaction_Type.eq("Income"), "Amount"].sum()
    expense = df.loc[df.Transaction_Type.eq("Expense"), "Amount"].sum()
    monthly = df.pivot_table(index="Month", columns="Transaction_Type", values="Amount", aggfunc="sum", fill_value=0).reset_index()
    for col in ["Income", "Expense"]:
        if col not in monthly: monthly[col] = 0
    monthly["Savings"] = monthly["Income"] - monthly["Expense"]
    monthly["Transaction_Count"] = monthly["Month"].map(df.groupby("Month").size()).fillna(0).astype(int)
    category = df[df.Transaction_Type.eq("Expense")].groupby("Category", as_index=False)["Amount"].sum().sort_values("Amount", ascending=False)
    budgets = pd.read_csv(ROOT / "Dataset" / "budgets.csv")
    actual = df[df.Transaction_Type.eq("Expense")].groupby(["Month", "Category"], as_index=False)["Amount"].sum()
    comparison = budgets.merge(actual, on=["Month", "Category"], how="left").fillna({"Amount": 0}).rename(columns={"Amount": "Actual_Expense"})
    comparison["Remaining_Budget"] = comparison["Budget_Amount"] - comparison["Actual_Expense"]
    comparison["Status"] = comparison["Remaining_Budget"].apply(lambda x: "Over budget" if x < 0 else "Within budget")
    df.to_csv(OUT / "cleaned_transactions.csv", index=False)
    monthly.to_csv(OUT / "monthly_summary.csv", index=False)
    category.to_csv(OUT / "category_summary.csv", index=False)
    comparison.to_csv(OUT / "budget_vs_actual.csv", index=False)
    top = category.iloc[0].Category if not category.empty else "N/A"
    total_budget = budgets["Budget_Amount"].sum()
    pd.DataFrame([{"Total_Income": income, "Net_Expenses": expense,
                   "Savings": income-expense, "Savings_Rate": (income-expense)/income if income else 0,
                   "Total_Transactions": len(df), "Annual_Budget": total_budget,
                   "Budget_Utilization": expense/total_budget if total_budget else 0,
                   "Highest_Spending_Category": top}]).to_csv(OUT / "kpi_summary.csv", index=False)
    monthly.set_index("Month")[["Income", "Expense", "Savings"]].plot(kind="bar", figsize=(10,5))
    plt.title("Monthly income, expenses and savings"); plt.ylabel("Amount (INR)"); plt.tight_layout(); plt.savefig(charts / "monthly_trend.png", dpi=150); plt.close()
    category.set_index("Category")["Amount"].plot(kind="pie", autopct="%1.0f%%", figsize=(7,7), ylabel="")
    plt.title("Expense by category"); plt.tight_layout(); plt.savefig(charts / "category_distribution.png", dpi=150); plt.close()
    budget_vs_actual = comparison.groupby("Category", as_index=False)[["Budget_Amount", "Actual_Expense"]].sum()
    budget_vs_actual.set_index("Category").plot(kind="bar", figsize=(10,5), color=["#568FA9", "#E06F62"])
    plt.title("Annual budget vs actual by category"); plt.ylabel("Amount (INR)"); plt.tight_layout()
    plt.savefig(charts / "budget_vs_actual.png", dpi=150); plt.close()
    print(f"Income INR {income:,.2f} | Net expenses INR {expense:,.2f} | Savings INR {income-expense:,.2f}")
    print(f"Highest spending category: {top}")
    print(f"Transactions: {len(df)} | annual budget: INR {total_budget:,.2f} | budget utilization: {expense/total_budget:.1%}" if total_budget else "No budget rows available")
    print("Wrote monthly, category, budget, KPI CSVs and three charts.")

if __name__ == "__main__":
    main()
