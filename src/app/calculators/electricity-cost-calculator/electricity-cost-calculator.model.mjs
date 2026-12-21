export const model = {
  "name": "Electricity cost",
  "group": "Home",
  "desc": "Estimate appliance energy costs.",
  "fields": [
    "Power (watts)",
    "Hours per day",
    "Days",
    "Price per kWh"
  ],
  "values": [
    1000,
    2,
    30,
    8
  ],
  "label": "Energy charge",
  "guide": "Convert watts to kilowatts and multiply by daily hours, whole days and unit price. Use up to 24 hours daily. Fixed charges are excluded.",
  "i": 43,
  "slug": "electricity-cost-calculator.html",
  "path": "electricity-cost-calculator",
  fn: (a,h,d,p)=>h<=24&&Number.isInteger(d)?a*h*d*p/1000:NaN
}
