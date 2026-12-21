export const model = {
  "name": "Area",
  "group": "Conversion",
  "desc": "Convert square metres into square feet.",
  "fields": [
    "Square metres"
  ],
  "values": [
    100
  ],
  "label": "Square feet",
  "guide": "Divide by the square of 0.3048 because both dimensions change units.",
  "i": 42,
  "slug": "area-calculator.html",
  "path": "area-calculator",
  fn: a=>a/0.3048**2
}
