export const model = {
  "name": "EMI",
  "group": "Finance",
  "desc": "Plan your monthly loan repayments.",
  "fields": [
    "Loan amount",
    "Annual interest (%)",
    "Months"
  ],
  "values": [
    500000,
    9,
    60
  ],
  "label": "Monthly payment",
  "guide": "For a fixed rate, multiply principal by monthly rate and divide by one minus the monthly growth factor raised to the negative number of payments. Fees are excluded.",
  "i": 1,
  "slug": "emi-calculator.html",
  "path": "emi-calculator",
  fn: (p,r,n)=>r?p*r/1200/-Math.expm1(-n*Math.log1p(r/1200)):p/n
}
