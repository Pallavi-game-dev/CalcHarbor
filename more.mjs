function date(s){
 if(!/^\d{4}-\d\d-\d\d$/.test(s)||s.startsWith('0000'))return null
 const d=new Date(s+'T00:00:00Z')
 return Number.isFinite(+d)&&d.toISOString().startsWith(s)?d:null
}
export function dates(t,v){
 const [a,b]=v.map(date)
 if(!a||!b||a>b)return NaN
 if(t.name==='Age')return b.getUTCFullYear()-a.getUTCFullYear()-Number(v[1].slice(5)<v[0].slice(5))
 const days=(b-a)/86400000
 if(t.name==='Date difference')return days
 let count=Math.floor(days/7)*5
 for(let i=0;i<days%7;i++)if((a.getUTCDay()+6+i)%7<5)count++
 return count
}
