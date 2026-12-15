SELECT transaction_id,transaction_date,description,transaction_type,amount FROM expenses
WHERE transaction_date >= DATE '2025-01-01' ORDER BY transaction_date DESC;

SELECT TRUNC(transaction_date,'MM') month_start,
 SUM(CASE WHEN transaction_type='Income' THEN amount ELSE 0 END) income,
 SUM(CASE WHEN transaction_type='Expense' THEN amount ELSE 0 END) net_expenses,
 SUM(CASE WHEN transaction_type='Income' THEN amount ELSE -amount END) savings
FROM expenses GROUP BY TRUNC(transaction_date,'MM') ORDER BY month_start;

SELECT c.category_name,SUM(e.amount) net_expenses FROM expenses e
JOIN categories c ON c.category_id=e.category_id WHERE e.transaction_type='Expense'
GROUP BY c.category_name ORDER BY net_expenses DESC;

SELECT b.budget_month,c.category_name,b.budget_amount,NVL(SUM(e.amount),0) actual_expense,
 b.budget_amount-NVL(SUM(e.amount),0) remaining,
 CASE WHEN NVL(SUM(e.amount),0)>b.budget_amount THEN 'OVER' ELSE 'WITHIN' END status
FROM budgets b JOIN categories c ON c.category_id=b.category_id
LEFT JOIN expenses e ON e.category_id=b.category_id AND e.transaction_type='Expense'
 AND e.transaction_date>=b.budget_month AND e.transaction_date<ADD_MONTHS(b.budget_month,1)
GROUP BY b.budget_month,c.category_name,b.budget_amount ORDER BY b.budget_month,c.category_name;
