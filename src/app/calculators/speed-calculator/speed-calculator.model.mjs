export const model = {
  "name": "Speed",
  "group": "Travel",
  "desc": "Calculate average kilometres per hour.",
  "fields": [
    "Distance (km)",
    "Time (minutes)"
  ],
  "values": [
    90,
    75
  ],
  "label": "km/h",
  "guide": "Divide distance by elapsed minutes and multiply by 60. Include stops to obtain the whole-trip average.",
  "i": 48,
  "slug": "speed-calculator.html",
  "path": "speed-calculator",
  fn: (a,b)=>60*a/b
}
