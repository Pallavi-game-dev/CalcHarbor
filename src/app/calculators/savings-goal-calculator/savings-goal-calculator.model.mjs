export const model = {
  "name": "Savings goal",
  "group": "Finance",
  "desc": "Plan monthly savings without interest.",
  "fields": [
    "Target amount",
    "Current savings",
    "Months"
  ],
  "values": [
    50000,
    14000,
    12
  ],
  "label": "Monthly savings",
  "guide": "Spread the remaining gap evenly across whole months. A funded goal needs zero further contributions under this assumption.",
  "i": 34,
  "slug": "savings-goal-calculator.html",
  "path": "savings-goal-calculator",
  fn: (a,b,n)=>Math.max(0,a-b)/n
}
