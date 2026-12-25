// The skyline's lit windows fly from one picture to the next as the page scrolls past. Plain canvas, no library.
// Each .art box on the page gets one picture and each screenshot gets a border; the canvas is drawn in page coordinates so it moves with the text.
{
const root=document.getElementById('flow'),cv=document.getElementById('lights'),cx=cv.getContext('2d');
const art=[...root.querySelectorAll('.art,picture')],N=1000,S=art.length,still=matchMedia('(prefers-reduced-motion:reduce)');
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const W=[22,41,92],G=[128,140,168],B=[29,63,168],A1=[229,72,77],LIT=[255,255,255];
const NAVY='#16295c',SIDE='#0f1d45',PALE='#e9edf5',ACC='#e5484d';
const pad=(a,f)=>{while(a.length<N)a.push(f(a.length));return a.length>N?a.filter((_,i)=>Math.floor(i*N/a.length)!==Math.floor((i-1)*N/a.length)):a};
// Every shape is drawn in a 400 x 400 box: [x, y, size, colour, brightness]
// The city: a round, a three-sided and a square tower, after the Azrieli towers in Tel Aviv, with lower blocks around them.
const H=[[4,40,96],[48,36,168],[88,58,352,'r'],[154,52,318,'t'],[214,54,288,'s'],[276,40,196],[320,32,128],[356,40,158]];
const dip=(k,u)=>k==='r'?9*Math.pow(2*u-1,2):k==='t'?Math.abs(u-.6)*20:0;
const far=[];for(let x=-1800;x<1800;){const b=Math.round(22+R()*30);far.push([x,b,30+R()*54]);x+=b}
const town=box=>{const k=box[2],L=-box[0]/k,E=(w-box[0])/k;cx.save();cx.translate(box[0],box[1]);cx.scale(k,k);
 cx.fillStyle=PALE;for(const[x,b,q]of far)if(x+b>L&&x<E)cx.fillRect(x,400-q,b+.5,q);
 for(const[x,b,q,s]of H){const T=400-q,e=s==='t'?.6:s==='s'?4/6:.8;cx.fillStyle=NAVY;cx.beginPath();cx.moveTo(x,400);for(let i=0;i<=20;i++)cx.lineTo(x+b*i/20,T+dip(s,i/20));cx.lineTo(x+b,400);cx.fill();
  if(s==='r'){cx.fillRect(x+b/2-9,T-6,18,8);cx.fillRect(x+b/2-.9,T-30,1.8,26)}else{cx.fillStyle=SIDE;cx.beginPath();cx.moveTo(x+b*e,400);cx.lineTo(x+b*e,T+dip(s,e));cx.lineTo(x+b,T+dip(s,1));cx.lineTo(x+b,400);cx.fill();if(!s){cx.fillStyle=NAVY;cx.fillRect(x+6,T-7,11,8)}}}
 // the windows with nobody home
 cx.fillStyle='rgba(255,255,255,.14)';for(const p of first)if(p[4])cx.fillRect(p[0]-2.5*p[5],p[1]-2.5,5*p[5],5);
 cx.fillStyle=ACC;cx.fillRect(114.2,11,5.6,5.6);cx.restore()};
const city=()=>{const a=[];
 for(const[x,w,h,k]of H){const n=Math.floor(w/9);for(let t=10;t<h-7;t+=10)for(let i=0;i<n;i++){const g=(i-(n-1)/2)*.46,u=k==='r'?.5+.48*Math.sin(g):(i+.5)/n;a.push([x+u*w,400-t+dip(k,u)*t/h,5,LIT,.7+R()*.3,k==='r'?.95*Math.cos(g):k==='s'?1.3:k==='t'?.8:.9,k==='r'?[i,Math.floor((h-8-t)/10)]:0])}}return a};
// Instrumenta: the set of documents that comes out of the form. Its answers are in blue.
const page=()=>{const a=[],L=(x,y,X,Y,s=3.4,c=W,o=.9,gap=5)=>{const n=Math.max(1,Math.round(Math.hypot(X-x,Y-y)/gap));for(let i=0;i<=n;i++)a.push([x+(X-x)*i/n,y+(Y-y)*i/n,s,c,o])};
 const rect=(x,y,w,h,o)=>{L(x,y,x+w,y,3.4,W,o);L(x+w,y+5,x+w,y+h,3.4,W,o);L(x+w-5,y+h,x,y+h,3.4,W,o);L(x,y+h-5,x,y+5,3.4,W,o)};
 rect(4,214,126,178,.9);[232,284,336].forEach((y,i)=>{L(20,y,56,y,3.4,W,.6);rect(20,y+11,94,24,.5);L(30,y+23,[82,66,98][i],y+23,7,B,1,8)});
 L(141,303,165,303,4.5,B,1,8);
 for(const[x,y,o]of[[228,58,.45],[202,94,.65]]){L(x,y,x+142,y,3.4,W,o);L(x+146,y+4,x+170,y+28,3.4,W,o);L(x+170,y+33,x+170,y+262,3.4,W,o);L(x,y+5,x,y+31,3.4,W,o);L(x+149,y+262,x+165,y+262,3.4,W,o);L(x+16,y+18,x+88,y+18,3.4,W,o)}
 L(176,130,318,130);L(322,134,346,158);L(346,163,346,392);L(341,392,176,392);L(176,387,176,135);L(318,135,318,158);L(323,158,341,158);
 L(194,154,262,154,5.4,W,1,7);
 [[326],[326,224,276],[290],[326],[326,194,230],[306],[326,254,326],[326],[250]].forEach(([end,p,q],i)=>{const y=184+i*22;if(!p)return L(194,y,end,y,3.4,W,.6);if(p>194)L(194,y,p-8,y,3.4,W,.6);L(p,y,q,y,7,B,1,8);if(q<end)L(q+9,y,end,y,3.4,W,.6)});
 return a};
const docs=()=>page().filter(p=>p[0]>170).map(p=>[(p[0]-272)*1.16+200,(p[1]-225)*1.16+200,p[2]*1.16,p[3],p[4]]);
// Football: 1,000 squares, one per match, stacked by how many fouls a player who averages 1.5 makes. Two or more in blue.
const poisson=()=>{const a=[],m=1.5;let left=1000,f=1;for(let k=0;k<7;k++){if(k)f*=k;const c=k===6?left:Math.round(1000*Math.pow(m,k)*Math.exp(-m)/f);left-=c;
  for(let i=0;i<c;i++)a.push([8+k*56.5+(i%7)*6.7,392-Math.floor(i/7)*7.9,5.4,k>1?B:G,k>1?1:.75])}return a};
// The blog: an open book.
const book=()=>{const a=[],L=(m,v,u0,u1,s,c,o,gap=6)=>{for(let x=u0;x<=u1;x+=gap){const u=x/176;a.push([200+m*x,v-34*Math.sin(u*Math.PI*.9)+u*16,s,c,o])}};
 for(const m of[-1,1]){L(m,112,0,176,4.4,W,1);L(m,306,0,176,4.4,W,1);L(m,318,0,176,3.6,W,.5);for(let y=118;y<318;y+=6)a.push([200+m*176,y+5,4.4,W,1]);
  for(let i=0;i<6;i++)L(m,142+i*25,24,i===5?96:152,i===1&&m>0?6.4:4,i===1&&m>0?B:W,i===1&&m>0?1:.6,i===1&&m>0?8:6)}
 for(let y=112;y<320;y+=6)a.push([200,y,4.4,W,1]);return a};
// Around a screenshot: a border of squares, three rows deep, that forms as you arrive and lifts off as you leave.
const frame=(w,h,n=N)=>{const e=Math.floor(n/3),each=[n-2*e,e,e],a=[];
 each.forEach((n,r)=>{const d=[9,14.5,19][r],W2=w+2*d,H2=h+2*d,p=2*(W2+H2),s=Math.min(5,p/n*.62)*[1,.8,.6][r];
  for(let i=0;i<n;i++){let t=(i+(r%2)*.5)/n*p,x,y;if(t<W2){x=t;y=0}else if((t-=W2)<H2){x=W2;y=t}else if((t-=H2)<W2){x=W2-t;y=H2}else{x=0;y=H2-(t-W2)}a.push([x-d,y-d,s,(i*7+r*3)%23<3?B:W,[1,.6,.32][r]])}});return a};
// The Hebrew app asks for the word "hat". The squares fill today's ring and spell the answer, כובע, on its screen; the rest form the border.
// Measured on the 390-wide screenshot: the ring is at 62,184 and the empty space at 195,328.
const WORD_HE=['.####....###..########.....###..#######....', '..###....###..#########....###..#########..', '..###....###.......####....####.....#####..', '..###....###........####...####.......####.', '..####...###........####...####........###.', '...###...###........####...####........###.', '...###...###........####...####........###.', '...###...###........####...####........###.', '...####.####........####...####........###.', '....###.###.........####...####.......####.', '....######..........####...####......####..', '#########.....###########..####.#########..', '#######.......###########..####.########...', '.##........................................'];
const answer=(w,h)=>{const u=w/390,a=[];for(let i=0;i<120;i++){const t=-Math.PI/2+i/120*Math.PI*2,q=23.6+(i%2?1.6:-1.6);a.push([(62+q*Math.cos(t))*u,(184+q*Math.sin(t))*u,3*u,B,1])}
 const p=2.65,c=WORD_HE[0].length;WORD_HE.forEach((l,y)=>[...l].forEach((v,x)=>v==='#'&&a.push([(195+(x-(c-1)/2)*p)*u,(328+(y-(WORD_HE.length-1)/2)*p)*u,2.25*u,B,1])));
 return a.concat(frame(w,h,N-a.length))};
const seats=()=>{const a=[];
 for(let y=0;y<7;y++)for(let x=0;x<19;x++){const u=(x-9)/9;if(y<6-3*u*u+.01)a.push([200+(x-9)*8,8+y*8,5.4,W,.95])}
 for(let r=0;r<12;r++){const q=128+r*21,n=Math.floor(q*1.8/14);for(let i=0;i<n;i++){const t=Math.PI/2+(i-(n-1)/2)*(1.8/n),x=200+q*Math.cos(t),y=q*Math.sin(t)+20;if(x>6&&x<394&&y<396){const m=Math.floor(n/2),hit=r===6&&(i===m+2||i===m+3),near=r>4&&r<8&&i>m-1&&i<m+6;a.push([x,y,hit?13:7,hit?A1:G,hit?1:near?.35:.8])}}}return a};
// Consulting: a tangle that comes out as one straight line.
const knot=()=>{const a=[];for(let i=0;i<430;i++){const t=i/430*Math.PI*2,g=Math.min(1,i/60,(429-i)/60);a.push([104+88*Math.sin(3*t+.6)*(.72+.28*Math.cos(5*t)),205+112*Math.sin(4*t)*(.7+.3*Math.sin(2*t+1)),3.6,W,.35+.5*g])}
 for(let x=196;x<382;x+=9)a.push([x,205,7,A1,1]);for(let i=1;i<5;i++)for(const m of[-1,1])a.push([379-i*8,205+m*i*8,7,A1,1]);return a};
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
const first=pad(city(),dust),drawn=[first,pad(knot(),dust),pad(docs(),dust),pad(scales(),dust),pad(poisson(),dust),pad(seats(),dust),pad(book(),dust),first.map(p=>{if(!p[4])return p;const c=p[6],on=c&&WORD[c[1]-2]?.[c[0]-1]==='#';return[p[0],p[1],on?6.4:5,on?A1:LIT,on?1:c?.02:.2+R()*.6,p[5]]})];
const framed=art.map(e=>e.tagName==='PICTURE');let d0=0;const shapes=framed.map(f=>f?null:drawn[d0++]);
const order=first.map(()=>R()),swing=first.map(()=>R()-.5),wake=first.map(()=>R()),fly=first.map(()=>[R()-.5,R(),R()*2-1]);
// 0 to 1: a calmer, brighter drift from one picture to the next, used by the button on the first screen
self.scatter=0;
let w=0,h=0,boxes=[],mid=[],off=0,cur=-1,raf=0;
// Where the page is: 0 = first picture, 1 = second, with the flight between them in the fraction.
const want=()=>{const vh=innerHeight,y=scrollY+vh/2;let c=0;for(let i=0;i<S-1;i++){let a=mid[i]+vh*.16,z=mid[i+1]-vh*.2;if(z-a<vh*.3){const m=(a+z)/2;a=m-vh*.15;z=m+vh*.15}if(y>=z)c=i+1;else{if(y>a)c=i+(y-a)/(z-a);break}}return c};
const size=()=>{if(!cv.clientWidth)return w=0;const d=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,Y=cv.clientHeight,top=root.getBoundingClientRect().top;
 if(W!==w||Y!==h){w=W;h=Y;cv.width=w*d;cv.height=h*d}
 boxes=art.map((e,i)=>{const r=e.getBoundingClientRect(),y=r.top-top;if(!i||i===S-1){const k=Math.min(r.height/404,(w>760?w*.42:w-40)/400);return[w>760?w-400*k-Math.max(24,(w-1200)/2+24):(w-400*k)/2,y+r.height-400*k,k]}if(framed[i]){shapes[i]=(e.closest('.onapp')?answer:frame)(r.width,r.height);return[r.left,y,1,r.height]}const k=Math.min(r.width,r.height)/400;return[r.left+(r.width-400*k)/2,y+(r.height-400*k)/2,k]});
 mid=boxes.map(b=>b[1]+(b[3]?b[3]/2:200*b[2]));const vh=innerHeight;mid[0]=Math.min(mid[0],vh/2+vh*.05);mid[S-1]=Math.min(mid[S-1],root.scrollHeight-vh*.45);cur=want();paint()};
const mix=(a,b,t)=>a===b?a:[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*t));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const paint=()=>{if(!w)return;const d=cv.width/w;off=Math.round(Math.max(0,Math.min(root.offsetHeight-h,scrollY-(h-innerHeight)/2)));cv.style.transform=`translateY(${off}px)`;
 cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);cx.setTransform(d,0,0,d,0,-off*d);
 for(const b of[boxes[0],boxes[S-1]])if(b[1]<off+h&&b[1]+400*b[2]>off)town(b);
 // Every picture stays faintly drawn, like windows with the lights off, until the lit ones arrive.
 for(let j=1;j<S-1;j++){if(framed[j])continue;const q=boxes[j],k=q[2];if(q[1]>off+h||q[1]+400*k<off)continue;for(const p of shapes[j])if(p[4]>.02){cx.fillStyle=`rgba(${p[3][0]},${p[3][1]},${p[3][2]},${p[4]*.3})`;cx.fillRect(q[0]+(p[0]-p[2]/2)*k,q[1]+(p[1]-p[2]/2)*k,p[2]*k,p[2]*k)}}
 const i=Math.min(S-2,Math.floor(cur)),f=cur-i,A=shapes[i],Z=shapes[i+1],P=boxes[i],Q=boxes[i+1];
 for(let n=0;n<N;n++){let t=Math.max(0,Math.min(1,(f-order[n]*.4)/.6));t=still.matches?+(f>.5):ease(t);const a=A[n],z=Z[n],m=Math.sin(t*Math.PI),k=P[2]+(Q[2]-P[2])*t,b=m*swing[n]*150*(1-self.scatter*.65),e=self.scatter*m,F=fly[n];
  let o=a[4]+(z[4]-a[4])*t;if(i===0&&t<1){const on=Math.max(.13,Math.min(1,(.44+f*5-wake[n])*4));o*=on+(1-on)*t}o*=1-(w>760?.72:.88)*m;if(e&&o>.02)o+=(1-o)*e*.4;
  if(o<.02)continue;const x0=P[0]+a[0]*P[2],y0=P[1]+a[1]*P[2],X=x0+(Q[0]+z[0]*Q[2]-x0)*t+b*k+e*F[0]*k*70,Y=y0+(Q[1]+z[1]*Q[2]-y0)*t-Math.abs(b)*.5*k-e*(.3+F[1])*k*55;if(Y<off-9||Y>off+h+9)continue;
  const ca=a[3]===LIT&&t>0?W:a[3],cz=z[3]===LIT&&t<1?W:z[3],g=a[3]===LIT&&t<.12?mix(LIT,W,t/.12):z[3]===LIT&&t>.9?mix(W,LIT,(t-.9)/.1):mix(ca,cz,t),c=g,s=(a[2]+(z[2]-a[2])*t)*k*(1+e*.15),sw=s*((a[5]||1)+((z[5]||1)-(a[5]||1))*t);cx.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${o})`;cx.fillRect(X-sw/2,Y-s/2,sw,s)}};
const tick=()=>{raf=0;const t=want();cur=still.matches||cur<0||Math.abs(t-cur)<.002?t:cur+(t-cur)*.25;paint();if(cur!==t)raf=requestAnimationFrame(tick)};
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
root.classList.add('on');
// Now and then somebody switches a light on or off.
setInterval(()=>{if(still.matches||document.hidden||!cv.clientWidth||cur>.2)return;for(let i=0;i<4;i++)wake[Math.floor(R()*N)]=R();go()},900);
const ro=new ResizeObserver(size);ro.observe(cv);ro.observe(root);addEventListener('scroll',go,{passive:true});still.addEventListener?.('change',go);
}
