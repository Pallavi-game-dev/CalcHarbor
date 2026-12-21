export const model = {
  "name": "Sales tax",
  "group": "Tax",
  "desc": "Calculate tax on a pre-tax purchase.",
  "fields": [
    "Taxable subtotal",
    "Sales tax (%)"
  ],
  "values": [
    250,
    8
  ],
  "label": "Tax due",
  "guide": "Multiply the taxable subtotal by the rate divided by 100. Exclude exempt items first. The result is tax alone.",
  "i": 29,
  "slug": "sales-tax-calculator.html",
  "path": "sales-tax-calculator",
  fn: (a,r)=>a*r/100
}
