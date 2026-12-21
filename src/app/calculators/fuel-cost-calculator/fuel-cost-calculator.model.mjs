export const model = {
  "name": "Fuel cost",
  "group": "Travel",
  "desc": "Budget for your next road trip.",
  "fields": [
    "Distance (km)",
    "Efficiency (km/L)",
    "Price per litre"
  ],
  "values": [
    450,
    15,
    100
  ],
  "label": "Trip cost",
  "guide": "Divide distance by kilometres per litre to find litres required. Multiply by the pump price. Double the distance for a return trip.",
  "i": 5,
  "slug": "fuel-cost-calculator.html",
  "path": "fuel-cost-calculator",
  fn: (d,e,p)=>d/e*p
}
