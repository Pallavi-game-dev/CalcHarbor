export const model = {
  "name": "Inflation",
  "group": "Finance",
  "desc": "Project the future cost of a purchase.",
  "fields": [
    "Current price",
    "Annual inflation (%)",
    "Years"
  ],
  "values": [
    1000,
    5,
    2
  ],
  "label": "Future price",
  "guide": "Apply the same percentage increase to each previous year’s cost. This scenario assumes a constant rate.",
  "i": 35,
  "slug": "inflation-calculator.html",
  "path": "inflation-calculator",
  fn: (a,r,y)=>a*(1+r/100)**y
}
