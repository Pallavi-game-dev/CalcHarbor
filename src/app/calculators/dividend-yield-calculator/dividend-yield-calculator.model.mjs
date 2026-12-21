export const model = {
  "name": "Dividend yield",
  "group": "Finance",
  "desc": "Compare annual dividends with share price.",
  "fields": [
    "Dividend per share per year",
    "Share price"
  ],
  "values": [
    6,
    150
  ],
  "label": "Yield (%)",
  "guide": "Divide yearly dividends per share by the positive share price and multiply by 100. Use matching currencies and exclude price changes.",
  "i": 36,
  "slug": "dividend-yield-calculator.html",
  "path": "dividend-yield-calculator",
  fn: (a,b)=>100*a/b
}
