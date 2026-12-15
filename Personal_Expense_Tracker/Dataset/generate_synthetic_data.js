// Deterministically create a 12-month synthetic personal-finance dataset.
const fs = require("fs");
const path = require("path");
const dir = __dirname;
function csv(rows, columns) {
  const q = value => '"' + String(value).replace(/"/g, '""') + '"';
  return [columns.map(q).join(","), ...rows.map(r => columns.map(c => q(r[c])).join(","))].join("\n") + "\n";
}
const transactions = [];
const categories = ["Food","Transport","Housing","Utilities","Entertainment","Healthcare","Education","Shopping","Salary","Other Income"];
let id = 5001;
function add(month, day, description, category, type, amount, method) {
  transactions.push({
    Transaction_ID:id++,
    Date:"2025-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0"),
    Description:description, Category:category, Transaction_Type:type,
    Amount:Number(amount).toFixed(2), Payment_Method:method
  });
}
for (let month=1; month<=12; month++) {
  add(month,1,"Monthly salary","Salary","Income",65000+month*500,"Bank transfer");
  add(month,14,"Secondary freelance income","Other Income","Income",2000+month*300,"Bank transfer");
  add(month,1,"Monthly rent","Housing","Expense",18500,"Bank transfer");
  for (let week=1; week<=4; week++) add(month,week*6,"Weekly groceries","Food","Expense",850+month*25+week*45,"UPI");
  add(month,8,"Local commute","Transport","Expense",700+month*50,"UPI");
  add(month,20,"Transit pass","Transport","Expense",600+month*35,"Card");
  add(month,12,"Electricity and internet","Utilities","Expense",2400+month*75,"UPI");
  add(month,26,"Movie and outing","Entertainment","Expense",1100+month*120,"UPI");
  add(month,8,"Pharmacy and checkup","Healthcare","Expense",500+month*80,"Card");
  add(month,15,"Course materials","Education","Expense",1500+month*100,"UPI");
  add(month,21,"Household purchase","Shopping","Expense",2100+month*100,"Card");
  add(month,28,"Returned item refund","Shopping","Expense",-450,"UPI");
}
const budgetRows=[];
const monthlyBudget={Food:6000,Transport:3500,Housing:20000,Utilities:3800,Entertainment:1800,Healthcare:2000,Education:3000,Shopping:2500};
for(let month=1;month<=12;month++) for(const category of Object.keys(monthlyBudget)) {
  budgetRows.push({Month:"2025-"+String(month).padStart(2,"0"),Category:category,Budget_Amount:monthlyBudget[category].toFixed(2)});
}
const txColumns=["Transaction_ID","Date","Description","Category","Transaction_Type","Amount","Payment_Method"];
fs.writeFileSync(path.join(dir,"expenses.csv"),csv(transactions,txColumns),"utf8");
fs.writeFileSync(path.join(dir,"budgets.csv"),csv(budgetRows,["Month","Category","Budget_Amount"]),"utf8");
console.log("Generated "+transactions.length+" synthetic transactions across 12 months.");
console.log("Rows: income="+transactions.filter(x=>x.Transaction_Type==="Income").length+
  ", expense="+transactions.filter(x=>x.Transaction_Type==="Expense").length+
  ", refunds="+transactions.filter(x=>Number(x.Amount)<0).length+
  ", monthly budgets="+budgetRows.length+".");
console.log("No personal or banking records are used.");
