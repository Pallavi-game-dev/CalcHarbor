export const model = {
  "name": "Weight",
  "group": "Conversion",
  "desc": "Convert kilograms into pounds.",
  "fields": [
    "Kilograms"
  ],
  "values": [
    45.359237
  ],
  "label": "Pounds",
  "guide": "Divide kilograms by 0.45359237 to obtain pounds. For ounces, multiply the resulting pounds by 16.",
  "i": 39,
  "slug": "weight-calculator.html",
  "path": "weight-calculator",
  fn: a=>a/0.45359237
}
