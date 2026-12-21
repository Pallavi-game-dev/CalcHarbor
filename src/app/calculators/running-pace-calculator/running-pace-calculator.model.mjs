export const model = {
  "name": "Running pace",
  "group": "Health",
  "desc": "Find your average minutes per kilometre.",
  "fields": [
    "Duration (minutes)",
    "Distance (km)"
  ],
  "values": [
    33,
    6
  ],
  "label": "Minutes per km",
  "guide": "Divide elapsed minutes by kilometres. Multiply the decimal fraction by 60 for seconds. For example, 5.5 means 5 minutes 30 seconds.",
  "i": 24,
  "slug": "running-pace-calculator.html",
  "path": "running-pace-calculator",
  fn: (a,b)=>a/b
}
