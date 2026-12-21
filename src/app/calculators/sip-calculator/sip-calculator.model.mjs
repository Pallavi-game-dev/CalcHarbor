export const model = {
  "name": "SIP",
  "group": "Finance",
  "desc": "Estimate the growth of monthly investments.",
  "fields": [
    "Monthly deposit",
    "Annual return (%)",
    "Years"
  ],
  "values": [
    5000,
    12,
    10
  ],
  "label": "Future value",
  "guide": "Each deposit earns monthly growth starting at the beginning of the month. The annual rate is divided by 12. Returns can vary and fees are excluded.",
  "i": 0,
  "slug": "sip-calculator.html",
  "path": "sip-calculator",
  fn: (a,r,y)=>r?a*Math.expm1(12*y*Math.log1p(r/1200))/(r/1200)*(1+r/1200):a*y*12
}
