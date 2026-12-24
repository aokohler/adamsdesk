// The city's lit windows rearrange as you scroll. Plain canvas, no library.
{
const root=document.getElementById('scrolly'),cv=document.getElementById('lights'),cx=cv.getContext('2d');
const txt=[...root.querySelectorAll('.step')],N=1000,S=txt.length,still=matchMedia('(prefers-reduced-motion:reduce)');
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const W=[246,244,240],G=[120,120,120],B=[143,176,255];
const pad=(a,f)=>{while(a.length<N)a.push(f(a.length));return a.length>N?a.filter((_,i)=>Math.floor(i*N/a.length)!==Math.floor((i-1)*N/a.length)):a};
// Every shape is drawn in a 400 x 400 box: [x, y, size, colour, brightness]
const city=()=>{const a=[],H=[[2,34,120],[42,40,190],[88,56,372,'r'],[152,54,322,'t'],[214,52,282,'s'],[274,46,170],[326,30,104],[360,38,140]];
 for(const[x,w,h,k]of H){const n=Math.floor(w/8);for(let y=396;y>400-h;y-=9)for(let i=0;i<n;i++){const u=(i+.5)/n,t=400-y,cut=k==='r'?h-26*Math.pow(2*u-1,2):k==='t'?h-Math.abs(u-.6)*46:h;if(t<cut&&R()<.76)a.push([x+i*8+4,y,4.4,W,.25+R()*.75])}}return a};
const glyph=()=>{const c=document.createElement('canvas');c.width=c.height=400;const g=c.getContext('2d',{willReadFrequently:true});g.font='700 430px Arial,sans-serif';g.textAlign='center';const m=g.measureText('א'),h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;g.fillText('א',200,200-h/2+m.actualBoundingBoxAscent);
 const d=g.getImageData(0,0,400,400).data,a=[];for(let y=4;y<400;y+=8)for(let x=4;x<400;x+=8)if(d[(y*400+x)*4+3]>128)a.push([x,y,5.4,R()<.08?B:W,.75+R()*.25]);return a};
const page=()=>{const a=[];for(let y=0;y<44;y++)for(let x=0;x<33;x++){const X=70+x*8,Y=26+y*8,fold=x+(-y)>25;if(fold)continue;const edge=x===0||y===0||x===32||y===43||x-y===25||(x>25&&y===7)||(x===25&&y<8);
 const line=x>4&&x<28&&((y===12&&x<20)||(y>15&&y<33&&y%4===0&&x<(y===32?17:28)));const seal=Math.hypot(x-24,y-37)<3.2,sign=y===38&&x>4&&x<16;if(edge||line||seal||sign)a.push([X,Y,seal?6.4:5.2,seal?B:W,edge?.6:.95])}return a};
const chart=()=>{const a=[];for(let c=0;c<15;c++){const h=Math.round(3+33*Math.exp(-Math.pow((c-7)/3.6,2))),odd=c===10,top=odd?h+9:h;for(let y=0;y<top;y++)for(let x=0;x<2;x++)a.push([17+c*26+x*9-4,386-y*9,odd?6.6:5.6,odd?B:W,odd?1:.35+.5*y/h])}return a};
const seats=()=>{const a=[];
 for(let y=0;y<7;y++)for(let x=0;x<19;x++){const u=(x-9)/9;if(y<6-3*u*u+.01)a.push([200+(x-9)*8,8+y*8,5.4,W,.95])}
 for(let r=0;r<12;r++){const q=128+r*21,n=Math.floor(q*1.8/14);for(let i=0;i<n;i++){const t=Math.PI/2+(i-(n-1)/2)*(1.8/n),x=200+q*Math.cos(t),y=q*Math.sin(t)+20;if(x>6&&x<394&&y<396){const m=Math.floor(n/2),hit=r===6&&(i===m+2||i===m+3),near=r>4&&r<8&&i>m-1&&i<m+6;a.push([x,y,hit?13:7,hit?B:G,hit?1:near?.32:.62])}}}return a};
const dust=()=>[R()*400,R()*400,1.6,G,.0];
const first=pad(city(),dust),shapes=[first,pad(page(),dust),pad(chart(),dust),pad(glyph(),dust),pad(seats(),dust),first.map(p=>p[4]?[p[0],p[1],5,R()<.1?B:W,.8+R()*.2]:p)];
const order=first.map(()=>R()),swing=first.map(()=>R()-.5),wake=first.map(()=>R());
let w=0,h=0,box,cur=-1,raf=0,man=null,mraf=0;
const want=()=>{const r=root.getBoundingClientRect();return Math.max(0,Math.min(S-1,-r.top/((r.height-innerHeight)/(S-1))||0))};
const size=()=>{const d=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;if(!w)return;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0);
 const wide=w>760,s=wide?Math.min(w*.44,h*.74,560):Math.min(w-32,h*.44);box=wide?[w*.94-s-Math.max(0,(w-1240)/2),h*.92-s,s/400]:[(w-s)/2,h-s-14,s/400];paint()};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const paint=()=>{if(!w)return;cx.clearRect(0,0,w,h);const i=man?-1:Math.min(S-2,Math.floor(cur)),f=man?man.t:cur-i,A=shapes[man?man.a:i],Z=shapes[man?man.b:i+1],k=box[2];
 for(let n=0;n<N;n++){let t=Math.max(0,Math.min(1,(f-.2-order[n]*.22)/.42));t=still.matches?+(f>.5):ease(t);const a=A[n],z=Z[n],b=Math.sin(t*Math.PI)*swing[n]*150;
  let o=a[4]+(z[4]-a[4])*t;if(i===0&&t<1){const on=Math.max(.36,Math.min(1,(.44+f*5-wake[n])*4));o*=on+(1-on)*t}
  if(o<.02)continue;const c=t<.5?a[3]:z[3],s=(a[2]+(z[2]-a[2])*t)*k;cx.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${o})`;cx.fillRect(box[0]+(a[0]+(z[0]-a[0])*t+b)*k-s/2,box[1]+(a[1]+(z[1]-a[1])*t-Math.abs(b)*.5)*k-s/2,s,s)}
 txt.forEach((e,n)=>{const o=man?0:still.matches?+(Math.round(cur)===n):Math.max(0,Math.min(1,1.9-Math.abs(cur-n)*4.6));e.style.opacity=o;e.style.visibility=o?'visible':'hidden';e.style.transform=still.matches?'':n?`translateY(${(n-cur)*90}px) scale(${1-Math.min(.12,Math.abs(n-cur)*.3)})`:`translateY(${-cur*70}px)`})};
const tick=()=>{raf=0;const t=want();if(man)return;cur=still.matches||cur<0||Math.abs(t-cur)<.002?t:cur+(t-cur)*.22;paint();if(cur!==t)raf=requestAnimationFrame(tick)};
// Used by the desk: turn the lights into shape n, or null to hand back to the scroll position
self.lightShape=n=>{const from=man?man.b:Math.round(cur),to=n===null?Math.round(cur):n;cancelAnimationFrame(mraf);const t0=performance.now(),d=still.matches?1:900;
 const run=now=>{const p=Math.max(0,Math.min(1,(now-t0)/d));man={a:from,b:to,t:p};if(p===1&&n===null)man=null;paint();if(p<1)mraf=requestAnimationFrame(run);else if(!man)go()};run(t0)};
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
root.classList.add('on');cur=want();
const ro=new ResizeObserver(size);ro.observe(cv);addEventListener('scroll',go,{passive:true});still.addEventListener?.('change',go);
}
