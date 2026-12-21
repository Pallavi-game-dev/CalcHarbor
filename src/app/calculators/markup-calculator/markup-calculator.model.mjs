export const model = {
  "name": "Markup",
  "group": "Business",
  "desc": "Set prices from cost and markup.",
  "fields": [
    "Unit cost",
    "Markup (%)"
  ],
  "values": [
    400,
    30
  ],
  "label": "Selling price",
  "guide": "Add the chosen percentage of unit cost to that cost. Markup uses cost as its base while margin uses selling price.",
  "i": 9,
  "slug": "markup-calculator.html",
  "path": "markup-calculator",
  fn: (a,b)=>a*(1+b/100)
}
