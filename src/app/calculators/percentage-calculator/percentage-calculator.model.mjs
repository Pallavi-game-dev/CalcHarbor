export const model = {
  "name": "Percentage",
  "group": "Math",
  "desc": "Find a percentage of any number.",
  "fields": [
    "Number",
    "Percentage (%)"
  ],
  "values": [
    850,
    15
  ],
  "label": "Result",
  "guide": "Divide the percentage by 100 and multiply by the starting number. Swap the order of the two values to get the same answer.",
  "i": 2,
  "slug": "percentage-calculator.html",
  "path": "percentage-calculator",
  fn: (a,b)=>a*b/100
}
