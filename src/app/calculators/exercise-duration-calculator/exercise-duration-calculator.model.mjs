export const model = {
  "name": "Exercise duration",
  "group": "Health",
  "desc": "Total your weekly exercise time.",
  "fields": [
    "Minutes per session",
    "Sessions per week"
  ],
  "values": [
    45,
    4
  ],
  "label": "Minutes per week",
  "guide": "Multiply typical duration by the whole number of sessions. For sessions of different lengths, use their average duration.",
  "i": 26,
  "slug": "exercise-duration-calculator.html",
  "path": "exercise-duration-calculator",
  fn: (a,b)=>Number.isInteger(b)?a*b:NaN
}
