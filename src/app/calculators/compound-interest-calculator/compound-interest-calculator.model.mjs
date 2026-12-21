export const model = {
  "name": "Compound interest",
  "group": "Finance",
  "desc": "Project a lump sum with annual growth.",
  "fields": [
    "Principal",
    "Annual rate (%)",
    "Years"
  ],
  "values": [
    10000,
    8,
    5
  ],
  "label": "Final balance",
  "guide": "Multiply principal by one plus the annual rate as a decimal, raised to the number of years. This assumes annual compounding without withdrawals.",
  "i": 6,
  "slug": "compound-interest-calculator.html",
  "path": "compound-interest-calculator",
  fn: (a,r,y)=>a*(1+r/100)**y
}
