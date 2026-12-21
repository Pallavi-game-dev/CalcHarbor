export const model = {
  "name": "Weighted grade",
  "group": "Education",
  "desc": "Combine coursework and final exam scores.",
  "fields": [
    "Coursework (%)",
    "Exam (%)",
    "Exam weight (%)"
  ],
  "values": [
    80,
    90,
    40
  ],
  "label": "Final score (%)",
  "guide": "Multiply each score by its share of the grade and add the two contributions. Coursework receives the remaining weight.",
  "i": 19,
  "slug": "weighted-grade-calculator.html",
  "path": "weighted-grade-calculator",
  fn: (a,b,c)=>a+(b-a)*c/100
}
