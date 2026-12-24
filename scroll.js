// The city's lit windows rearrange as you scroll. Plain canvas, no library.
{
const root=document.getElementById('scrolly'),cv=document.getElementById('lights'),cx=cv.getContext('2d');
const txt=[...root.querySelectorAll('.step')],N=1000,S=txt.length,still=matchMedia('(prefers-reduced-motion:reduce)');
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const W=[246,244,240],G=[120,120,120],B=[143,176,255];
const pad=(a,f)=>{while(a.length<N)a.push(f(a.length));return a.length>N?a.filter((_,i)=>Math.floor(i*N/a.length)!==Math.floor((i-1)*N/a.length)):a};
// Every shape is drawn in a 400 x 400 box: [x, y, size, colour, brightness]
// The city: a round, a three-sided and a square tower, after the Azrieli towers in Tel Aviv, with lower blocks around them.
const H=[[4,40,96],[48,36,168],[88,58,352,'r'],[154,52,318,'t'],[214,54,288,'s'],[276,40,196],[320,32,128],[356,40,158]];
const dip=(k,u)=>k==='r'?9*Math.pow(2*u-1,2):k==='t'?Math.abs(u-.6)*20:0;
const far=[];for(let x=-1400;x<1800;){const b=Math.round(20+R()*26),t=R(),l=[];for(let y=10;y<100;y+=9)for(let i=5;i<b-4;i+=8)if(R()<.2)l.push([x+i,y]);far.push([x,b,t,l]);x+=b}
const town=v=>{const k=box[2],tall=w>760?22:64,L=-box[0]/k,E=(w-box[0])/k;cx.save();cx.globalAlpha=v;cx.translate(box[0],box[1]);cx.scale(k,k);cx.lineWidth=1/k;cx.lineJoin='round';
 for(const[x,b,t,l]of far){if(x+b<L||x>E)continue;const q=26+t*tall;cx.fillStyle='#050505';cx.strokeStyle='#2b2a27';cx.fillRect(x,400-q,b,q);cx.strokeRect(x,400-q,b,q);cx.fillStyle='#5c5a55';for(const[X,y]of l)if(y<q-6)cx.fillRect(X-1.3,400-y-1.3,2.6,2.6)}
 cx.strokeStyle='#66645f';
 for(const[x,b,q,s]of H){const T=400-q,n=Math.floor(b/9),e=s==='t'?.6:s==='s'?4/6:(n-1)/n;
  cx.beginPath();cx.moveTo(x,400);for(let i=0;i<=20;i++)cx.lineTo(x+b*i/20,T+dip(s,i/20));cx.lineTo(x+b,400);cx.closePath();cx.fillStyle='#121211';cx.fill();
  if(s!=='r'){cx.fillStyle='#080808';cx.beginPath();cx.moveTo(x+b*e,400);cx.lineTo(x+b*e,T+dip(s,e));cx.lineTo(x+b,T+dip(s,1));cx.lineTo(x+b,400);cx.fill()}
  cx.beginPath();cx.moveTo(x,400);for(let i=0;i<=20;i++)cx.lineTo(x+b*i/20,T+dip(s,i/20));cx.lineTo(x+b,400);if(s!=='r'){cx.moveTo(x+b*e,400);cx.lineTo(x+b*e,T+dip(s,e))}
  if(s==='r'){cx.moveTo(x+b/2-9,T);cx.lineTo(x+b/2-9,T-6);cx.lineTo(x+b/2+9,T-6);cx.lineTo(x+b/2+9,T);cx.moveTo(x+b/2,T-6);cx.lineTo(x+b/2,T-30)}
  else if(!s){cx.rect(x+6,T-7,11,7)}cx.stroke()}
 cx.beginPath();cx.moveTo(L,400);cx.lineTo(E,400);cx.stroke();cx.fillStyle='#8fb0ff';cx.fillRect(114.5,15.5,5,5);cx.restore()};
const city=()=>{const a=[];
 for(const[x,w,h,k]of H){const n=Math.floor(w/9);for(let t=10;t<h-7;t+=10)for(let i=0;i<n;i++){const g=(i-(n-1)/2)*.46,u=k==='r'?.5+.48*Math.sin(g):(i+.5)/n;a.push([x+u*w,400-t+dip(k,u)*t/h,5,W,.7+R()*.3,k==='r'?.95*Math.cos(g):k==='s'?1.3:k==='t'?.8:.9,k==='r'?[i,Math.floor((h-8-t)/10)]:0])}}return a};
const glyph=()=>{const c=document.createElement('canvas');c.width=c.height=400;const g=c.getContext('2d',{willReadFrequently:true});g.font='700 430px Arial,sans-serif';g.textAlign='center';const m=g.measureText('א'),h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;g.fillText('א',200,200-h/2+m.actualBoundingBoxAscent);
 const d=g.getImageData(0,0,400,400).data,a=[];for(let y=4;y<400;y+=8)for(let x=4;x<400;x+=8)if(d[(y*400+x)*4+3]>128)a.push([x,y,5.4,R()<.08?B:W,.75+R()*.25]);return a};
// One form on the left; its three blue answers turn up in the set of documents on the right.
const page=()=>{const a=[],L=(x,y,X,Y,s=3.4,c=W,o=.9,gap=5)=>{const n=Math.max(1,Math.round(Math.hypot(X-x,Y-y)/gap));for(let i=0;i<=n;i++)a.push([x+(X-x)*i/n,y+(Y-y)*i/n,s,c,o])};
 const rect=(x,y,w,h,o)=>{L(x,y,x+w,y,3.4,W,o);L(x+w,y+5,x+w,y+h,3.4,W,o);L(x+w-5,y+h,x,y+h,3.4,W,o);L(x,y+h-5,x,y+5,3.4,W,o)};
 rect(4,214,126,178,.9);[232,284,336].forEach((y,i)=>{L(20,y,56,y,3.4,W,.6);rect(20,y+11,94,24,.5);L(30,y+23,[82,66,98][i],y+23,7,B,1,8)});
 L(141,303,165,303,4.5,B,1,8);
 for(const[x,y,o]of[[228,58,.45],[202,94,.65]]){L(x,y,x+142,y,3.4,W,o);L(x+146,y+4,x+170,y+28,3.4,W,o);L(x+170,y+33,x+170,y+262,3.4,W,o);L(x,y+5,x,y+31,3.4,W,o);L(x+149,y+262,x+165,y+262,3.4,W,o);L(x+16,y+18,x+88,y+18,3.4,W,o)}
 L(176,130,318,130);L(322,134,346,158);L(346,163,346,392);L(341,392,176,392);L(176,387,176,135);L(318,135,318,158);L(323,158,341,158);
 L(194,154,262,154,5.4,W,1,7);
 [[326],[326,224,276],[290],[326],[326,194,230],[306],[326,254,326],[326],[250]].forEach(([end,p,q],i)=>{const y=184+i*22;if(!p)return L(194,y,end,y,3.4,W,.6);if(p>194)L(194,y,p-8,y,3.4,W,.6);L(p,y,q,y,7,B,1,8);if(q<end)L(q+9,y,end,y,3.4,W,.6)});
 return a};
// A football pitch seen from the stand, with a column of light for each area. One runs past what was expected, in blue.
const chart=()=>{let a=[];const at=(u,v)=>{const s=1/(1+.55*v);return[200+(u-.5)*388*s,-64+456*s,s]};
 const L=(u,v,U,V)=>{const p=at(u,v),q=at(U,V),n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/5.5));for(let i=0;i<n;i++)a.push([p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n,3.2,W,.6])};
 L(0,0,1,0);L(1,0,1,1);L(1,1,0,1);L(0,1,0,0);L(.5,0,.5,1);
 for(const[d,e]of[[.157,.204],[.052,.365]])for(const m of[0,1]){const u=m?1-d:d;L(m,e,u,e);L(u,e,u,1-e);L(u,1-e,m,1-e)}
 for(let i=0;i<38;i++){const t=i/19*Math.PI,p=at(.5+.087*Math.cos(t),.5+.135*Math.sin(t));a.push([p[0],p[1],3.2,W,.6])}
 [[.88,20],[.62,18],[.36,10],[.1,5]].forEach(([v,most],r)=>{for(let i=0;i<7;i++){
  const u=.08+i*.13+(r%2)*.06,[x,y,s]=at(u,v),h=Math.max(2,Math.round(most*Math.exp(-Math.pow((u-.5)/.34,2))*(.84+.16*Math.sin(i*2.7+r*1.9)))),odd=r===1&&i===4,top=odd?h+10:h;
  a=a.filter(p=>Math.abs(p[0]-x)>11*s||p[1]>y+4||p[1]<y-top*10*s-2);
  for(let j=0;j<top;j++)for(const m of[-1,1]){const b=j>=h;a.push([x+m*4.5*s,y-j*10*s,(b?7.8:6.6)*s,b?B:W,b?1:.35+.55*j/h])}}});
 return a};
