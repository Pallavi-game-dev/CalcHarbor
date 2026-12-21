export const model = {
  "name": "VAT amount",
  "group": "Tax",
  "desc": "Find VAT included in a gross price.",
  "fields": [
    "Gross price",
    "VAT rate (%)"
  ],
  "values": [
    120,
    20
  ],
  "label": "Included VAT",
  "guide": "Divide gross by 100 plus the VAT percentage, then multiply by that percentage. This extracts the included tax.",
  "i": 28,
  "slug": "vat-amount-calculator.html",
  "path": "vat-amount-calculator",
  fn: (a,r)=>a*r/(100+r)
}
