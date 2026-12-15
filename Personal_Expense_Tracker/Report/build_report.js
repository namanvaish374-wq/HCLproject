// Create a detailed report PDF in the reference practical-report layout.
// Uses only Node.js built-ins; every result is sourced from Project_Report.md.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(__dirname, "Project_Report.md"), "utf8");
const out = path.join(__dirname, "Final_Project_Report.pdf");
const monthlyJpeg = fs.readFileSync(path.join(root,"Outputs","charts","monthly_spending.jpg"));
const categoryJpeg = fs.readFileSync(path.join(root,"Outputs","charts","category_distribution.jpg"));
const budgetJpeg = fs.readFileSync(path.join(root,"Outputs","charts","budget_vs_actual.jpg"));
const terminalJpeg = fs.readFileSync(path.join(root,"Evidence","PowerShell","terminal_verification.jpg"));
const budgetCasesJpeg = fs.readFileSync(path.join(root,"Evidence","PowerShell","budget_cases.jpg"));
const validationJpeg = fs.readFileSync(path.join(root,"Evidence","PowerShell","validation_summary.jpg"));
const overviewPreviewJpeg = fs.readFileSync(path.join(root,"PowerBI","previews","overview_dashboard_preview.jpg"));
const budgetPreviewJpeg = fs.readFileSync(path.join(root,"PowerBI","previews","budget_dashboard_preview.jpg"));
const rawPages = source.split(/<!--\s*PAGEBREAK\s*-->/);
if (rawPages.length < 25 || rawPages.length > 42) throw new Error("Expected 25-42 report sections; found " + rawPages.length);

