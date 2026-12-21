export const model = {
  "name": "Rental yield",
  "group": "Finance",
  "desc": "Estimate gross yearly rent relative to price.",
  "fields": [
    "Monthly rent",
    "Property price"
  ],
  "values": [
    15000,
    3000000
  ],
  "label": "Gross yield (%)",
  "guide": "Annualise monthly rent and divide by positive purchase price, then convert to a percentage. Expenses and vacant months are excluded.",
  "i": 37,
  "slug": "rental-yield-calculator.html",
  "path": "rental-yield-calculator",
  fn: (a,b)=>1200*a/b
}
