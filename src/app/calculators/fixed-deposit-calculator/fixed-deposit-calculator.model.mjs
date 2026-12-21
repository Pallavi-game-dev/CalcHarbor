export const model = {
  "name": "Fixed deposit",
  "group": "Finance",
  "desc": "Estimate FD maturity with quarterly compounding.",
  "fields": [
    "Deposit",
    "Annual interest (%)",
    "Years"
  ],
  "values": [
    10000,
    8,
    1
  ],
  "label": "Maturity value",
  "guide": "Apply a quarter of the nominal annual rate each quarter. The estimate assumes reinvestment with no early withdrawal or taxes.",
  "i": 31,
  "slug": "fixed-deposit-calculator.html",
  "path": "fixed-deposit-calculator",
  fn: (a,r,y)=>a*(1+r/400)**(4*y)
}
