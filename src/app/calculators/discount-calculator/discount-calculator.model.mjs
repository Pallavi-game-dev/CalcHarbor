export const model = {
  "name": "Discount",
  "group": "Shopping",
  "desc": "See the price after a markdown.",
  "fields": [
    "List price",
    "Discount (%)"
  ],
  "values": [
    2500,
    20
  ],
  "label": "Sale price",
  "guide": "Subtract the discount from 100%, then multiply the list price by the remaining fraction. Taxes and shipping are separate.",
  "i": 3,
  "slug": "discount-calculator.html",
  "path": "discount-calculator",
  fn: (a,b)=>a*(1-b/100)
}
