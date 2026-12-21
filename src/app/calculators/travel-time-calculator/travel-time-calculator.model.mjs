export const model = {
  "name": "Travel time",
  "group": "Travel",
  "desc": "Estimate hours on the road.",
  "fields": [
    "Distance (km)",
    "Average speed (km/h)"
  ],
  "values": [
    240,
    80
  ],
  "label": "Hours",
  "guide": "Divide distance by average speed. Multiply the fractional part of the answer by 60 for minutes. Add rest stops separately.",
  "i": 16,
  "slug": "travel-time-calculator.html",
  "path": "travel-time-calculator",
  fn: (a,b)=>a/b
}
