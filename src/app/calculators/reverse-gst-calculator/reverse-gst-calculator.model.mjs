export const model = {
  "name": "Reverse GST",
  "group": "Tax",
  "desc": "Remove included GST from a price.",
  "fields": [
    "GST-inclusive price",
    "GST rate (%)"
  ],
  "values": [
    1180,
    18
  ],
  "label": "Price before GST",
  "guide": "Divide the gross amount by one plus the GST rate as a decimal. Subtract this result from gross to isolate the tax.",
  "i": 27,
  "slug": "reverse-gst-calculator.html",
  "path": "reverse-gst-calculator",
  fn: (a,r)=>a/(1+r/100)
}
