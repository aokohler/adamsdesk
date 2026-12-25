// The skyline, after the Azrieli towers in Tel Aviv. On the contact section the round tower's windows spell HELLO.
{
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const NAVY='#16295c',SIDE='#0f1d45',PALE='#e9edf5',ACC='#e5484d';
// Drawn in a 400 x 400 box: [left, width, height, kind of tower]
const H=[[4,40,96],[48,36,168],[88,58,352,'r'],[154,52,318,'t'],[214,54,288,'s'],[276,40,196],[320,32,128],[356,40,158]];
const dip=(k,u)=>k==='r'?9*Math.pow(2*u-1,2):k==='t'?Math.abs(u-.6)*20:0;
const WORD=['#..#','#..#','####','#..#','#..#','','####','#...','###.','#...','####','','#...','#...','#...','#...','####','','#...','#...','#...','#...','####','','####','#..#','#..#','#..#','####'];
const far=[];for(let x=-1800;x<1800;){const b=Math.round(22+R()*30);far.push([x,b,30+R()*54]);x+=b}
const win=[];for(const[x,w,h,k]of H){const n=Math.floor(w/9);for(let t=10;t<h-7;t+=10)for(let i=0;i<n;i++){const g=(i-(n-1)/2)*.46,u=k==='r'?.5+.48*Math.sin(g):(i+.5)/n;win.push({x:x+u*w,y:400-t+dip(k,u)*t/h,w:5*(k==='r'?.95*Math.cos(g):k==='s'?1.3:.85),on:R()<.45,o:.75+R()*.25,c:k==='r'?[i,Math.floor((h-8-t)/10)]:0})}}
const all=[...document.querySelectorAll('.city')].map(cv=>{const cx=cv.getContext('2d'),hello='hello'in cv.dataset;
 const draw=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const d=Math.min(devicePixelRatio||1,3),big=innerWidth>760;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  const k=Math.min(h/404,(big?w*.42:w-40)/400),X=big?w-400*k-Math.max(24,(w-1200)/2+24):(w-400*k)/2;
  cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);cx.translate(X,h-400*k);cx.scale(k,k);
  cx.fillStyle=PALE;for(const[x,b,q]of far)if((x+b)*k+X>0&&x*k+X<w)cx.fillRect(x,400-q,b+.5,q);
  for(const[x,b,q,s]of H){const T=400-q,e=s==='t'?.6:s==='s'?4/6:.8;cx.fillStyle=NAVY;cx.beginPath();cx.moveTo(x,400);for(let i=0;i<=20;i++)cx.lineTo(x+b*i/20,T+dip(s,i/20));cx.lineTo(x+b,400);cx.fill();
   if(s==='r'){cx.fillRect(x+b/2-9,T-6,18,8);cx.fillRect(x+b/2-.9,T-30,1.8,26)}else{cx.fillStyle=SIDE;cx.beginPath();cx.moveTo(x+b*e,400);cx.lineTo(x+b*e,T+dip(s,e));cx.lineTo(x+b,T+dip(s,1));cx.lineTo(x+b,400);cx.fill();if(!s){cx.fillStyle=NAVY;cx.fillRect(x+6,T-7,11,8)}}}
  for(const v of win){const L=hello&&v.c&&WORD[v.c[1]-2]?.[v.c[0]-1]==='#';cx.fillStyle=L?ACC:`rgba(255,255,255,${hello&&v.c?.1:v.on?v.o:.16})`;const s=L?6.4:v.w;cx.fillRect(v.x-s/2,v.y-(L?3.2:2.5),s,L?6.4:5)}
  cx.fillStyle=ACC;cx.fillRect(114.2,11,5.6,5.6)};
 new ResizeObserver(draw).observe(cv);return{cv,draw}});
// Now and then somebody switches a light on or off.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(document.hidden||scrollY>innerHeight||!all[0].cv.clientWidth)return;for(let i=0;i<3;i++){const v=win[Math.floor(R()*win.length)];v.on=!v.on}all[0].draw()},900);
}
