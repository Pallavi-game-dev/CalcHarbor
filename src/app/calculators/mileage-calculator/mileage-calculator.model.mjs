export const model = {
  "name": "Mileage",
  "group": "Travel",
  "desc": "Check how far a litre takes you.",
  "fields": [
    "Distance (km)",
    "Fuel used (L)"
  ],
  "values": [
    360,
    24
  ],
  "label": "Kilometres per litre",
  "guide": "Divide distance travelled by litres consumed over the same interval. For consistency, measure between two full tanks.",
  "i": 17,
  "slug": "mileage-calculator.html",
  "path": "mileage-calculator",
  fn: (a,b)=>a/b
}
