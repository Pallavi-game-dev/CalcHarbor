export const model = {
  "name": "Floor tiles",
  "group": "Home",
  "desc": "Estimate tile count with extra material.",
  "fields": [
    "Floor area (m²)",
    "Tile width (cm)",
    "Tile length (cm)",
    "Extra (%)"
  ],
  "values": [
    20,
    50,
    50,
    10
  ],
  "label": "Tiles",
  "guide": "Convert floor area to square centimetres, include the extra percentage and divide by one tile’s area. Round up to full tiles.",
  "i": 45,
  "slug": "floor-tiles-calculator.html",
  "path": "floor-tiles-calculator",
  fn: (a,w,l,e)=>Math.ceil(a*100*(100+e)/(w*l))
}
