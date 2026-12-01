// Progress scoring for the Journey dashboard
function score(k){const a=mine(k),n=a.length;
 if(k==="spiritual"||k==="career")return n?a.filter(x=>x.status==="Completed").length/n:0;
 if(k==="selfreliance"||k==="calling")return n?a.reduce((s,x)=>s+(+x.progress||0),0)/n/100:0;
 return Math.min(n/({bishop:4,dating:3,workout:10}[k]),1)}
const trackPct=t=>Math.round(t.areas.reduce((s,k)=>s+score(k),0)/t.areas.length*100);

