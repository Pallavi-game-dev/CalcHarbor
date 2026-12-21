export const model = {
  "name": "Feet to metres",
  "group": "Conversion",
  "desc": "Convert decimal feet to metric length.",
  "fields": [
    "Feet"
  ],
  "values": [
    10
  ],
  "label": "Metres",
  "guide": "Multiply decimal feet by 0.3048. Divide extra inches by 12 before adding them to whole feet.",
  "i": 40,
  "slug": "feet-to-metres-calculator.html",
  "path": "feet-to-metres-calculator",
  fn: a=>a*0.3048
}
