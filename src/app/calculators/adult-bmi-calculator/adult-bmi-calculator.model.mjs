export const model = {
  "name": "Adult BMI",
  "group": "Health",
  "desc": "Estimate body mass index for ages 20 and up.",
  "fields": [
    "Weight (kg)",
    "Height (cm)"
  ],
  "values": [
    70,
    175
  ],
  "label": "BMI (kg/m²)",
  "guide": "Divide weight in kilograms by squared height in metres. BMI is a screening measure only. It cannot distinguish muscle from fat.",
  "i": 23,
  "slug": "adult-bmi-calculator.html",
  "path": "adult-bmi-calculator",
  fn: (w,h)=>w/(h/100)**2
}
