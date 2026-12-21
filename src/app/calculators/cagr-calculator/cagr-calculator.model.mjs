export const model = {
  "name": "CAGR",
  "group": "Finance",
  "desc": "Annualise investment growth over time.",
  "fields": [
    "Starting value",
    "Ending value",
    "Years"
  ],
  "values": [
    10000,
    12100,
    2
  ],
  "label": "Annual growth (%)",
  "guide": "Take the nth root of ending value divided by positive starting value, where n is years. Subtract one and convert to percent. Assumes no cash flows.",
  "i": 32,
  "slug": "cagr-calculator.html",
  "path": "cagr-calculator",
  fn: (a,b,y)=>100*((b/a)**(1/y)-1)
}