const seats=()=>{const a=[];
 for(let y=0;y<7;y++)for(let x=0;x<19;x++){const u=(x-9)/9;if(y<6-3*u*u+.01)a.push([200+(x-9)*8,8+y*8,5.4,W,.95])}
 for(let r=0;r<12;r++){const q=128+r*21,n=Math.floor(q*1.8/14);for(let i=0;i<n;i++){const t=Math.PI/2+(i-(n-1)/2)*(1.8/n),x=200+q*Math.cos(t),y=q*Math.sin(t)+20;if(x>6&&x<394&&y<396){const m=Math.floor(n/2),hit=r===6&&(i===m+2||i===m+3),near=r>4&&r<8&&i>m-1&&i<m+6;a.push([x,y,hit?13:7,hit?B:G,hit?1:near?.32:.62])}}}return a};
// Consulting: a tangle that comes out as one straight line.
const knot=()=>{const a=[];for(let i=0;i<430;i++){const t=i/430*Math.PI*2,g=Math.min(1,i/60,(429-i)/60);a.push([104+88*Math.sin(3*t+.6)*(.72+.28*Math.cos(5*t)),205+112*Math.sin(4*t)*(.7+.3*Math.sin(2*t+1)),3.6,W,.35+.5*g])}
 for(let x=196;x<382;x+=9)a.push([x,205,7,B,1]);for(let i=1;i<5;i++)for(const m of[-1,1])a.push([379-i*8,205+m*i*8,7,B,1]);return a};
