// node src/build.mjs  ->  the site in the main folder, and src/preview/index.html (one-file preview)
import fs from 'node:fs';
process.chdir(import.meta.dirname);
const C=JSON.parse(fs.readFileSync('site.config.json')),css=fs.readFileSync('style.css','utf8'),scrollJs=fs.readFileSync('scroll.js','utf8'),deskJs=fs.readFileSync('desk.js','utf8');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const posts=fs.readdirSync('posts').filter(f=>f.endsWith('.html')).map(f=>{const t=fs.readFileSync('posts/'+f,'utf8'),m=t.match(/^<!--(\{.*?\})-->\n/s);
 let n=0;const body=t.slice(m[0].length).replace(/<h2>/g,()=>`<hr><h2><span class="num">${++n}.</span>`);return{slug:f.slice(0,-5),...JSON.parse(m[1]),body}}).sort((a,b)=>b.date.localeCompare(a.date));
const day=d=>new Date(d+'T12:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const SECTIONS=[['work','Work'],['about','About'],['stack','Stack'],['contact','Contact']];
// L = link builder: real pages for the site, #names for the preview
const nav=L=>`<header><nav aria-label="Main"><a class="me" href="${L.home()}">${C.name}</a>${SECTIONS.map(([i,t])=>`<a href="${L.home(i)}">${t}</a>`).join('')}<a href="${L.blog()}">Blog</a><time aria-hidden="true"></time></nav></header>`;
const foot=()=>`<footer><span>© ${posts[0].date.slice(0,4)} Adam</span>${C.umami.publicStatsUrl?`<a href="${C.umami.publicStatsUrl}">Traffic</a>`:''}</footer>`;
const win=(t,h,id='',st='')=>`<section class="win"${id?` id="${id}"`:''}><div class="tb"><span>${t}</span></div><div class="in">${h}</div>${st?`<div class="st">${st}</div>`:''}</section>`;
const STACK=[['Claude','Writes most of the code. I describe, test and decide.'],['Supabase','Stores data and sends reminders.'],['Python','Runs scripts that check things for me.']];
const ABOUT='<h2>I trained as a lawyer and now build software.</h2><p>I studied philosophy and qualified as a solicitor in England and Wales. In September 2026 I left my job to build software.</p><p>AI lets one person build useful things quickly. I write about the ones I make: what worked, what didn’t and what you could copy.</p>';
const HEB=L=>`<h2>Learning Hebrew</h2><p>A practice app with flashcards, verb drills and daily reminders, a few minutes at a time.</p><p><a href="${L.post('hebrew-app')}" data-umami-event="work-hebrew">Read about the app</a></p>`;
const SEATS='<h2>Two opera tickets, side by side</h2><p>I wanted two seats together at La Scala in Milan. This script checked the resale page every five minutes and could message my phone when a pair came up.</p>';
const INST='<h2>One form, a full set of loan documents</h2><p>Instrumenta is my company. A law firm fills in one form, and the software prepares the documents from its own templates, ready to check.</p><p><a href="https://instrumenta.co.uk/" data-umami-event="visit-instrumenta">Visit Instrumenta ↗</a></p>';
const AGENT='<h2>An agent that reads the numbers</h2><p>It studies sports statistics, mostly fouls and tackles in football, and works out how likely something is. When the published odds look out of line, it tells me why. I make the decisions.</p>';
const IC={agent:'<path d="M5 34h30"/><path d="M8 34v-6h4v6M14 34V22h4v12M26 34V20h4v14"/><rect x="20" y="12" width="4" height="22" class="a"/><path d="M22 3v5M19.500 5.500h5"/>',instrumenta:'<path d="M13 9V4h15l6 6v21h-5M28 4v6h6"/><path d="M6 9h17l6 6v21H6ZM23 9v6h6M11 20h13M11 25h13"/><rect x="11" y="29" width="4" height="4" class="a"/>',hebrew:'<rect x="6" y="5" width="28" height="30" rx="2"/><text x="20" y="27" text-anchor="middle" font-size="19" font-family="Arial" class="f">א</text>',seats:'<path d="M4 12h32v5a3 3 0 0 0 0 6v5H4v-5a3 3 0 0 0 0-6Z"/><path d="M26 12v16" stroke-dasharray="2 2"/><path d="M9 17h11M9 20h11"/><rect x="9" y="23" width="4" height="3" class="a"/><rect x="14.500" y="23" width="4" height="3" class="a"/>',blog:'<path d="M8 4h17l7 7v25H8ZM25 4v7h7M13 18h14M13 23h14M13 28h9"/>'};
const ic=i=>`<svg viewBox="0 0 40 40" aria-hidden="true">${IC[i]}</svg>`;
const DESK=[['instrumenta','Instrumenta','Loan documents for law firms',1],['agent','Agent','Reads sports statistics',2],['hebrew','Hebrew','A few minutes of practice a day',3],['seats','Tickets','Two opera seats, side by side',4]];
const tpl=(i,t,h,n)=>`<template id="t-${i}" data-title="${t}" data-shape="${n}"><div class="in">${h}</div></template>`;
const homePage=L=>`<div id="boot" aria-hidden="true">${C.name}<div>${[...Array(12)].map((_,i)=>`<i style="animation-delay:${(.15+i*.09).toFixed(2)}s"></i>`).join('')}</div></div>
<section id="scrolly"><span class="mark" id="hero" style="top:0"></span><span class="mark" id="work" style="top:calc((100% - 100vh)/5 + 70px)"></span><div class="pin"><canvas id="lights" role="img" aria-label="City windows at night that rearrange into a document, then a chart, then a Hebrew letter, then a stage and theatre seats with two free together, then back into the city"></canvas>
<div class="step"><h1>Making life easier with AI</h1><p class="lead">I’m Adam. I build small tools for everyday problems and write about them.</p><button class="see" id="see" aria-haspopup="dialog" data-umami-event="open-desk">See what’s on my desk<span aria-hidden="true">→</span></button><p class="hint">or scroll to look around</p></div>
<div class="step">${win('Instrumenta',INST)}</div><div class="step">${win('Agent',AGENT)}</div><div class="step">${win('Hebrew',HEB(L))}</div><div class="step">${win('Opera tickets',SEATS)}</div>
<div class="step">${win('Blog',`<h2>More on the blog</h2><p>What worked, what didn’t and what you could copy.</p><p><a href="${L.blog()}">See all posts</a></p>`)}</div>
</div></section>
<div class="stackw">${win('About',ABOUT,'about')}${win('Stack',`<h2>What I use</h2><dl class="tools">${STACK.map(([a,c])=>`<div><dt>${a}</dt><dd>${c}</dd></div>`).join('')}</dl>`,'stack')}${win('Contact',`<h2>Get in touch</h2><p>I’m happy to hear about something you’ve built, or something you’d like to.</p><div class="links">${C.contact.map(c=>`<a href="${c.href}" data-umami-event="contact-${c.label.toLowerCase()}"><span>${c.label}</span><span>${esc(c.text)}${c.href.startsWith('http')?' ↗':''}</span></a>`).join('')}</div>`,'contact')}</div>
<div id="desk"></div><template id="t-desk" data-title="On my desk" data-shape="0"><ul class="list">${DESK.map(([i,t,d])=>`<li><button data-go="${i}" data-umami-event="open-${i}">${ic(i)}<span><b>${t}</b>${d}</span><i aria-hidden="true">→</i></button></li>`).join('')}<li><a href="${L.blog()}">${ic('blog')}<span><b>Blog</b>What worked and what didn’t</span><i aria-hidden="true">→</i></a></li></ul></template>${DESK.map(([i,t,,n])=>tpl(i,t,{instrumenta:INST,agent:AGENT,hebrew:HEB(L),seats:SEATS}[i],n)).join('')}`;
const allTags=[...new Set(posts.flatMap(p=>p.tags))];
const blogPage=L=>`<div class="shell">${win('Blog',`<h1>Journal</h1>${posts.length<3?'':`<div class="tags" id="tagbar" role="group" aria-label="Filter by tag" style="margin-top:22px"><button aria-pressed="true" data-tag="">All</button>${allTags.map(t=>`<button aria-pressed="false" data-tag="${t}">${t}</button>`).join('')}</div>`}
${posts.map((p,i)=>`<article class="entry" data-tags="${p.tags.join(' ')}"><span class="num">${pad(i+1)}</span><time class="soft" datetime="${p.date}">${day(p.date)}</time><h2><a href="${L.post(p.slug)}">${esc(p.title)}</a></h2><p>${esc(p.summary)}</p><p><a href="${L.post(p.slug)}" data-umami-event="read-${p.slug}">Read article</a></p></article>`).join('')}`)}</div><script>{const b=[...document.querySelectorAll('#tagbar button')];b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));document.querySelectorAll('.entry').forEach(e=>e.hidden=!!x.dataset.tag&&!e.dataset.tags.split(' ').includes(x.dataset.tag))})}</script>`;
const postPage=(p,L)=>{const q=posts[posts.indexOf(p)+1];return `<div class="shell">${win(`<a href="${L.blog()}">← All articles</a>`,`<article class="post"><h1>${esc(p.title)}</h1><p><time datetime="${p.date}">${day(p.date)}</time></p><p class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</p><div class="body">${p.body}<p>Adam</p></div><div class="entry">${q?`Previous article<h2><a href="${L.post(q.slug)}">${esc(q.title)}</a></h2>`:`<a href="${L.blog()}">All articles</a>`}</div></article>`)}</div>`};
const FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Newsreader:opsz,wght@6..72,200..800&display=swap">';
const FACE="@font-face{font-family:Archivo;src:url(fonts/archivo.woff2) format('woff2');font-weight:100 900;font-stretch:62% 125%;font-display:swap}@font-face{font-family:Newsreader;src:url(fonts/newsreader.woff2) format('woff2');font-weight:200 800;font-display:swap}";
const BAR=`<script>{const b=document.getElementById('bar'),d=document.documentElement,f=()=>b.style.transform=`+'`scaleX(${Math.min(1,scrollY/Math.max(1,d.scrollHeight-innerHeight))})`'+`;addEventListener('scroll',f,{passive:true});f()}</script>`;
const page=(title,desc,up,path,main,L)=>`<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><title>${esc(title)}</title><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">
${C.url?`<link rel="canonical" href="${C.url}/${path}"><meta property="og:url" content="${C.url}/${path}"><link rel="alternate" type="application/rss+xml" href="${C.url}/feed.xml">`:''}
<meta name="theme-color" content="#000000"><link rel="stylesheet" href="${up}style.css">
${C.umami.websiteId?`<script defer src="${C.umami.script}" data-website-id="${C.umami.websiteId}"></script>`:''}</head><body${path?"":` class="home"`}><div id="bar"></div><a class="skip" href="#main">Skip to content</a>
${nav(L)}<main id="main">${main}</main>${foot()}${path?'':`<script src="scroll.js"></script><script src="desk.js"></script>`}${BAR}</body></html>`;
for(const d of['blog','fonts'])fs.rmSync('../'+d,{recursive:true,force:true});
const out=(f,t)=>{fs.mkdirSync('../'+f.split('/').slice(0,-1).join('/'),{recursive:true});fs.writeFileSync('../'+f,t)};
const site=up=>({home:i=>(up||'./')+(i?'#'+i:''),blog:()=>up+'blog/',post:s=>up+`blog/${s}/`});
const D='Adam builds small tools with AI for everyday problems and writes about how they turn out.';
out('style.css',FACE+css);fs.mkdirSync('../fonts',{recursive:true});fs.cpSync('fonts','../fonts',{recursive:true});out('.nojekyll','');out('scroll.js',scrollJs);out('desk.js',deskJs);
let L=site('');out('index.html',page(C.name,D,'','',homePage(L),L));
L=site('../');out('blog/index.html',page('Journal · '+C.name,D,'../','blog/',blogPage(L),L));
L=site('../../');for(const p of posts)out(`blog/${p.slug}/index.html`,page(p.title,p.summary,'../../',`blog/${p.slug}/`,postPage(p,L),L));
if(C.url)out('feed.xml',`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${C.name}</title><link>${C.url}/</link><description>${D}</description>${posts.map(p=>`<item><title>${esc(p.title)}</title><link>${C.url}/blog/${p.slug}/</link><guid>${C.url}/blog/${p.slug}/</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.summary)}</description></item>`).join('')}</channel></rss>`);
// preview
L={home:i=>'#'+(i||'hero'),blog:()=>'#journal',post:s=>'#'+s};
fs.mkdirSync('preview',{recursive:true});
fs.writeFileSync('preview/index.html',`<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><title>${C.name}</title>
<meta name="claude:search" content="A personal website and blog about using AI to make everyday life easier, designed like a quiet night-time computer desktop. Icons open windows you can drag, a skyline of lit windows rearranges as you scroll. Black with fine lines and a serif. Also a portfolio or dev blog.">
<meta name="viewport" content="width=device-width,initial-scale=1">${FONT}<style>${css}</style></head><body class="home"><div id="bar"></div>${nav(L)}
<main><div class="view">${homePage(L)}</div><div class="view" id="journal" hidden>${blogPage(L)}</div>${posts.map(p=>`<div class="view" id="${p.slug}" hidden>${postPage(p,L)}</div>`).join('')}</main>${foot()}
<script>{const V=[...document.querySelectorAll('.view')],go=()=>{const t=document.getElementById(location.hash.slice(1)),v=t?.closest('.view')||V[0];V.forEach(x=>x.hidden=x!==v);document.body.classList.toggle('home',v===V[0]);if(t&&t!==v)t.scrollIntoView();else scrollTo(0,0)};addEventListener('hashchange',go);go()}</script><script>${scrollJs}</script><script>${deskJs}</script>${BAR}</body></html>`);
console.log('built',posts.length,'post(s); umami',C.umami.websiteId?'on':'waiting for website ID');
