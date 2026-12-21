export const model = {
  "name": "Exam score",
  "group": "Education",
  "desc": "Convert marks to a percentage.",
  "fields": [
    "Marks earned",
    "Maximum marks"
  ],
  "values": [
    425,
    500
  ],
  "label": "Score (%)",
  "guide": "Divide earned marks by the maximum possible marks and multiply by 100. This assumes no extra credit.",
  "i": 18,
  "slug": "exam-score-calculator.html",
  "path": "exam-score-calculator",
  fn: (a,b)=>a<=b?a/b*100:NaN
}