// About: a law book on one side of the scales, code on the other.
const scales=()=>{const a=[],L=(x,y,X,Y,s=3.8,c=W,o=.9,gap=5.5)=>{const n=Math.max(1,Math.round(Math.hypot(X-x,Y-y)/gap));for(let i=0;i<=n;i++)a.push([x+(X-x)*i/n,y+(Y-y)*i/n,s,c,o])};
 L(200,70,200,372,5);L(136,378,264,378,5);L(152,370,248,370,4);L(74,96,326,96,5);for(let i=0;i<10;i++){const t=i/10*Math.PI*2;a.push([200+9*Math.cos(t),62+9*Math.sin(t),4.5,W,1])}
 for(const x of[74,326]){L(x,102,x-52,270,3,W,.5,7);L(x,102,x+52,270,3,W,.5,7);for(let i=0;i<=22;i++){const u=i/11-1;a.push([x+u*62,274+20*(1-u*u),4.6,W,1])}L(x-62,272,x+62,272,4,W,.9)}
 for(const[y,w,o]of[[262,43,.95],[248,37,.7],[234,41,.95]]){L(74-w,y,74+w,y,6,W,o,8);a.push([74-w+9,y,6,B,1])}
 const D=(x,y,p)=>p.forEach((r,j)=>[...r].forEach((v,i)=>v==='#'&&a.push([x+i*6.4,y+j*6.4,5.6,B,1])));
 D(283,224,['..#.....#..#..','.#.....#....#.','#......#.....#','.#....#.....#.','..#...#....#..']);return a};