function ascii(s) {
  return s.normalize("NFKD").replace(/[₹]/g, "Rs ").replace(/[—–]/g, "-")
    .replace(/[“”]/g, '"').replace(/[’]/g, "'").replace(/[^\x20-\x7E]/g, "");
}
function esc(s) { return ascii(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"); }
function wrap(s, max) {
  const words=ascii(s).split(/\s+/).filter(Boolean), result=[];
  let line="";
  for(const word of words) {
    if(line && (line+" "+word).length>max) { result.push(line); line=word; }
    else line=line?line+" "+word:word;
  }
  if(line)result.push(line);
  return result;
}
function parsePage(md) {
  const blocks=[];
  for(const original of md.split(/\r?\n/)) {
    const line=original.trim();
    if(!line){blocks.push({kind:"gap",text:""});continue;}
    if(/^\|[-|:\s]+\|$/.test(line))continue;
    if(line.startsWith("|")) {
      blocks.push({kind:"table",text:line.split("|").map(x=>x.trim()).filter(Boolean).join(" | ")});
      continue;
    }
    const heading=line.match(/^(#{1,3})\s+(.*)$/);
    if(heading){blocks.push({kind:heading[1].length===1?"title":"heading",text:heading[2].replace(/\*\*/g,"")});continue;}
    if(line.startsWith("- ")){blocks.push({kind:"bullet",text:"- "+line.slice(2).replace(/\*\*/g,"")});continue;}
    if(original.startsWith("    ")){blocks.push({kind:"code",text:line});continue;}
    blocks.push({kind:"body",text:line.replace(/\*\*/g,"")});
  }
  return blocks.flatMap(b=>{
    if(b.kind==="gap")return [b];
    const max=b.kind==="table"?102:b.kind==="title"?54:b.kind==="heading"?76:b.kind==="code"?82:96;
    return wrap(b.text,max).map(text=>({kind:b.kind,text}));
  });
}
function op(text,font,size,x,y,color) {
  return "BT "+color+" rg /"+font+" "+size+" Tf 1 0 0 1 "+x+" "+y+" Tm ("+esc(text)+") Tj ET\n";
}
function box(x,y,w,h,title,lines) {
  let s="0.94 0.97 0.98 rg "+x+" "+y+" "+w+" "+h+" re f\n0.43 0.62 0.68 RG 1.2 w "+x+" "+y+" "+w+" "+h+" re S\n";
  s+=op(title,"F2",8.2,x+7,y+h-15,"0.10 0.30 0.40");
  lines.forEach((line,i)=>{s+=op(line,"F1",6.8,x+7,y+h-29-i*11,"0.16 0.22 0.28");});
  return s;
}
function arrow(x1,y1,x2,y2) {
  return "0.22 0.48 0.53 RG 1.5 w "+x1+" "+y1+" m "+x2+" "+y2+" l S\n"+
    "0.22 0.48 0.53 rg "+x2+" "+y2+" m "+(x2-5)+" "+(y2+3)+" l "+(x2-5)+" "+(y2-3)+" l h f\n";
}
const pages=rawPages.map(parsePage);
const tocEntries=rawPages.map((md,i)=>{
  const match=md.match(/^##\s+(.+)$/m);
  return match && i>=2 ? {title:match[1].replace(/\*\*/g,""),page:i+3} : null;
}).filter(Boolean);
const half=Math.ceil(tocEntries.length/2);
const contentsPages=[tocEntries.slice(0,half),tocEntries.slice(half)].map((entries,i)=>parsePage(
  "## Contents - Part "+(i+1)+" of 2\n\n"+entries.map((item,n)=>"- "+item.title+"  ................................  "+item.page).join("\n")
));
pages.splice(2,0,...contentsPages);
const streams=pages.map((items,index)=>{
  let c="";
  if(index===0) {
    c+="0.10 0.24 0.40 rg 0 0 595 842 re f\n";
    c+="0.23 0.70 0.65 rg 48 724 54 5 re f\n";
    c+=op("PERSONAL EXPENSE TRACKER | BANKING AND FINANCE","F2",10,48,755,"0.73 0.90 0.86");
    let y=680;
    for(const item of items) {
      if(item.kind==="gap"){y-=12;continue;}
      if(item.kind==="title"){
        if(item.text==="Personal Expense Tracker and Budget Dashboard"){
          c+=op("Personal Expense Tracker","F2",23,48,y,"1 1 1");y-=33;
          c+=op("and Budget Dashboard","F2",23,48,y,"1 1 1");y-=35;
        } else {c+=op(item.text,"F2",24,48,y,"1 1 1");y-=35;}
      }
      else if(item.kind==="heading"){c+=op(item.text,"F2",14,48,y,"0.73 0.90 0.86");y-=28;}
      else {c+=op(item.text,"F1",11,48,y,"1 1 1");y-=23;}
    }
    c+=op("Synthetic dataset | Personal details intentionally left blank","F1",8.5,48,54,"0.78 0.86 0.92");
  } else {
    c+="0.92 0.95 0.97 rg 0 810 595 32 re f\n";
    c+=op("PERSONAL EXPENSE TRACKER | BANKING AND FINANCE","F2",8.5,42,822,"0.17 0.30 0.40");
    c+=op("Page "+(index+1)+" / "+pages.length,"F1",8.5,510,822,"0.30 0.39 0.47");
    let y=784;
    for(const item of items) {
      if(item.kind==="gap"){y-=6;continue;}
      if(item.kind==="title"){c+=op(item.text,"F2",16,42,y,"0.10 0.24 0.40");y-=25;}
      else if(item.kind==="heading"){y-=3;c+=op(item.text,"F2",12,42,y,"0.08 0.43 0.49");y-=18;}
      else if(item.kind==="table"){c+=op(item.text,"F1",7.8,48,y,"0.16 0.20 0.25");y-=12;}
      else if(item.kind==="code"){c+=op(item.text,"F3",8.2,52,y,"0.12 0.18 0.22");y-=12;}
      else if(item.kind==="bullet"){c+=op(item.text,"F1",9,52,y,"0.16 0.20 0.25");y-=13;}
      else {c+=op(item.text,"F1",9.1,48,y,"0.16 0.20 0.25");y-=13;}
    }
    console.log("Page "+(index+1)+" remaining content y="+y);
    c+="0.78 0.83 0.87 RG 42 45 m 553 45 l S\n";
    c+=op("Project No. 9 | Synthetic data | "+(index+1)+" / "+pages.length,"F1",8,42,29,"0.38 0.43 0.48");
    if(y<85) console.log("Layout warning: page "+(index+1)+" content reaches y="+y);
    if(index===8) {
      c+=box(42,125,116,92,"Synthetic inputs",["expenses.csv","budgets.csv"]);
      c+=box(174,125,116,92,"Analysis",["Python + pandas","clean and aggregate"]);
      c+=box(306,125,116,92,"Output files",["monthly / KPI CSVs","budget comparison"]);
      c+=box(438,125,115,92,"Power BI",["Get Data: Text/CSV","dashboard model"]);
      c+=arrow(159,171,170,171)+arrow(291,171,302,171)+arrow(423,171,434,171);
      c+=op("Oracle SQL / PL-SQL is a separate prepared track; no live connection is claimed.","F1",7.2,48,105,"0.34 0.40 0.46");
    }
    if(index===9 || index===28) {
      c+=box(35,118,118,92,"Input CSVs",["Dataset/expenses.csv","Dataset/budgets.csv"]);
      c+=box(167,118,118,92,"Transform",["Python / pandas","clean, group, join"]);
      c+=box(299,118,140,92,"Power BI CSVs",["Outputs/cleaned_transactions.csv","Outputs/budget_vs_actual.csv"]);
      c+=box(453,118,100,92,"Load",["Home > Get Data","Text/CSV"]);
      c+=arrow(154,164,163,164)+arrow(286,164,295,164)+arrow(440,164,449,164);
      c+=op("Power BI imports the two output CSVs above; it does not query Oracle directly in this project.","F1",7.1,48,96,"0.34 0.40 0.46");
    }
    if(index===10) {
      const xs=[42,174,306,438], titles=["Generate","Validate","Analyze","Deliver"];
      const lines=[["180 rows + budgets","synthetic only"],["IDs, dates, types","refund rules"],["monthly, category","budget variance"],["CSVs, charts","Power BI handoff"]];
      for(let j=0;j<4;j++)c+=box(xs[j],125,j===3?115:116,92,titles[j],lines[j]);
      c+=arrow(159,171,170,171)+arrow(291,171,302,171)+arrow(423,171,434,171);
    }
    if(index===17) {
      c+=box(42,174,150,130,"CATEGORIES",["PK category_id","UQ category_name"]);
      c+=box(222,135,166,169,"EXPENSES",["PK transaction_id","FK category_id","transaction_date","type, amount, method"]);
      c+=box(418,174,135,130,"BUDGETS",["PK budget_id","FK category_id","month + amount","UQ month/category"]);
      c+=arrow(194,242,218,242)+arrow(392,242,414,242);
      c+=op("One category has many transactions and monthly budgets.","F1",7.4,48,112,"0.34 0.40 0.46");
    }
    if(index===26) {
      c+=op("Figure 1. Monthly income and net expense generated from verified CSV totals.","F2",8.5,48,y-18,"0.08 0.43 0.49");
      c+="q 500 0 0 271 48 80 cm /ImMonthly Do Q\n";
    }
    if(index===27) {
      c+=op("Figures 2-3. Category mix and annual plan compared with actual spend.","F2",8.5,48,y-18,"0.08 0.43 0.49");
      c+="q 242 0 0 157 48 105 cm /ImCategory Do Q\n";
      c+="q 242 0 0 131 310 105 cm /ImBudget Do Q\n";
    }
    if(index===29 || index===30) {
      const pageName=index===29?"Financial Overview preview | actual CSV values | not a Power BI capture":"Budget Analysis preview | actual CSV values | not a Power BI capture";
      const imageName=index===29?"/ImOverviewPreview":"/ImBudgetPreview";
      c+=op(pageName,"F2",8.3,48,355,"0.08 0.43 0.49");
      c+="q 500 0 0 281 48 65 cm "+imageName+" Do Q\n";
    }
    if(index===32 || index===33 || index===34) {
      c+=op(index===32?"Genuine PowerShell results screenshot":index===33?"Genuine budget comparison screenshot":"Genuine validation-summary screenshot","F2",8.5,48,y-18,"0.08 0.43 0.49");
      const name=index===32?"/ImTerminal":index===33?"/ImBudgetCases":"/ImValidation";
      c+="q 500 0 0 365 48 55 cm "+name+" Do Q\n";
    }
  }
  return c;
});

const objects=[];
const imageMonthlyId=6+streams.length*2;
const imageCategoryId=imageMonthlyId+1, imageBudgetId=imageCategoryId+1;
const imageTerminalId=imageBudgetId+1, imageBudgetCasesId=imageTerminalId+1, imageValidationId=imageBudgetCasesId+1;
const imageOverviewPreviewId=imageValidationId+1, imageBudgetPreviewId=imageOverviewPreviewId+1;
objects[1]="<< /Type /Catalog /Pages 2 0 R >>";
const pageRefs=streams.map((_,i)=>(7+i*2)+" 0 R").join(" ");
objects[2]="<< /Type /Pages /Kids ["+pageRefs+"] /Count "+streams.length+" >>";
objects[3]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
objects[4]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
objects[5]="<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>";
streams.forEach((stream,i)=>{
  const streamId=6+i*2, pageId=streamId+1;
  objects[streamId]="<< /Length "+Buffer.byteLength(stream,"ascii")+" >>\nstream\n"+stream+"endstream";
  let xobjects="";
  if(i===26)xobjects=" /XObject << /ImMonthly "+imageMonthlyId+" 0 R >>";
  if(i===27)xobjects=" /XObject << /ImCategory "+imageCategoryId+" 0 R /ImBudget "+imageBudgetId+" 0 R >>";
  if(i===29)xobjects=" /XObject << /ImOverviewPreview "+imageOverviewPreviewId+" 0 R >>";
  if(i===30)xobjects=" /XObject << /ImBudgetPreview "+imageBudgetPreviewId+" 0 R >>";
  if(i===32)xobjects=" /XObject << /ImTerminal "+imageTerminalId+" 0 R >>";
  if(i===33)xobjects=" /XObject << /ImBudgetCases "+imageBudgetCasesId+" 0 R >>";
  if(i===34)xobjects=" /XObject << /ImValidation "+imageValidationId+" 0 R >>";
  objects[pageId]="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >>"+xobjects+" >> /Contents "+streamId+" 0 R >>";
});
function imageObject(buffer,width,height){
  const header="<< /Type /XObject /Subtype /Image /Width "+width+" /Height "+height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+buffer.length+" >>\nstream\n";
  return Buffer.concat([Buffer.from(header,"ascii"),buffer,Buffer.from("\nendstream","ascii")]);
}
objects[imageMonthlyId]=imageObject(monthlyJpeg,1100,650);
objects[imageCategoryId]=imageObject(categoryJpeg,900,650);
objects[imageBudgetId]=imageObject(budgetJpeg,1100,650);
objects[imageTerminalId]=imageObject(terminalJpeg,1000,730);
objects[imageBudgetCasesId]=imageObject(budgetCasesJpeg,1000,730);
objects[imageValidationId]=imageObject(validationJpeg,1000,730);
objects[imageOverviewPreviewId]=imageObject(overviewPreviewJpeg,1600,900);
objects[imageBudgetPreviewId]=imageObject(budgetPreviewJpeg,1600,900);
let chunks=[Buffer.from("%PDF-1.4\n","ascii")];
let length=chunks[0].length;
const offsets=[0];
for(let i=1;i<objects.length;i++){
  offsets[i]=length;
  const start=Buffer.from(i+" 0 obj\n","ascii");
  const obj=Buffer.isBuffer(objects[i])?objects[i]:Buffer.from(objects[i],"ascii");
  const end=Buffer.from("\nendobj\n","ascii");
  chunks.push(start,obj,end);length+=start.length+obj.length+end.length;
}
const xref=length;
let tail="xref\n0 "+objects.length+"\n0000000000 65535 f \n";
for(let i=1;i<objects.length;i++)tail+=String(offsets[i]).padStart(10,"0")+" 00000 n \n";
tail+="trailer\n<< /Size "+objects.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";
chunks.push(Buffer.from(tail,"ascii"));
fs.writeFileSync(out,Buffer.concat(chunks));
console.log("Created "+pages.length+"-page detailed report: "+path.relative(root,out)+" ("+fs.statSync(out).size+" bytes)");
