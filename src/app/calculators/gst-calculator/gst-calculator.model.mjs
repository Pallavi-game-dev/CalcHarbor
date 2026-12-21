export const model = {
  "name": "GST",
  "group": "Business",
  "desc": "Add a chosen tax rate to a base price.",
  "fields": [
    "Base price",
    "Tax rate (%)"
  ],
  "values": [
    1000,
    18
  ],
  "label": "Total including tax",
  "guide": "Multiply the pre-tax price by one plus the rate divided by 100. Use the applicable rate for your item. The default is an example.",
  "i": 4,
  "slug": "gst-calculator.html",
  "path": "gst-calculator",
  fn: (a,b)=>a*(1+b/100)
}
