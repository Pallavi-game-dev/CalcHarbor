export const model = {
  "name": "Profit margin",
  "group": "Business",
  "desc": "Measure profit as a share of sales.",
  "fields": [
    "Sales",
    "Total cost"
  ],
  "values": [
    8000,
    6000
  ],
  "label": "Margin (%)",
  "guide": "Subtract cost from sales and divide by sales, then multiply by 100. A negative margin indicates a loss.",
  "i": 8,
  "slug": "profit-margin-calculator.html",
  "path": "profit-margin-calculator",
  fn: (a,b)=>(a-b)/a*100
}