// The city again, with the round tower's windows spelling HELLO.
const WORD=['#..#','#..#','####','#..#','#..#','','####','#...','###.','#...','####','','#...','#...','#...','#...','####','','#...','#...','#...','#...','####','','####','#..#','#..#','#..#','####'];
const dust=()=>[R()*400,R()*400,1.6,G,.0];
const first=pad(city(),dust),shapes=[first,pad(page(),dust),pad(chart(),dust),pad(glyph(),dust),pad(seats(),dust),pad(knot(),dust),pad(scales(),dust),first.map(p=>{if(!p[4])return p;const c=p[6],on=c&&WORD[c[1]-2]?.[c[0]-1]==='#';return[p[0],p[1],on?6.4:5,on?B:W,on?1:c?.1:.16+R()*.45,p[5]]})];
const order=first.map(()=>R()),swing=first.map(()=>R()-.5),wake=first.map(()=>R());
let w=0,h=0,box,cur=-1,raf=0,man=null,mraf=0;
const want=()=>{const r=root.getBoundingClientRect();return Math.max(0,Math.min(S-1,-r.top/((r.height-innerHeight)/(S-1))||0))};
const size=()=>{const d=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;if(!w)return;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0);
 const wide=w>760,s=wide?Math.min(w*.44,h*.74,560):Math.min(w-32,h*.44);box=wide?[w*.94-s-Math.max(0,(w-1240)/2),h*.92-s,s/400]:[(w-s)/2,h-s-14,s/400];paint()};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const paint=()=>{if(!w)return;cx.clearRect(0,0,w,h);const i=man?-1:Math.min(S-2,Math.floor(cur)),f=man?man.t:cur-i,A=shapes[man?man.a:i],Z=shapes[man?man.b:i+1],k=box[2],isCity=n=>n===0||n===S-1?1:0,v=man?isCity(man.a)*(1-Math.min(1,man.t*1.8))+isCity(man.b)*Math.max(0,man.t*1.8-.8):Math.max(0,Math.min(1,Math.max(1.3-cur*2.6,(cur-S+1.5)*2.6)));if(v>0)town(Math.min(1,v));
 for(let n=0;n<N;n++){let t=Math.max(0,Math.min(1,(f-.2-order[n]*.22)/.42));t=still.matches?+(f>.5):ease(t);const a=A[n],z=Z[n],b=Math.sin(t*Math.PI)*swing[n]*150;
  let o=a[4]+(z[4]-a[4])*t;if(i===0&&t<1){const on=Math.max(.13,Math.min(1,(.44+f*5-wake[n])*4));o*=on+(1-on)*t}
  if(o<.02)continue;const c=t<.5?a[3]:z[3],s=(a[2]+(z[2]-a[2])*t)*k,sw=s*((a[5]||1)+((z[5]||1)-(a[5]||1))*t);cx.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${o})`;cx.fillRect(box[0]+(a[0]+(z[0]-a[0])*t+b)*k-sw/2,box[1]+(a[1]+(z[1]-a[1])*t-Math.abs(b)*.5)*k-s/2,sw,s)}
 txt.forEach((e,n)=>{const o=man?0:still.matches?+(Math.round(cur)===n):Math.max(0,Math.min(1,1.9-Math.abs(cur-n)*4.6));e.style.opacity=o;e.style.visibility=o?'visible':'hidden';e.style.transform=still.matches?'':n?`translateY(${(n-cur)*90}px) scale(${1-Math.min(.12,Math.abs(n-cur)*.3)})`:`translateY(${-cur*70}px)`})};
const tick=()=>{raf=0;const t=want();if(man)return;cur=still.matches||cur<0||Math.abs(t-cur)<.002?t:cur+(t-cur)*.22;paint();if(cur!==t)raf=requestAnimationFrame(tick)};
// Used by the desk: turn the lights into shape n, or null to hand back to the scroll position
self.lightShape=n=>{const from=man?man.b:Math.round(cur),to=n===null?Math.round(cur):n;cancelAnimationFrame(mraf);const t0=performance.now(),d=still.matches?1:900;
 const run=now=>{const p=Math.max(0,Math.min(1,(now-t0)/d));man={a:from,b:to,t:p};if(p===1&&n===null)man=null;paint();if(p<1)mraf=requestAnimationFrame(run);else if(!man)go()};run(t0)};
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
root.classList.add('on');cur=want();
// Now and then somebody switches a light on or off.
setInterval(()=>{if(man||still.matches||document.hidden||!cv.clientWidth||cur>.2)return;for(let i=0;i<4;i++)wake[Math.floor(R()*N)]=R();go()},900);
const ro=new ResizeObserver(size);ro.observe(cv);addEventListener('scroll',go,{passive:true});still.addEventListener?.('change',go);
}
