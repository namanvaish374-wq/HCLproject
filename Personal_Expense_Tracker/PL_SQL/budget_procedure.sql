SET SERVEROUTPUT ON;
CREATE OR REPLACE PROCEDURE check_monthly_budget(p_month IN DATE,p_category_id IN NUMBER) AS
 v_budget NUMBER(12,2);
 v_actual NUMBER(12,2);
BEGIN
 IF p_month IS NULL OR p_category_id IS NULL THEN
  RAISE_APPLICATION_ERROR(-20001,'Month and category are required');
 END IF;
 SELECT budget_amount INTO v_budget FROM budgets
  WHERE budget_month=TRUNC(p_month,'MM') AND category_id=p_category_id;
 SELECT NVL(SUM(amount),0) INTO v_actual FROM expenses
  WHERE category_id=p_category_id AND transaction_type='Expense'
  AND transaction_date>=TRUNC(p_month,'MM') AND transaction_date<ADD_MONTHS(TRUNC(p_month,'MM'),1);
 IF v_actual>v_budget THEN
  DBMS_OUTPUT.PUT_LINE('OVER BUDGET actual='||v_actual||' budget='||v_budget);
 ELSE
  DBMS_OUTPUT.PUT_LINE('WITHIN BUDGET actual='||v_actual||' budget='||v_budget);
 END IF;
EXCEPTION
 WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('No budget configured for month/category.');
 WHEN TOO_MANY_ROWS THEN DBMS_OUTPUT.PUT_LINE('Duplicate monthly budget configuration.');
 WHEN OTHERS THEN DBMS_OUTPUT.PUT_LINE('Budget check failed: '||SQLERRM); RAISE;
END;
/
