export const model = {
  "name": "Paint",
  "group": "Home",
  "desc": "Estimate litres for multiple coats.",
  "fields": [
    "Wall area (m²)",
    "Coats",
    "Coverage (m² per litre)"
  ],
  "values": [
    60,
    2,
    10
  ],
  "label": "Litres",
  "guide": "Multiply net wall area by a positive whole coat count and divide by coverage per litre. Subtract windows before entering area.",
  "i": 44,
  "slug": "paint-calculator.html",
  "path": "paint-calculator",
  fn: (a,b,c)=>Number.isInteger(b)&&b?a*b/c:NaN
}
