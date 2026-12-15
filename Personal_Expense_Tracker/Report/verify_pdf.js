const fs = require("fs");
const data = fs.readFileSync("Report/Final_Project_Report.pdf", "latin1");
const match = data.match(/startxref\n(\d+)/);
if (!data.startsWith("%PDF-1.4") || !match) throw new Error("PDF header or xref not found");
const xrefAt = Number(match[1]);
if (data.slice(xrefAt, xrefAt + 5) !== "xref\n") throw new Error("Invalid xref offset");
const xref = data.slice(xrefAt).split("\n");
const objectCount = Number(xref[1].split(" ")[1]);
for (let id = 1; id < objectCount; id++) {
  const offset = Number(xref[id + 2].slice(0, 10));
  if (!data.slice(offset).startsWith(id + " 0 obj")) throw new Error("Invalid xref for object " + id);
}
const pages = (data.match(/\/Type \/Page \/Parent/g) || []).length;
if (pages < 2) throw new Error("Expected report pages were not found");
if (!["/ImTerminal Do", "/ImMonthly Do", "/ImCategory Do", "/ImBudget Do", "/ImBudgetCases Do", "/ImValidation Do", "/ImOverviewPreview Do", "/ImBudgetPreview Do"].every(x => data.includes(x))) {
  throw new Error("Expected embedded terminal and chart images were not found");
}
if ((data.match(/\/Subtype \/Image \/Width/g) || []).length !== 8) throw new Error("Expected eight embedded images");
const pageTree = data.match(/\/Kids \[([^\]]+)\]/);
if (!pageTree) throw new Error("Page tree has no page references");
for (const ref of pageTree[1].match(/\d+ 0 R/g) || []) {
  const id = Number(ref.split(" ")[0]);
  const objectStart = Number(xref[id + 2].slice(0, 10));
  if (!data.slice(objectStart).startsWith(id + " 0 obj\n<< /Type /Page /Parent")) {
    throw new Error("Page tree points to a non-page object: " + id);
  }
}
console.log("PDF structure valid; pages=" + pages + "; images=8; objects=" + objectCount);
