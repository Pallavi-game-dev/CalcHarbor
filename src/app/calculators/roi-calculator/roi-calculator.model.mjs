export const model = {
  "name": "ROI",
  "group": "Finance",
  "desc": "Measure your net investment return.",
  "fields": [
    "Initial cost",
    "Final proceeds"
  ],
  "values": [
    5000,
    6000
  ],
  "label": "Return (%)",
  "guide": "Subtract initial cost from net proceeds, then divide by positive initial cost and convert to percent. Include distributions in proceeds.",
  "i": 33,
  "slug": "roi-calculator.html",
  "path": "roi-calculator",
  fn: (a,b)=>100*(b-a)/a
}
