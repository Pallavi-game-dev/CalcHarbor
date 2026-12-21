export const model = {
  "name": "Walking distance",
  "group": "Health",
  "desc": "Convert step count into kilometres.",
  "fields": [
    "Steps",
    "Step length (cm)"
  ],
  "values": [
    8000,
    75
  ],
  "label": "Kilometres",
  "guide": "Multiply whole steps by average step length in centimetres and divide by 100,000. Measure a single step, not a two-step stride.",
  "i": 25,
  "slug": "walking-distance-calculator.html",
  "path": "walking-distance-calculator",
  fn: (a,b)=>Number.isInteger(a)&&b?a*b/100000:NaN
}
