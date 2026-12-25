// node src/build.mjs  ->  the site in the main folder, and src/preview/index.html (one-file preview)
import fs from 'node:fs';import{createHash}from'node:crypto';
process.chdir(import.meta.dirname);
const C=JSON.parse(fs.readFileSync('site.config.json')),css=fs.readFileSync('style.css','utf8'),scrollJs=fs.readFileSync('scroll.js','utf8'),deskJs=fs.readFileSync('desk.js','utf8');
// Changes whenever the file does, so a browser never mixes a new page with an old saved file.
const v=t=>'?v='+createHash('sha256').update(t).digest('hex').slice(0,8);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const posts=fs.readdirSync('posts').filter(f=>f.endsWith('.html')).map(f=>{const t=fs.readFileSync('posts/'+f,'utf8'),m=t.match(/^<!--(\{.*?\})-->\n/s);
 let n=0;const body=t.slice(m[0].length).replace(/<h2>/g,()=>`<hr><h2><span class="num">${++n}.</span>`);return{slug:f.slice(0,-5),...JSON.parse(m[1]),body}}).sort((a,b)=>b.date.localeCompare(a.date));
const day=d=>new Date(d+'T12:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const SECTIONS=[['consulting','Consulting'],['work','Work'],['about','About'],['contact','Contact']];
// L = link builder: real pages for the site, #names for the preview
const nav=L=>`<header><nav aria-label="Main"><a class="me" href="${L.home()}">${C.name}</a>${SECTIONS.map(([i,t])=>`<a href="${L.home(i)}">${t}</a>`).join('')}<a href="${L.blog()}">Blog</a><time aria-hidden="true"></time></nav></header>`;
const CI={Email:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',LinkedIn:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',GitHub:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>'};
const foot=()=>`<footer><span>© ${posts[0].date.slice(0,4)} Adam Kohler</span>${C.umami.publicStatsUrl?`<a href="${C.umami.publicStatsUrl}">Traffic</a>`:''}</footer>`;
const win=(t,h,id='')=>`<section class="win"${id?` id="${id}"`:''}><div class="tb"><span>${t}</span></div><div class="in">${h}</div></section>`;
const ABOUT='<h2>Philosophy, then law, then software</h2><p>I’m a solicitor of England and Wales, with experience in litigation, corporate and real estate. I left my job in 2026 to build software and advise law firms.</p><p>I work with Claude, Supabase and Python. I decide what gets built and test that it works.</p>';
const CONSULT=L=>`<h2>I help law firms get more from the software they already have</h2><p>I sit with each team, see how the work really gets done, then fix what slows it down.</p><p><a href="${L.home('contact')}" data-umami-event="consulting-contact">Talk to me about it</a></p>`;
const CONTACT=()=>`<h2>Say hello</h2>${C.contact.filter(c=>c.href.startsWith('mailto:')).map(c=>`<p class="mail"><a href="${c.href}" data-umami-event="contact-email">${esc(c.text)}</a></p>`).join('')}<div class="ways">${C.contact.map(c=>c.href.startsWith('mailto:')?`<button id="copy" data-text="${esc(c.text)}" data-umami-event="copy-email"><svg viewBox="0 0 24 24" aria-hidden="true">${CI.Email}</svg><span aria-live="polite">Copy</span></button>`:`<a href="${c.href}" data-umami-event="contact-${c.label.toLowerCase()}"><svg viewBox="0 0 24 24" aria-hidden="true">${CI[c.label]||''}</svg>${c.label}</a>`).join('')}</div>`;
const HEB=L=>`<h3>Learning Hebrew</h3><p>A practice app with flashcards, verb drills and daily reminders, a few minutes at a time.</p><p><a href="${L.post('hebrew-app')}" data-umami-event="work-hebrew">Read about the app</a></p>`;
const SEATS='<h3>Two opera tickets, side by side</h3><p>I wanted two seats together at La Scala in Milan. This script checked the resale page every five minutes and could message my phone when a pair came up.</p>';
const INST='<h2>Instrumenta</h2><p class="line">One form, a full set of loan documents.</p><p>Instrumenta is my company. A law firm fills in one form, and the software prepares the documents from its own templates, ready to check.</p><p><a href="https://instrumenta.co.uk/" data-umami-event="visit-instrumenta">Visit Instrumenta ↗</a></p>';
const AGENT=L=>`<h3>Football, by the numbers</h3><p>I’m a football fan and obsessed with statistics, so I built an agent to study them, mostly fouls and tackles. It uses the Poisson model, which turns past averages into how likely something is to happen in a match.</p><p><a href="${L.post('football-numbers')}" data-umami-event="work-agent">Read how it works</a></p>`;
// An empty box that scroll.js draws a picture in. Order on the page = order in scroll.js.
const art='<div class="art"></div>';
const homePage=L=>`<div id="flow"><canvas id="lights" aria-hidden="true"></canvas>
<section class="hero" id="hero"><div class="txt"><h1>${C.name}</h1><p class="line">I trained as a lawyer. Now I build tools.</p><p class="lead">This is my portfolio: consulting for law firms, software I’ve built and a blog.</p><a class="see" id="see" href="#consulting" data-umami-event="open-desk">See what I do<span aria-hidden="true">↓</span></a></div>${art}</section>
<section class="wide" id="consulting"><div class="txt">${CONSULT(L)}</div>${art}</section>
<section class="row flip" id="work"><div class="txt">${INST}</div>${art}</section>
<section class="row" id="about"><div class="txt">${ABOUT}</div>${art}</section>
<section id="projects"><h2 class="title">Things I build for myself</h2>
<div class="trio"><article>${art}<div class="txt">${AGENT(L)}</div></article><article>${art}<div class="txt">${HEB(L)}</div></article><article>${art}<div class="txt">${SEATS}</div></article></div></section>
<section id="writing"><h2 class="title">From the blog</h2><div class="posts">${posts.slice(0,3).map(p=>`<a href="${L.post(p.slug)}" data-umami-event="home-${p.slug}"><time datetime="${p.date}">${day(p.date)}</time><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a>`).join('')}</div></section>
<section class="end" id="contact"><div class="txt">${CONTACT()}</div>${art}</section></div>`;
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
${C.url?`<meta property="og:image" content="${C.url}/share.png${v(fs.readFileSync('share.png'))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Adam Kohler, portfolio. I trained as a lawyer. Now I build tools. Beside a night skyline"><meta property="og:site_name" content="${C.name}"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${C.url}/${path}"><meta property="og:url" content="${C.url}/${path}"><link rel="alternate" type="application/rss+xml" href="${C.url}/feed.xml">`:''}
<meta name="theme-color" content="#000000"><link rel="stylesheet" href="${up}style.css${v(css)}">
${C.umami.websiteId?`<script defer src="${C.umami.script}" data-website-id="${C.umami.websiteId}"></script>`:''}</head><body${path?"":` class="home"`}><div id="bar"></div><a class="skip" href="#main">Skip to content</a>
${nav(L)}<main id="main">${main}</main>${foot()}${path?'':`<script src="scroll.js${v(scrollJs)}"></script><script src="desk.js${v(deskJs)}"></script>`}${BAR}</body></html>`;
for(const d of['blog','fonts'])fs.rmSync('../'+d,{recursive:true,force:true});
const out=(f,t)=>{fs.mkdirSync('../'+f.split('/').slice(0,-1).join('/'),{recursive:true});fs.writeFileSync('../'+f,t)};
const site=up=>({home:i=>(up||'./')+(i?'#'+i:''),blog:()=>up+'blog/',post:s=>up+`blog/${s}/`});
const D='The portfolio of Adam Kohler, who trained as a lawyer and now builds tools. Consulting for law firms, projects and a blog.';
out('style.css',FACE+css);fs.mkdirSync('../fonts',{recursive:true});fs.cpSync('fonts','../fonts',{recursive:true});out('.nojekyll','');out('scroll.js',scrollJs);fs.copyFileSync('share.png','../share.png');out('desk.js',deskJs);
let L=site('');out('index.html',page(C.name+' · Portfolio',D,'','',homePage(L),L));
L=site('../');out('blog/index.html',page('Journal · '+C.name,D,'../','blog/',blogPage(L),L));
L=site('../../');for(const p of posts)out(`blog/${p.slug}/index.html`,page(p.title,p.summary,'../../',`blog/${p.slug}/`,postPage(p,L),L));
if(C.url)out('feed.xml',`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${C.name}</title><link>${C.url}/</link><description>${D}</description>${posts.map(p=>`<item><title>${esc(p.title)}</title><link>${C.url}/blog/${p.slug}/</link><guid>${C.url}/blog/${p.slug}/</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.summary)}</description></item>`).join('')}</channel></rss>`);
// preview
L={home:i=>'#'+(i||'hero'),blog:()=>'#journal',post:s=>'#'+s};
fs.mkdirSync('preview',{recursive:true});
fs.writeFileSync('preview/index.html',`<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><title>${C.name}</title>
<meta name="claude:search" content="A personal website for a lawyer turned software builder, with projects, legal tech consulting and a journal. A night skyline of lit windows rearranges into a new picture for each project as you scroll, and ends by spelling hello. Black with fine lines and a serif. Also a portfolio or dev blog.">
<meta name="viewport" content="width=device-width,initial-scale=1">${FONT}<style>${css}</style></head><body class="home"><div id="bar"></div>${nav(L)}
<main><div class="view">${homePage(L)}</div><div class="view" id="journal" hidden>${blogPage(L)}</div>${posts.map(p=>`<div class="view" id="${p.slug}" hidden>${postPage(p,L)}</div>`).join('')}</main>${foot()}
<script>{const V=[...document.querySelectorAll('.view')],go=()=>{const t=document.getElementById(location.hash.slice(1)),v=t?.closest('.view')||V[0];V.forEach(x=>x.hidden=x!==v);document.body.classList.toggle('home',v===V[0]);if(t&&t!==v)t.scrollIntoView();else scrollTo(0,0)};addEventListener('hashchange',go);go()}</script><script>${scrollJs}</script><script>${deskJs}</script>${BAR}</body></html>`);
console.log('built',posts.length,'post(s); umami',C.umami.websiteId?'on':'waiting for website ID');
