export const model = {
  "name": "Break-even",
  "group": "Business",
  "desc": "Find the sales volume that covers costs.",
  "fields": [
    "Fixed cost",
    "Unit price",
    "Variable cost per unit"
  ],
  "values": [
    12000,
    150,
    90
  ],
  "label": "Units required",
  "guide": "Divide fixed costs by the difference between unit price and variable cost. Round up to whole units. Price must exceed variable cost.",
  "i": 10,
  "slug": "break-even-calculator.html",
  "path": "break-even-calculator",
  fn: (a,b,c)=>b>c?Math.ceil(a/(b-c)):NaN
}
