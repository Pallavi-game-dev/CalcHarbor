export const model = {
  "name": "Cylinder volume",
  "group": "Math",
  "desc": "Measure capacity from radius and height.",
  "fields": [
    "Radius (cm)",
    "Height (cm)"
  ],
  "values": [
    10,
    20
  ],
  "label": "Litres",
  "guide": "Multiply circular base area by height in centimetres. Divide cubic centimetres by 1,000 to get litres.",
  "i": 47,
  "slug": "cylinder-volume-calculator.html",
  "path": "cylinder-volume-calculator",
  fn: (a,b)=>Math.PI*a*a*b/1000
}
