export const model = {
  "name": "Time",
  "group": "Conversion",
  "desc": "Convert hours into minutes.",
  "fields": [
    "Hours"
  ],
  "values": [
    1.75
  ],
  "label": "Minutes",
  "guide": "Multiply decimal hours by 60. Enter one hour and 45 minutes as 1.75 hours.",
  "i": 41,
  "slug": "time-calculator.html",
  "path": "time-calculator",
  fn: a=>a*60
}
