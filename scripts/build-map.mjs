import fs from 'fs';
import { geoMercator, geoPath, geoCentroid } from 'd3-geo';
const g = JSON.parse(fs.readFileSync('s.json'));
const skip = ['Andaman & Nicobar','Lakshadweep'];
const feats = g.features.filter(f=>!skip.includes(f.properties.ST_NM));
const W=700,H=780;
const proj = geoMercator().fitExtent([[10,10],[W-10,H-10]],{type:'FeatureCollection',features:feats});
function rdp(pts,eps){
  if(pts.length<3) return pts;
  const sq=(a,b,c)=>{const dx=c[0]-b[0],dy=c[1]-b[1];const l=dx*dx+dy*dy;let t=l?((a[0]-b[0])*dx+(a[1]-b[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));const x=b[0]+t*dx-a[0],y=b[1]+t*dy-a[1];return x*x+y*y};
  let max=0,idx=0;
  for(let i=1;i<pts.length-1;i++){const d=sq(pts[i],pts[0],pts[pts.length-1]);if(d>max){max=d;idx=i}}
  if(max>eps*eps){const l=rdp(pts.slice(0,idx+1),eps),r=rdp(pts.slice(idx),eps);return l.slice(0,-1).concat(r)}
  return [pts[0],pts[pts.length-1]];
}
const slug=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
const out={};
for(const f of feats){
  const polys = f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
  let d='';
  let best=null,bestA=0;
  for(const poly of polys){
    for(const ring of poly){
      let p=ring.map(c=>proj(c));
      const s=rdp(p,0.9);
      if(s.length<4) continue;
      // area for centroid selection
      let a=0;for(let i=0;i<s.length;i++){const j=(i+1)%s.length;a+=s[i][0]*s[j][1]-s[j][0]*s[i][1]}
      d+='M'+s.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L')+'Z';
    }
  }
  const c=proj(geoCentroid(f));
  out[slug(f.properties.ST_NM)]={d,cx:+c[0].toFixed(1),cy:+c[1].toFixed(1)};
}
const ts=`// Auto-generated from public-domain state boundaries (simplified). Illustrative map – not for navigation or legal boundary use.\nexport const MAP_W=${W};\nexport const MAP_H=${H};\nexport const INDIA_PATHS: Record<string,{d:string;cx:number;cy:number}> = ${JSON.stringify(out)};\n`;
fs.writeFileSync('../src/data/indiaMap.ts',ts);
console.log(Object.keys(out).join(','),ts.length);
