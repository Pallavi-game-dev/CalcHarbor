export const model = {
  "name": "Simple interest",
  "group": "Finance",
  "desc": "Calculate interest on the original amount.",
  "fields": [
    "Principal",
    "Annual rate (%)",
    "Years"
  ],
  "values": [
    15000,
    6,
    3
  ],
  "label": "Interest earned",
  "guide": "Multiply principal by annual percentage and years, then divide by 100. This result excludes the original deposit.",
  "i": 7,
  "slug": "simple-interest-calculator.html",
  "path": "simple-interest-calculator",
  fn: (a,r,y)=>a*r*y/100
}
