export const model = {
  "name": "Hourly pay",
  "group": "Business",
  "desc": "Convert weekly earnings to an hourly rate.",
  "fields": [
    "Weekly pay",
    "Hours worked"
  ],
  "values": [
    20000,
    40
  ],
  "label": "Pay per hour",
  "guide": "Divide gross weekly earnings by actual hours that week. This gives an average including any bonuses in pay.",
  "i": 49,
  "slug": "hourly-pay-calculator.html",
  "path": "hourly-pay-calculator",
  fn: (a,b)=>a/b
}
