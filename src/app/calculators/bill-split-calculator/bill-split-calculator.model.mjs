export const model = {
  "name": "Bill split",
  "group": "Shopping",
  "desc": "Divide a meal and tip equally.",
  "fields": [
    "Bill",
    "Tip (%)",
    "People"
  ],
  "values": [
    1800,
    10,
    3
  ],
  "label": "Each person pays",
  "guide": "Add the percentage tip before dividing by the group size. Rounding may leave a small amount to settle.",
  "i": 14,
  "slug": "bill-split-calculator.html",
  "path": "bill-split-calculator",
  fn: (a,b,c)=>a*(1+b/100)/c
}
