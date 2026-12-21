export const model = {
  "name": "Right triangle",
  "group": "Math",
  "desc": "Calculate the longest side.",
  "fields": [
    "First leg",
    "Second leg"
  ],
  "values": [
    3,
    4
  ],
  "label": "Hypotenuse",
  "guide": "Square each perpendicular side, add the squares and take the square root. Both measurements must use the same unit.",
  "i": 13,
  "slug": "right-triangle-calculator.html",
  "path": "right-triangle-calculator",
  fn: Math.hypot
}
