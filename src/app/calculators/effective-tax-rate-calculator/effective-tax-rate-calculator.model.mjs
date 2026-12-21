export const model = {
  "name": "Effective tax rate",
  "group": "Tax",
  "desc": "Measure tax as a share of income.",
  "fields": [
    "Tax paid",
    "Income before tax"
  ],
  "values": [
    7500,
    50000
  ],
  "label": "Effective rate (%)",
  "guide": "Divide total tax by positive gross income for the same period and multiply by 100. This average is different from a marginal rate.",
  "i": 30,
  "slug": "effective-tax-rate-calculator.html",
  "path": "effective-tax-rate-calculator",
  fn: (a,b)=>100*a/b
}
