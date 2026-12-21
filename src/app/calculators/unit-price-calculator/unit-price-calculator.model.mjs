export const model = {
  "name": "Unit price",
  "group": "Shopping",
  "desc": "Compare different package sizes.",
  "fields": [
    "Pack price",
    "Quantity"
  ],
  "values": [
    120,
    8
  ],
  "label": "Price per unit",
  "guide": "Divide the pack price by its quantity. For different weights, convert both packages to the same unit first.",
  "i": 15,
  "slug": "unit-price-calculator.html",
  "path": "unit-price-calculator",
  fn: (a,b)=>a/b
}
