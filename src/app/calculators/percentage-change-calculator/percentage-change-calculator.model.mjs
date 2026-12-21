export const model = {
  "name": "Percentage change",
  "group": "Math",
  "desc": "Compare a new value with its starting point.",
  "fields": [
    "Original value",
    "New value"
  ],
  "values": [
    80,
    100
  ],
  "label": "Change (%)",
  "guide": "Divide the change by the original value and multiply by 100. A negative result is a decrease. Start with a positive value.",
  "i": 11,
  "slug": "percentage-change-calculator.html",
  "path": "percentage-change-calculator",
  fn: (a,b)=>(b-a)/a*100
}
