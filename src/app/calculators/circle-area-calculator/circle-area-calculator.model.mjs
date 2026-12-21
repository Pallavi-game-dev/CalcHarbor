export const model = {
  "name": "Circle area",
  "group": "Math",
  "desc": "Measure the space inside a circle.",
  "fields": [
    "Radius"
  ],
  "values": [
    7
  ],
  "label": "Square units",
  "guide": "Multiply the radius by itself and then by pi. A radius in metres gives an area in square metres.",
  "i": 12,
  "slug": "circle-area-calculator.html",
  "path": "circle-area-calculator",
  fn: a=>Math.PI*a*a
}
