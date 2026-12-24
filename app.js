{
const $=s=>document.querySelector(s),app=$('#app');
const h=(t,p,...k)=>{const e=document.createElement(t);for(const a in p||{}){if(a==='class')e.className=p[a];else if(a.startsWith('on'))e[a]=p[a];else if(p[a]===true)e.setAttribute(a,'');else if(p[a]!=null&&p[a]!==false)e.setAttribute(a,p[a])}e.append(...k.flat().filter(x=>x!=null&&x!==false));return e};
const svgEl=(t,p,x)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const a in p)e.setAttribute(a,p[a]);if(x!=null)e.textContent=x;return e};
const mix=a=>{a=[...a];for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
// Đề dự đoán: đề ra nhiều lần đứng trước. Hết đợt thi thì nhường chỗ cho lộ trình thường.
const FCS=[...FC].sort((a,b)=>b.hits-a.hits),fcOn=Date.now()<new Date(2027,0,1);
const ALL=fcOn?[...FCS,...LABS,...SETS]:[...LABS,...SETS,...FCS],lab=id=>ALL.find(l=>l.id===id),stepsOf=l=>l.set?SSTEPS:l.fc?FSTEPS:STEPS;
const kit=l=>(l.set?[]:l.task===2?USE2:USE[l.kit||l.chart]||[]).map(lab);
const PH={};for(const l of ALL)l.ph.forEach(p=>{const id=l.id+'_'+p[0].toLowerCase().replace(/[^a-z]+/g,'-');PH[id]={id,en:p[0],vi:p[1],gap:p[2],lab:l.id,use:MORE[l.id].ph[l.ph.indexOf(p)]}});
const labPh=l=>Object.values(PH).filter(p=>p.lab===l.id);
const pic=p=>{const s=h('span',{class:'pic',role:'img','aria-label':'Hình minh họa: '+p.vi});s.innerHTML='<svg viewBox="0 0 200 130">'+ART[p.id]+'</svg>';return s};
const rich=s=>s.split(/[{}]/).map((x,i)=>i%2?h('mark',{},x):x),marked=s=>[...s.matchAll(/\{([^}]+)\}/g)].map(m=>m[1]),plain=s=>s.replace(/[{}]/g,'');
const wordsOf=(t,fn)=>t.split(' ').flatMap((w,i)=>[i?' ':'',h('span',{class:'nb'},fn(w))]);
const skel=t=>wordsOf(t,w=>w.replace(/([A-Za-z])([A-Za-z]*)/g,(m,f,r)=>f+'\u2009_'.repeat(r.length)));
const half=t=>wordsOf(t,w=>w.length>4?w.slice(0,Math.ceil(w.length/2))+'\u2009_'.repeat(Math.floor(w.length/2)):w);
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);

// ---- Lưu trữ: mỗi mục một bản ghi {at,...}; bản mới hơn thắng ----
const KEY='ielts-writing-v1';let D={},remote=null,synced=false,saveMsg='';
try{D=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(D));return true}catch{return false}};
let chain=Promise.resolve();const timers={};
const push=id=>{if(!remote)return;chain=chain.then(()=>remote.doc(id).set(D[id])).then(()=>setSave('Đã lưu vào tài khoản Claude'),()=>setSave('Chưa lưu được lên tài khoản, vẫn giữ trên máy này'))};
const put=(id,v,wait)=>{D[id]={...v,at:Date.now()};local();clearTimeout(timers[id]);if(wait)timers[id]=setTimeout(()=>push(id),wait);else push(id)};
const setSave=t=>{saveMsg=t;document.querySelectorAll('.save').forEach(e=>e.textContent=t)};
const done=(l,s)=>!!D['step_'+l+'_'+s];
const nDone=l=>stepsOf(l).filter(s=>done(l.id,s[0])).length;
const due=()=>Object.values(PH).filter(p=>D['srs_'+p.id]&&D['srs_'+p.id].due<=today());
const GAP=[0,1,3,7,14,30];
const grade=(id,ok,hint)=>{const o=D['srs_'+id]||{b:0,due:0};if(ok&&o.due>today())return;const b=ok?Math.min(5,hint?Math.max(1,o.b):o.b+1):0;put('srs_'+id,{b,due:today()+GAP[b]})};

const say=t=>{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.92;const v=s.getVoices(),x=v.find(v=>v.lang==='en-GB')||v.find(v=>v.lang.startsWith('en'));if(x)u.voice=x;s.speak(u)};
const hear=t=>h('button',{class:'ear',type:'button','aria-label':'Nghe: '+t,onclick:()=>say(t)},'Nghe');

// ---- Hình của đề ----
const obs=new ResizeObserver(es=>es.forEach(e=>e.target._draw&&e.target._draw()));
const table=(head,rows)=>h('details',{class:'tbl'},h('summary',{},'Xem bảng số liệu'),h('div',{class:'scroll'},h('table',{},h('thead',{},h('tr',{},head.map(x=>h('th',{},String(x))))),h('tbody',{},rows.map(r=>h('tr',{},r.map(x=>h('td',{},String(x)))))))));
const rowsOf=d=>d.s.map(([n,a])=>[n,...a]),dot=k=>h('i',{style:`background:var(--s${k+1})`}),leg=a=>h('div',{class:'leg'},a.map((n,k)=>h('span',{},dot(k),String(n))));
const lineFig=d=>{const box=h('div',{class:'plot'}),tip=h('div',{class:'tip',hidden:true}),yr=d.years,n=yr.length-1;
 box._draw=()=>{const w=box.clientWidth;if(!w)return;const H=250,l=30,r=Math.max(58,...d.s.map(x=>x[0].length*8+16)),t=12,b=28,s=svgEl('svg',{width:w,height:H,role:'img','aria-label':d.aria});
  const X=i=>l+(yr[i]-yr[0])/(yr[n]-yr[0])*(w-l-r),Y=v=>H-b-(v-(d.min||0))*(H-t-b)/(d.max-(d.min||0)),ly=d.s.map(x=>Y(x[1][n])+4);
  ly.map((_,k)=>k).sort((p,q)=>ly[p]-ly[q]).forEach((k,i,o)=>{if(i&&ly[k]-ly[o[i-1]]<15)ly[k]=ly[o[i-1]]+15});
  for(const v of d.ticks)s.append(svgEl('line',{x1:l,x2:w-r,y1:Y(v),y2:Y(v),class:'grid'}),svgEl('text',{x:l-8,y:Y(v)+4,'text-anchor':'end'},v));
  let last=-99;yr.forEach((y,i)=>{if(i<n&&(X(i)-last<42||X(n)-X(i)<42))return;last=X(i);s.append(svgEl('text',{x:X(i),y:H-6,'text-anchor':'middle'},y))});
  const cross=svgEl('line',{y1:t,y2:H-b,class:'cross',visibility:'hidden'});s.append(cross);
  d.s.forEach(([m,a],k)=>{const c=`var(--s${k+1})`;s.append(svgEl('path',{d:a.map((v,i)=>(i?'L':'M')+X(i)+' '+Y(v)).join(''),fill:'none',stroke:c,'stroke-width':2.5,'stroke-linejoin':'round'}));a.forEach((v,i)=>s.append(svgEl('circle',{cx:X(i),cy:Y(v),r:4.5,fill:c,stroke:'var(--card)','stroke-width':2})));s.append(svgEl('text',{x:w-r+10,y:ly[k],class:'lab'},m))});
  s.onpointermove=e=>{const x=e.clientX-box.getBoundingClientRect().left;let i=0;yr.forEach((_,k)=>{if(Math.abs(X(k)-x)<Math.abs(X(i)-x))i=k});cross.setAttribute('x1',X(i));cross.setAttribute('x2',X(i));cross.setAttribute('visibility','visible');tip.hidden=false;tip.replaceChildren(h('b',{},String(yr[i])),...d.s.map(([m,a],k)=>h('div',{},dot(k),`${m}: ${a[i]}${d.u}`)));tip.style.left=Math.min(w-130,Math.max(0,X(i)+(X(i)>w/2?-140:12)))+'px'};
  s.onpointerleave=()=>{tip.hidden=true;cross.setAttribute('visibility','hidden')};
  box.replaceChildren(s,tip)};
 obs.observe(box);return h('figure',{},h('figcaption',{},d.cap),box,table([d.row,...yr],rowsOf(d)))};
const barFig=d=>{const box=h('div',{class:'plot'}),tip=h('div',{class:'tip',hidden:true}),m=d.s.length;
 box._draw=()=>{const w=box.clientWidth;if(!w)return;const H=250,l=30,t=20,b=28,g=(w-l)/d.cats.length,bw=Math.min(24,(g-14)/m),s=svgEl('svg',{width:w,height:H,role:'img','aria-label':d.aria}),Y=v=>H-b-v*(H-t-b)/d.max;
  for(const v of d.ticks)s.append(svgEl('line',{x1:l,x2:w,y1:Y(v),y2:Y(v),class:'grid'}),svgEl('text',{x:l-6,y:Y(v)+4,'text-anchor':'end'},v));
  d.cats.forEach((c,i)=>{const x0=l+i*g+(g-bw*m-2*(m-1))/2;s.append(svgEl('text',{x:l+i*g+g/2,y:H-8,'text-anchor':'middle',class:w<420?'sm':''},w<420&&d.short?d.short[i]:c));
   d.s.forEach(([n,a],k)=>{const x=x0+k*(bw+2),v=a[i],y=Y(v),r=svgEl('path',{d:`M${x} ${H-b}V${y+3}q0-3 3-3h${bw-6}q3 0 3 3V${H-b}Z`,fill:`var(--s${k+1})`});const hit=svgEl('rect',{x:x-1,y:t,width:bw+2,height:H-t-b,fill:'transparent'});
    hit.onpointerenter=()=>{tip.hidden=false;tip.replaceChildren(h('b',{},c),h('div',{},dot(k),`${n}: ${v}${d.u}`));tip.style.left=Math.min(w-140,Math.max(0,x-50))+'px'};hit.onpointerleave=()=>tip.hidden=true;
    s.append(r,svgEl('text',{x:x+bw/2,y:y-5,'text-anchor':'middle',class:'sm'},v),hit)})});
  box.replaceChildren(s,tip)};
 obs.observe(box);return h('figure',{},h('figcaption',{},d.cap),m>1&&leg(d.s.map(x=>x[0])),box,table([d.row,...d.cats],rowsOf(d)))};
const pieFig=d=>h('figure',{},h('figcaption',{},d.cap),leg(d.cats),h('div',{class:'pies'},d.s.map(([n,a])=>{const s=svgEl('svg',{viewBox:'0 0 200 200',role:'img','aria-label':n+': '+a.map((v,i)=>`${d.cats[i]} ${v}%`).join(', ')}),sum=a.reduce((x,y)=>x+y),P=(q,r)=>`${100+r*Math.sin(q*2*Math.PI)} ${100-r*Math.cos(q*2*Math.PI)}`;let q=0;
 a.forEach((v,i)=>{const e=q+v/sum,m=P((q+e)/2,90).split(' ');s.append(svgEl('path',{d:`M100 100L${P(q,74)}A74 74 0 ${v/sum>.5?1:0} 1 ${P(e,74)}Z`,fill:`var(--s${i+1})`,stroke:'var(--card)','stroke-width':2}),svgEl('text',{x:m[0],y:+m[1]+5},v));q=e});return h('div',{},h('b',{},String(n)),s)})),table([d.row||'Năm',...d.cats],rowsOf(d)));
const tableFig=d=>h('figure',{},h('figcaption',{},d.cap),h('div',{class:'scroll'},h('table',{},h('thead',{},h('tr',{},d.head.map(x=>h('th',{},String(x))))),h('tbody',{},d.rows.map(r=>h('tr',{},r.map(x=>h('td',{},String(x)))))))));
const procFig=d=>h('figure',{},h('figcaption',{},d.cap),h('ol',{class:'proc'},d.steps.map(x=>h('li',{},x))));
const mapFig=d=>h('figure',{},h('figcaption',{},d.cap),h('div',{class:'map'},d.maps.map(m=>{const s=svgEl('svg',{viewBox:'0 0 300 200',role:'img','aria-label':m.name+': '+m.items.map(x=>x[0]).join(', ')});s.append(svgEl('rect',{x:1,y:1,width:298,height:198,rx:10,fill:'var(--soft)',stroke:'var(--rule)','stroke-width':2}));if(m.road)s.append(svgEl('path',{d:m.road,fill:'none',stroke:'var(--mut)','stroke-width':12,opacity:.45,'stroke-linecap':'round'}));
 m.items.forEach(([n,x,y,on])=>{const w=n.length*8+18;s.append(svgEl('rect',{x:x-w/2,y:y-15,width:w,height:30,rx:5,fill:on?'var(--good)':'var(--card)',stroke:on?'var(--red)':'var(--ink)','stroke-width':on?2.5:1.5}),svgEl('text',{x,y:y+5},n))});return h('div',{},h('b',{},m.name),s)})));
const drawFig=d=>h('figure',{},h('figcaption',{},d.cap),h('div',{class:'draw'},d.panels.map(m=>{const s=h('div',{role:'img','aria-label':d.cap+', '+m.name});s.innerHTML=`<svg viewBox="0 0 300 ${m.h}">${m.svg}</svg>`;return h('div',{},h('b',{},m.name),s)})));
const mixFig=d=>h('div',{},d.parts.map(p=>FIG[p.chart](p.data)));
const FIG={line:lineFig,bar:barFig,pie:pieFig,table:tableFig,process:procFig,map:mapFig,mixed:mixFig,draw:drawFig};
const figure=l=>FIG[l.chart]?.(l.data);
const TH={pie:'<circle cx="32" cy="30" r="23" fill="var(--s1)" stroke="none"/><path d="M32 30V7a23 23 0 0 1 20 34z" fill="var(--s2)" stroke="none"/><path d="M32 30L52 41a23 23 0 0 1-30 10z" fill="var(--s3)" stroke="none"/>',table:'<path d="M7 10h50v40H7zM7 23h50M7 37h50M24 10v40M41 10v40"/><path d="M7 16h50" stroke="var(--s1)" stroke-width="11"/>',mixed:'<path d="M9 52V26" stroke="var(--s1)" stroke-width="8"/><path d="M21 52V12" stroke="var(--s2)" stroke-width="8"/><path d="M33 14h25v36H33zM33 26h25M33 38h25M45 14v36"/>',map:'<path d="M6 12l17-5 18 6 17-5v40l-17 5-18-6-17 5z"/><path d="M10 40q14-14 24-6t20-12" stroke="var(--s1)"/><circle cx="40" cy="22" r="5" fill="var(--red)" stroke="none"/>',line:'<path d="M6 40 22 34 38 22 58 8" stroke="var(--s1)"/><path d="M6 44 22 40 38 30 58 20" stroke="var(--s2)"/><path d="M6 50 22 47 38 41 58 34" stroke="var(--s3)"/>',bar:'<path d="M12 52V14" stroke="var(--s1)" stroke-width="8"/><path d="M24 52V34M52 52V8" stroke="var(--s3)" stroke-width="8"/><path d="M38 52V20" stroke="var(--s2)" stroke-width="8"/>',process:'<path d="M8 16h18v12H8zM38 16h18v12H38zM38 40h18v12H38zM8 40h18v12H8z"/><path d="M27 22h9M47 29v9M36 46h-9" stroke="var(--red)"/>',posneg:'<path d="M20 52V12M10 23l10-11 10 11" stroke="var(--s3)" stroke-width="5"/><path d="M44 12v40M34 41l10 11 10-11" stroke="var(--red)" stroke-width="5"/>',discuss:'<path d="M6 10h34v20H20l-8 8v-8H6z" stroke="var(--s1)"/><path d="M26 36v6h20l8 8v-8h4V22H46" stroke="var(--s2)"/>',cause:'<circle cx="14" cy="14" r="8" fill="var(--red)" stroke="none"/><circle cx="14" cy="46" r="8" fill="var(--red)" stroke="none"/><path d="M25 14h10M25 46h10M31 9l5 5-5 5M31 41l5 5-5 5"/><path d="M42 14l5 6 10-12M42 46l5 6 10-12" stroke="var(--s3)" stroke-width="5"/>',two:'<path d="M10 20q0-9 9-9t9 9q0 6-9 11v7" stroke="var(--s1)" stroke-width="5"/><circle cx="19" cy="49" r="3.5" fill="var(--s1)" stroke="none"/><path d="M36 20q0-9 9-9t9 9q0 6-9 11v7" stroke="var(--s2)" stroke-width="5"/><circle cx="45" cy="49" r="3.5" fill="var(--s2)" stroke="none"/>',opinion:'<path d="M6 32h52" stroke-width="5"/><circle cx="38" cy="32" r="9" fill="var(--hi)"/>'};
const thumb=l=>{const s=h('span',{class:'thumb','aria-hidden':'true'});s.innerHTML=`<svg viewBox="0 0 64 60">${TH[l.kit||l.chart]}</svg>`;return s};

// ---- Trang chủ, trang lab, ôn tập, kho câu ----
const next=()=>{const open=ALL.find(l=>{const n=nDone(l);return n>0&&n<stepsOf(l).length})||ALL.find(l=>nDone(l)<stepsOf(l).length);return open&&[open,stepsOf(open).find(s=>!done(open.id,s[0]))]};
const bar=l=>h('span',{class:'seg',role:'img','aria-label':`Xong ${nDone(l)} trên ${stepsOf(l).length} bước`},stepsOf(l).map(s=>h('i',{class:done(l.id,s[0])?'on':''})));
const go=x=>{location.hash===('#'+x)?route():location.hash=x};
const openStep=(l,s)=>s==='write'?go('write-'+l.id):startStep(l,s);
const row=l=>h('a',{class:'lab',href:'#lab-'+l.id},l.set?h('span',{class:'thumb'},pic(labPh(l)[l.cover])):thumb(l),h('span',{class:'nm'},h('b',{},l.name),h('small',{},l.set?l.desc:l.type+' · '+l.level)),h('span',{class:'pg'},bar(l),h('small',{},nDone(l)+'/'+stepsOf(l).length+' bước')));
const forecast=()=>[h('section',{class:'band'},h('div',{class:'in'},h('h1',{class:'dark'},'Đề dự đoán 21–31/12/2026'),h('p',{class:'mut lead'},'30 đề, đề ra nhiều lần đứng trước. Dự đoán có thể không trúng, nên hãy nhớ cụm và mạch ý để dùng được cho cả đề khác.'),h('div',{class:'two'},[2,1].map(t=>h('div',{},h('h2',{},t===1?'Task 1: tả hình':'Task 2: lập luận'),FCS.filter(l=>l.task===t).map(row)))))),
 h('section',{class:'band alt'},h('div',{class:'in'},h('h2',{},'8 mạch ý dùng lại cho nhiều đề'),h('p',{class:'mut'},'Nhớ 8 mạch này là có sẵn ý cho cả 15 đề Task 2. Thay X, Y bằng chủ đề của đề bạn gặp.'),h('div',{class:'two'},THEMES.map(([n,flow,en,ids])=>h('div',{class:'theme'},h('h3',{},n),h('p',{},flow),h('p',{class:'en'},en),h('p',{class:'mut'},ids.flatMap((id,i)=>[i?' · ':'',h('a',{href:'#lab-'+id},lab(id).name)])))))))];
const home=()=>{const n=next(),d=due().length,known=Object.values(PH).filter(p=>(D['srs_'+p.id]?.b||0)>=3).length,seen=Object.values(PH).filter(p=>D['srs_'+p.id]).length;
 return [h('section',{class:'band hero'},h('div',{class:'in'},
   h('div',{},h('h1',{},n?(nDone(n[0])?'Học tiếp: ':'Bắt đầu: ')+n[1][1].toLowerCase():'Bạn đã học hết các bài'),h('p',{},n?`${n[0].name}, Task ${n[0].task}. ${n[1][2]}.`:'Ôn lại cụm từ mỗi ngày để giữ trí nhớ.'),
    h('div',{class:'btns'},n&&h('button',{class:'hi',onclick:()=>openStep(n[0],n[1][0])},n[1][0]==='write'?'Viết bài':'Vào học'),h('button',{class:n?'ghost':'hi',onclick:()=>go('review')},d?`Ôn ${d} cụm đến hạn`:'Ôn cụm từ')),
    h('p',{class:'nums'},h('span',{},h('b',{},String(seen)),` / ${Object.keys(PH).length} cụm đã gặp`),h('span',{},h('b',{},String(known)),' cụm nhớ lâu'))),
   h('div',{class:'paper',role:'img','aria-label':'Tờ giấy viết tay. Câu The number was increased very much bị gạch, sửa thành The figure rose steadily, from 4 to 14 hours.'},h('p',{class:'bad'},'The number was increased very much.'),h('p',{class:'pen'},'số nào? tăng bao nhiêu?'),h('p',{},'The figure ',h('mark',{},'rose steadily'),', from 4 to 14 hours.')))),
  fcOn&&h('section',{class:'band alt'},h('div',{class:'in'},h('h2',{},'Đề dự đoán 21–31/12/2026'),h('p',{class:'mut'},'Các đề đã ra nhiều lần nhất. Mỗi đề có mạch ý và cụm từ gắn vào từng ý.'),h('div',{class:'two'},[2,1].map(t=>h('div',{},FCS.filter(l=>l.task===t).slice(0,3).map(row)))),h('div',{class:'btns'},h('button',{class:'main',onclick:()=>go('forecast')},'Xem cả 30 đề')))),
  h('section',{class:'band'},h('div',{class:'in two'},[1,2].map(t=>h('div',{},h('h2',{},t===1?'Task 1: tả hình':'Task 2: lập luận'),LABS.filter(l=>l.task===t).map(row))))),
  h('section',{class:'band alt'},h('div',{class:'in'},h('h2',{},'Câu dùng cho mọi đề'),h('p',{class:'mut'},'Mỗi bộ khoảng 10 phút. Lúc viết bài, bạn mở lại được các câu này ngay cạnh khung viết.'),h('div',{class:'two'},[1,2].map(t=>h('div',{},h('h3',{},'Task '+t),SETS.filter(l=>l.task===t).map(row)))))),
  h('section',{class:'band foot'},h('div',{class:'in'},h('p',{class:'save'},saveMsg),h('p',{},'Đề và cụm từ lấy từ bộ IELTS Writing 2025–2026 của The Forum Center. Đề dự đoán, số lần đã ra và cụm từ lấy từ bộ dự đoán 21–31/12/2026 của thầy Ngọc Bách. Câu hỏi, ví dụ, bài tham khảo và phần giải thích được soạn mới.')))].filter(Boolean)};
const labView=l=>{const cur=stepsOf(l).find(s=>!done(l.id,s[0]));return h('section',{class:'band'},h('div',{class:'in split'},
  h('div',{},h('a',{href:l.fc?'#forecast':'#home',class:'back'},l.fc?'Tất cả đề dự đoán':'Tất cả bài'),h('h1',{class:'dark'},l.name),h('p',{class:'mut'},l.set?`Dùng cho Task ${l.task}`:`Task ${l.task} · ${l.type} · ${l.level}`),l.set?[h('p',{class:'prompt'},l.desc),h('div',{class:'mini'},labPh(l).map(p=>h('div',{},pic(p),h('b',{},p.en),h('small',{},p.vi))))]:[l.vi&&h('p',{class:'mut'},l.vi),h('p',{class:'prompt'},l.prompt),figure(l),l.note&&h('p',{class:'mut kit'},l.note),h('p',{class:'kit'},'Câu dùng kèm: ',kit(l).flatMap((s,i)=>[i?', ':'',h('a',{href:'#lab-'+s.id},s.name)]))]),
  h('div',{class:'steps'},stepsOf(l).map(s=>{const ok=done(l.id,s[0]);return h('button',{class:'step'+(ok?' ok':'')+(s===cur?' cur':''),onclick:()=>openStep(l,s[0])},h('span',{},h('b',{},s[1]),h('small',{},s[2])),h('em',{},ok?'Làm lại':s===cur?'Vào học':'Mở'))}))))};
const review=()=>{const seenI=FCS.filter(l=>D['srs_idea_'+l.id]),dueI=seenI.filter(l=>D['srs_idea_'+l.id].due<=today()),flash=a=>startSess({lab:null,step:'flash',q:mix(a).slice(0,10).map(l=>({k:'flash',l:l.id}))}),d=due(),seen=Object.values(PH).filter(p=>D['srs_'+p.id]),t=today(),cnt=[...Array(7)].map((_,i)=>seen.filter(p=>{const x=D['srs_'+p.id].due;return i?x===t+i:x<=t}).length),max=Math.max(1,...cnt);
 const start=a=>startSess({lab:null,step:'review',q:mix(a).slice(0,20).map(p=>({k:'type',p:p.id}))});
 return h('section',{class:'band'},h('div',{class:'in split'},h('div',{},h('h1',{class:'dark'},d.length?`${d.length} cụm đến hạn ôn`:seen.length?'Hôm nay không còn cụm đến hạn':'Chưa có cụm nào để ôn'),
  h('p',{},seen.length?'Cụm nhớ đúng sẽ giãn ra sau 1, 3, 7, 14 rồi 30 ngày. Cụm sai quay lại ngay.':'Học bước Cụm từ của một bài bất kỳ, các cụm đó sẽ tự xuất hiện ở đây vào ngày hôm sau.'),
  h('div',{class:'btns'},d.length?h('button',{class:'main',onclick:()=>start(d)},'Ôn '+Math.min(20,d.length)+' cụm'):seen.length?h('button',{class:'main',onclick:()=>start(seen)},'Luyện thêm'):h('button',{class:'main',onclick:()=>startStep(LABS[0],'ph')},'Học cụm từ bài 1')),
  h('div',{class:'ideas'},h('h2',{},dueI.length?`${dueI.length} đề cần nhẩm lại ý`:'Nhẩm lại ý'),h('p',{class:'mut'},seenI.length?'Nhìn đề, nhẩm mạch ý trong một phút, rồi mở ra so.':'Làm xong bước Nhớ lại của một đề dự đoán, đề đó sẽ hiện ở đây.'),seenI.length?h('div',{class:'btns'},h('button',{class:dueI.length?'main':'soft',onclick:()=>flash(dueI.length?dueI:seenI)},`Nhẩm ${Math.min(10,(dueI.length?dueI:seenI).length)} đề`)):null)),
  h('div',{},h('h2',{},'Lịch ôn 7 ngày tới'),cnt.map((c,i)=>h('div',{class:'day'},h('span',{},i===0?'Hôm nay':i===1?'Ngày mai':new Date(Date.now()+i*864e5).toLocaleDateString('vi-VN',{weekday:'long'})),h('i',{},h('u',{style:`width:${c/max*100}%`})),h('b',{},String(c)))))))};
const bank=()=>{const list=h('div',{class:'bank'}),inp=h('input',{id:'find',type:'search',placeholder:'Tìm tiếng Anh hoặc tiếng Việt','aria-label':'Tìm cụm từ'});
 const og=(t,a)=>h('optgroup',{label:t},a.map(l=>h('option',{value:l.id},l.name))),pickSet=h('select',{id:'group','aria-label':'Lọc theo bài'},h('option',{value:''},'Tất cả'),og('Câu dùng cho mọi đề',SETS),og('Đề dự đoán 21–31/12/2026',FCS),og('Bài Task 1',LABS.filter(l=>l.task===1)),og('Bài Task 2',LABS.filter(l=>l.task===2)));
 const draw=()=>{const f=inp.value.trim().toLowerCase(),a=Object.values(PH).filter(p=>(!pickSet.value||p.lab===pickSet.value)&&(p.en+' '+p.vi).toLowerCase().includes(f));list.replaceChildren(...(a.length?a.map(p=>{const b=D['srs_'+p.id]?.b;return h('div',{class:'bk'},pic(p),h('div',{},h('b',{},p.en),h('span',{},p.vi)),h('p',{},p.gap.replace('___',p.en)),h('small',{},b==null?'Chưa học':b>=3?'Nhớ lâu':'Đang học'),hear(p.en))}):[h('p',{},'Không tìm thấy cụm nào.')]))};
 inp.oninput=pickSet.onchange=draw;draw();return h('section',{class:'band'},h('div',{class:'in'},h('h1',{class:'dark'},'Kho cụm từ'),h('div',{class:'flt'},inp,pickSet),list))};

// ---- Phiên học: mỗi màn hình một việc, sai thì gặp lại ở cuối ----
let sess=null;
const startSess=s=>{sess={ok:0,n:0,total:s.q.length,...s};renderSess()};
const NX=/^(Vì sao|Ví dụ|Kết quả|Nếu không)/;
const nodes=l=>l.e.flatMap((p,pi)=>p[1].map((n,ni)=>({l:l.id,pi,ni,tag:n[0],vi:n[1],en:n[2]})));
const fcQ=(l,s)=>{const N=nodes(l),last=l.e.length-1;
 if(s==='build')return l.e.map((p,i)=>({k:'cloze',l:l.id,i})).filter(x=>l.e[x.i][1].some(n=>marked(n[2]).length));
 if(s==='recall')return l.e.map((_,i)=>({k:'recall',l:l.id,i})).filter(x=>l.task===1?x.i>0:x.i<last);
 const pick=l.task===1?[...mix(N.filter(n=>n.pi===1)).slice(0,1),...[2,3].flatMap(i=>mix(N.filter(n=>n.pi===i)).slice(0,2))].map(n=>({k:'sort',l:l.id,pi:n.pi,ni:n.ni})):mix(N.filter(n=>n.pi>0&&n.pi<last&&n.ni>0&&NX.test(n.tag))).slice(0,4).map(n=>({k:'link',l:l.id,pi:n.pi,ni:n.ni}));
 return [{k:'think',l:l.id},{k:'mc',l:l.id,i:0},...mix(pick)]};
const ideaMap=(l,en=true)=>h('div',{class:'chain'},l.e.map(p=>h('section',{},h('h3',{},p[0]),h('ol',{},p[1].map(n=>h('li',{},h('small',{},n[0]),h('b',{},n[1]),en&&h('p',{lang:'en'},rich(n[2]))))))));
const startStep=(l,s)=>{const q=l.fc&&s!=='ph'?fcQ(l,s):s==='read'?l.read.map((_,i)=>({k:'mc',l:l.id,i})):s==='ph'?(()=>{const a=labPh(l).map(p=>p.id),m=Math.floor(a.length/2);return [a.slice(0,m),a.slice(m)].flatMap(g=>[{k:'intro',l:l.id,g},...mix(g).map(p=>({k:'pick',p})),...mix(g).map(p=>({k:'type',p,ez:1}))])})():s==='fr'&&l.set?l.order.map((_,i)=>({k:'order',l:l.id,i})):s==='fr'?[{k:'order',l:l.id,i:0},{k:'mc',l:l.id,i:-1},{k:'order',l:l.id,i:1}]:l.fix.map((_,i)=>({k:'fix',l:l.id,i}));startSess({lab:l.id,step:s,q})};
const norm=s=>s.toLowerCase().replace(/[’‘`]/g,"'").replace(/fibers/g,'fibres').replace(/leveled/g,'levelled').replace(/[-\s]+/g,' ').replace(/[.,]$/,'').trim();
const dist=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
let onKey=null;
const renderSess=()=>{onKey=null;document.body.classList.add('focus');scrollTo(0,0);
 const x=sess.q[0];if(!x)return finish();
 const l=x.l&&lab(x.l),left=sess.q.length,pct=Math.max(0,(sess.total-left)/sess.total*100);
 const body=h('div',{class:'ex'}),msg=h('div',{class:'msg','aria-live':'polite'}),btn=h('button',{class:'main'},'Kiểm tra'),foot=h('div',{class:'bar'},h('div',{class:'in'},msg,h('div',{class:'acts'},btn)));
 const adv=(ok,count=true)=>{sess.q.shift();if(count&&!x.r){sess.n++;if(ok)sess.ok++}if(!ok)sess.q.push({...x,r:1});sess.total=Math.max(sess.total,sess.q.length);renderSess()};
 const result=(ok,title,why)=>{foot.classList.add(ok?'good':'bad');msg.replaceChildren(h('b',{},title));if(why){const w=h('div',{class:'why'},[why].flat());body.append(w);w.scrollIntoView({block:'nearest'})}btn.textContent='Tiếp tục';btn.disabled=false;btn.onclick=()=>adv(ok);onKey=e=>{if(e.key==='Enter'){e.preventDefault();btn.click()}};setTimeout(()=>btn.focus({preventScroll:true}))};
 if(x.k==='mc'){const m=x.i<0?l.pick:l.read[x.i];let sel=null;btn.disabled=true;
  const opts=mix(m.o).map((o,i)=>h('button',{class:'opt',type:'button','aria-pressed':'false',onclick:e=>{sel=o;opts.forEach(b=>b.setAttribute('aria-pressed',b===e.currentTarget));btn.disabled=false}},h('kbd',{},String(i+1)),h('span',{},o)));
  body.append(h('h1',{class:'dark'},m.q),...opts);
  btn.onclick=()=>{const ok=sel===m.o[0];opts.forEach(b=>{b.disabled=true;const t=b.lastChild.textContent;if(t===m.o[0])b.classList.add('right');else if(t===sel)b.classList.add('wrong')});const X=(x.i<0?MORE[l.id].pick:MORE[l.id].read[x.i]);result(ok,ok?'Đúng':'Chưa đúng',[h('p',{},h('b',{},'Vì sao: '),m.why),h('ul',{},m.o.slice(1).map((o,i)=>h('li',{},h('q',{},o),h('span',{},X.x[i])))),h('p',{class:'eg'},h('small',{},'Viết vào bài'),X.e)])};
  onKey=e=>{const k=+e.key;if(k>=1&&k<=opts.length)opts[k-1].click();else if(e.key==='Enter'&&sel&&e.target.tagName!=='BUTTON'){e.preventDefault();btn.click()}}}
 if(x.k==='intro'){body.append(h('h1',{class:'dark'},`Xem ${x.g.length} cụm này trước`),h('p',{class:'mut'},'Nhìn hình và đọc to câu ví dụ. Sau đó bạn sẽ chọn đáp án, rồi mới tự gõ.'),h('div',{class:'cards'},x.g.map(i=>PH[i]).map(p=>h('div',{class:'card'},pic(p),h('b',{},p.en),h('span',{},p.vi),h('p',{},p.gap.replace('___',p.en)),hear(p.en)))));btn.textContent='Nhớ rồi, bắt đầu';btn.onclick=()=>adv(true,false)}
 if(x.k==='pick'){const p=PH[x.p];let sel=null;btn.disabled=true;const opts=mix([p,...mix(labPh(lab(p.lab)).filter(q=>q!==p)).slice(0,3)]).map((o,i)=>h('button',{class:'opt',type:'button','aria-pressed':'false',onclick:e=>{sel=o;opts.forEach(b=>b.setAttribute('aria-pressed',b===e.currentTarget));btn.disabled=false}},h('kbd',{},String(i+1)),h('span',{},o.en)));
  body.append(h('h1',{class:'dark'},'Hình này là cụm nào?'),h('div',{class:'pt'},pic(p),h('div',{class:'ex'},h('p',{class:'mean'},p.vi),...opts)));
  btn.onclick=()=>{const ok=sel===p;opts.forEach(b=>{b.disabled=true;const t=b.lastChild.textContent;if(t===p.en)b.classList.add('right');else if(t===sel.en)b.classList.add('wrong')});say(p.en);result(ok,ok?'Đúng':'Chưa đúng',[ok?'':h('p',{},h('q',{},sel.en),' nghĩa là '+sel.vi+'.'),h('p',{},h('b',{},'Cách dùng: '),p.use),h('p',{class:'eg'},h('small',{},'Ví dụ'),p.gap.replace('___',p.en))])};
  onKey=e=>{const k=+e.key;if(k>=1&&k<=opts.length)opts[k-1].click();else if(e.key==='Enter'&&sel&&e.target.tagName!=='BUTTON'){e.preventDefault();btn.click()}}}
 if(x.k==='type'){const p=PH[x.p];let hint=false;const inp=h('input',{id:'ans',autocomplete:'off',autocapitalize:'off',spellcheck:'false','aria-label':'Gõ cụm từ tiếng Anh',placeholder:'Gõ cụm từ tiếng Anh'}),[a,b]=p.gap.split('___'),slot=h('span',{class:'slot'},x.ez?skel(p.en):'\u2003\u2003\u2003\u2003'),hb=h('button',{type:'button',class:'soft'},'Gợi ý');
  hb.onclick=()=>{hint=true;slot.replaceChildren(...(x.ez?half(p.en):skel(p.en)));hb.disabled=true;inp.focus()};
  body.append(h('h1',{class:'dark'},'Gõ cụm tiếng Anh cho hình này'),h('div',{class:'pt'},pic(p),h('div',{class:'ex'},h('p',{class:'mean'},p.vi),h('p',{class:'gap'},a,slot,b),inp)));foot.querySelector('.acts').prepend(hb);btn.disabled=true;inp.oninput=()=>btn.disabled=!inp.value.trim();
  const check=()=>{const v=norm(inp.value),t=norm(p.en),ok=v===t;inp.disabled=true;hb.remove();slot.textContent=p.en;slot.classList.add(ok?'filled':'miss');grade(p.id,ok,hint||x.r);result(ok,ok?(hint?'Đúng, có gợi ý':'Đúng'):dist(v,t)<=2?'Gần đúng, kiểm tra lại chính tả':'Chưa đúng',[ok?'':h('p',{},h('b',{},'Đáp án: '),p.en,'. Cụm này sẽ quay lại ở cuối phiên.'),h('p',{},h('b',{},'Cách dùng: '),p.use)]);say(a+p.en+b)};
  btn.onclick=check;onKey=e=>{if(e.key==='Enter'&&inp.value.trim()&&e.target===inp){e.preventDefault();check()}};setTimeout(()=>inp.focus({preventScroll:true}))}
 if(x.k==='order'){const [s,vi]=l.order[x.i],parts=s.split('|'),pool=mix(parts.map((t,i)=>({t,i})));if(pool.every((p,i)=>p.i===i))pool.reverse();let picked=[];const line=h('div',{class:'line','aria-label':'Câu đang ghép'}),bag=h('div',{class:'bag'});let locked=false;
  const draw=()=>{line.replaceChildren(...picked.map(p=>h('button',{type:'button',class:'chip',disabled:locked,onclick:()=>{picked=picked.filter(q=>q!==p);draw()}},p.t)));bag.replaceChildren(...pool.map(p=>h('button',{type:'button',class:'chip',disabled:locked||picked.includes(p),onclick:()=>{picked.push(p);draw()}},p.t)));btn.disabled=picked.length<parts.length};
  body.append(h('h1',{class:'dark'},'Ghép thành câu hoàn chỉnh'),h('p',{},vi),line,bag);draw();
  btn.onclick=()=>{const full=parts.join(' '),ok=picked.map(p=>p.t).join(' ')===full;locked=true;draw();result(ok,ok?'Đúng':'Chưa đúng',[ok?'':h('p',{class:'eg'},h('small',{},'Câu đúng'),full),h('p',{},h('b',{},'Vì sao: '),MORE[l.id].order[x.i])]);say(full)}}
 if(x.k==='fix'){const [weak,tip,good,why]=l.fix[x.i],ta=h('textarea',{id:'fixed',rows:3,lang:'en',spellcheck:'false','aria-label':'Câu viết lại của bạn',placeholder:'Viết lại câu này'});
  body.append(h('h1',{class:'dark'},'Viết lại cho tốt hơn'),h('p',{class:'weak'},weak),h('p',{class:'mut'},'Gợi ý: '+tip),ta);btn.textContent='So với bản tốt hơn';btn.disabled=true;ta.oninput=()=>btn.disabled=ta.value.trim().split(/\s+/).length<3;
  btn.onclick=()=>{ta.readOnly=true;body.append(h('div',{class:'better'},h('small',{},'Một bản tốt hơn'),h('p',{},good),h('p',{},h('b',{},'Vì sao: '),why),h('p',{},MORE[l.id].fix[x.i])));msg.replaceChildren(h('b',{},'Bạn đã sửa được lỗi chính chưa?'));const no=h('button',{class:'soft',onclick:()=>adv(false)},'Chưa, làm lại');foot.querySelector('.acts').prepend(no);btn.textContent='Rồi';btn.onclick=()=>adv(true);body.lastChild.scrollIntoView({block:'nearest'})};setTimeout(()=>ta.focus({preventScroll:true}))}
 const choose=(opts,right,done)=>{let sel=null;btn.disabled=true;const bs=opts.map((o,i)=>h('button',{class:'opt',type:'button','aria-pressed':'false',onclick:e=>{sel=o;bs.forEach(b=>b.setAttribute('aria-pressed',b===e.currentTarget));btn.disabled=false}},h('kbd',{},String(i+1)),h('span',{},o)));
  btn.onclick=()=>{bs.forEach((b,i)=>{b.disabled=true;if(opts[i]===right)b.classList.add('right');else if(opts[i]===sel)b.classList.add('wrong')});done(sel===right)};
  onKey=e=>{const k=+e.key;if(k>=1&&k<=bs.length)bs[k-1].click();else if(e.key==='Enter'&&sel&&e.target.tagName!=='BUTTON'){e.preventDefault();btn.click()}};return bs};
 const rate=(q,no,yes,cb)=>{msg.replaceChildren(h('b',{},q));foot.querySelector('.acts').prepend(h('button',{class:'soft',onclick:()=>cb(false)},no));btn.textContent=yes;btn.disabled=false;btn.onclick=()=>cb(true)};
 if(x.k==='think'){const ta=h('textarea',{id:'think',rows:4,'aria-label':'Ý của bạn',placeholder:l.task===2?'Lập trường của mình, ý 1, ý 2, một ví dụ':'Overview nói gì, chia hai đoạn thế nào'});
  body.append(h('h1',{class:'dark'},'Bạn sẽ viết những ý nào?'),h('p',{class:'mut'},'Gõ vài từ khóa, tiếng Việt cũng được. Tự nghĩ trước thì lúc xem mạch ý sẽ dễ nhớ hơn.'),ta);btn.textContent='Xem mạch ý';
  btn.onclick=()=>{const my=ta.value.trim();if(my){ref.append(h('div',{class:'mine'},h('small',{},'Ý của bạn'),h('p',{},my)));ta.remove()}else ta.readOnly=true;const c=ideaMap(l);body.append(h('h2',{},'Mạch ý của bài'),c);msg.replaceChildren(h('b',{},'Bạn đã có ý nào, còn thiếu ý nào?'));btn.textContent='Tiếp tục';btn.onclick=()=>adv(true,false);body.querySelector('h2').scrollIntoView({block:'start'})}}
 if(x.k==='link'){const P=l.e[x.pi][1],cur=P[x.ni-1],nxt=P[x.ni],oth=nodes(l).filter(n=>n.pi!==x.pi&&n.pi>0&&n.pi<l.e.length-1),near=mix(oth.filter(n=>NX.test(n.tag))),bad=[...near,...mix(oth.filter(n=>!near.includes(n)))].slice(0,2).map(n=>n.vi);
  const bs=choose(mix([nxt[1],...bad]),nxt[1],ok=>result(ok,ok?'Đúng':'Chưa đúng',[h('p',{},h('b',{},nxt[0].replace(/ \d$/,'')+': '),'phần này phát triển ý ngay trước nó. Hai lựa chọn kia thuộc đoạn khác.'),h('p',{class:'eg'},h('small',{},'Viết vào bài'),rich(cur[2]+' '+nxt[2]))]));
  body.append(h('h1',{class:'dark'},'Câu nào nối tiếp ý này?'),h('p',{class:'idea'},h('small',{},l.e[x.pi][0]),cur[1]),...bs)}
 if(x.k==='sort'){const n=l.e[x.pi][1][x.ni],T=l.e.slice(1).map(p=>p[0]),bs=choose(T,l.e[x.pi][0],ok=>result(ok,ok?'Đúng':'Chưa đúng',[h('p',{},x.pi===1?'Overview chỉ nêu nét lớn nhìn thấy ngay, chưa đi vào số lẻ.':'Chi tiết này cùng nhóm với các ý khác trong '+l.e[x.pi][0]+'.'),h('p',{class:'eg'},h('small',{},'Viết vào bài'),rich(n[2]))]));
  body.append(h('h1',{class:'dark'},'Ý này nên nằm ở đoạn nào?'),h('p',{class:'idea'},n[1]),...bs)}
 if(x.k==='cloze'){const [name,P]=l.e[x.i],ins=[];
  body.append(h('h1',{class:'dark'},'Điền cụm vào đoạn'),h('p',{class:'mut'},name+'. Dòng nhỏ là ý tiếng Việt, chữ cái đầu của cụm nằm dưới ô.'),...P.map(n=>h('div',{class:'cz'},h('small',{},n[1]),h('p',{lang:'en'},n[2].split(/[{}]/).map((s,i)=>{if(i%2===0)return s;const inp=h('input',{class:'cl',autocomplete:'off',autocapitalize:'off',spellcheck:'false','aria-label':'Cụm còn thiếu, '+s.split(' ').length+' từ',style:`width:${Math.max(6,s.length*.62+2.2)}em`});const hint=h('i',{},s.replace(/([A-Za-z])([A-Za-z]*)/g,(m,f,r)=>f+'·'.repeat(r.length)));ins.push([inp,s,hint]);return h('span',{class:'cw'},inp,hint)})))));
  btn.disabled=true;ins.forEach(([i])=>i.oninput=()=>btn.disabled=ins.some(([j])=>!j.value.trim()));
  const check=()=>{let good=0;ins.forEach(([i,s,hint])=>{const ok=norm(i.value)===norm(s),p=labPh(l).find(p=>norm(p.en)===norm(s));i.readOnly=true;i.classList.add(ok?'yes':'no');hint.textContent=ok?'':s;hint.className=ok?'':'fixed';if(ok)good++;if(p)grade(p.id,ok,true)});const ok=good===ins.length;result(ok,ok?'Đúng hết':`Đúng ${good}/${ins.length} cụm`,ok?null:[h('p',{},'Cụm đúng hiện màu đỏ dưới ô sai. Đọc to cả câu một lần, đoạn này sẽ quay lại ở cuối phiên.')])};
  btn.onclick=check;onKey=e=>{if(e.key!=='Enter'||!e.target.classList?.contains('cl'))return;e.preventDefault();const em=ins.find(([j])=>!j.value.trim());em?em[0].focus():check()};setTimeout(()=>ins[0][0].focus({preventScroll:true}))}
 if(x.k==='recall'){const [name,P]=l.e[x.i],ks=P.flatMap(n=>marked(n[2])),ta=h('textarea',{id:'recall',rows:7,lang:'en',spellcheck:'false','aria-label':'Đoạn văn của bạn',placeholder:'Viết đoạn này bằng tiếng Anh. Không gõ thì nói to cũng được.'}),hb=ks.length?h('button',{class:'soft',type:'button',onclick:()=>{hb.remove();hs.hidden=false}},'Gợi ý cụm'):null,hs=h('p',{class:'hs',hidden:true},ks.map(k=>h('span',{},skel(k))));
  body.append(h('h1',{class:'dark'},'Viết lại '+name),h('ol',{class:'cue'},P.map(n=>h('li',{},h('small',{},n[0]),n[1]))),hs,ta);if(hb)foot.querySelector('.acts').prepend(hb);btn.textContent='So với bản tham khảo';
  btn.onclick=()=>{hb?.remove();ta.readOnly=true;const low=norm(ta.value),typed=words(ta.value)>0;body.append(h('div',{class:'better'},h('small',{},'Bản tham khảo'),h('p',{class:'ref1',lang:'en'},rich(P.map(n=>n[2]).join(' '))),typed&&ks.length?h('ul',{class:'ck'},ks.map(k=>{const ok=low.includes(norm(k));return h('li',{class:ok?'y':'n'},h('b',{},ok?'Có':'Thiếu'),h('span',{},k))})):null));
   rate('Bạn nhớ đủ các ý chưa? Không cần giống từng chữ.','Chưa, làm lại','Đủ ý',ok=>adv(ok));body.lastChild.scrollIntoView({block:'nearest'})};setTimeout(()=>ta.focus({preventScroll:true}))}
 if(x.k==='flash'){body.append(h('h1',{class:'dark'},'Nhẩm mạch ý trong một phút'),h('p',{},l.task===2?'Lập trường của bạn là gì? Mỗi đoạn thân có ý nào, ví dụ nào?':'Overview nói gì? Mỗi đoạn thân gom chi tiết nào?'));btn.textContent='Xem mạch ý';
  btn.onclick=()=>{body.append(ideaMap(l));rate('Bạn nhớ được mạch ý không?','Quên nhiều','Nhớ đủ',ok=>{grade('idea_'+l.id,ok,x.r);adv(ok)})}}
 const showFig=l&&!l.set&&x.k!=='intro'&&(l.fc?x.k!=='link'&&!(l.task===2&&['cloze','recall'].includes(x.k)):sess.step==='read'||x.i<0);
 const ref=showFig&&h('div',{class:'ref'+(l.fc?' stick':'')},h('p',{class:'prompt'},l.prompt),figure(l));
 app.replaceChildren(h('div',{class:'top'},h('button',{class:'x',onclick:exit,'aria-label':'Thoát phiên học'},'Thoát'),h('div',{class:'prog',role:'progressbar','aria-valuenow':Math.round(pct),'aria-valuemin':0,'aria-valuemax':100,'aria-label':'Tiến độ phiên học'},h('i',{style:`width:${pct}%`})),h('span',{},'Còn '+left)),h('div',{class:'stage'+(ref?' withref':'')},ref,body),foot)};
const exit=()=>{const l=sess?.lab;sess=null;go(l?'lab-'+l:'review')};
const finish=()=>{const s=sess;if(s.lab)put('step_'+s.lab+'_'+s.step,{ok:s.ok,n:s.n});if(s.step==='recall'&&!D['srs_idea_'+s.lab])grade('idea_'+s.lab,true);sess=null;const l=s.lab&&lab(s.lab),nx=l&&stepsOf(l)[stepsOf(l).findIndex(a=>a[0]===s.step)+1];
 const head=s.step==='fix'?`Bạn đã sửa xong ${s.n} câu`:s.step==='recall'?`Nhớ đủ ý ${s.ok}/${s.n} đoạn ngay lần đầu`:s.step==='flash'?`Nhớ ${s.ok}/${s.n} đề`:s.step==='idea'?'Bạn đã nắm mạch ý':`Đúng ngay lần đầu ${s.ok}/${s.n}`;
 app.replaceChildren(h('div',{class:'end'},h('h1',{},head),h('p',{},s.step==='ph'?'Các cụm này sẽ quay lại trong mục Ôn tập từ ngày mai.':s.step==='recall'?'Từ ngày mai, đề này hiện trong mục Ôn tập để bạn nhẩm lại ý.':s.step==='flash'?'Đề nhớ đủ được giãn lịch, đề quên sẽ gặp lại sớm.':s.step==='review'?'Cụm đúng được giãn lịch, cụm sai sẽ gặp lại sớm.':'Câu nào sai bạn đã làm lại cho đến khi đúng.'),h('div',{class:'btns'},nx&&h('button',{class:'hi',onclick:()=>openStep(l,nx[0])},'Tiếp: '+nx[1].toLowerCase()),h('button',{class:nx?'ghost':'hi',onclick:()=>{document.body.classList.remove('focus');go(l?'lab-'+l.id:'home')}},l?'Về bài học':'Về trang chủ'))))};

// ---- Viết bài ----
let tick=null,liveTa=null;
const words=t=>t.split(/\s+/).filter(w=>/[A-Za-z0-9]/.test(w)).length;
const write=l=>{const id='essay_'+l.id,sv=D[id]||{},min=l.task===1?150:250,lim=(l.task===1?20:40)*60;let sec=sv.sec||0,run=false;
 const ta=h('textarea',{id:'essay-'+l.id,lang:'en',spellcheck:'false','aria-label':'Bài viết',placeholder:'Bắt đầu gõ, đồng hồ sẽ tự chạy.'});ta.value=sv.t||'';liveTa={id,ta,dirty:false};
 const wc=h('span',{class:'wc'}),clock=h('button',{class:'clock',type:'button'}),out=h('div',{class:'out'}),s2=h('span',{class:'save'},saveMsg);
 const show=()=>{const r=lim-sec,a=Math.abs(r);clock.replaceChildren(h('b',{},(r<0?'+':'')+String(Math.floor(a/60)).padStart(2,'0')+':'+String(a%60).padStart(2,'0')),h('small',{},r<0?'quá giờ':run?'Tạm dừng':'Chạy'));clock.classList.toggle('over',r<0);const n=words(ta.value);wc.replaceChildren(h('b',{},String(n)),` / ${min} từ`);wc.classList.toggle('ok',n>=min)};
 const save=()=>{liveTa.dirty=true;put(id,{...D[id],t:ta.value,sec},1500)};
 clearInterval(tick);tick=setInterval(()=>{if(run){sec++;show();if(sec%15===0)save()}},1000);
 clock.onclick=()=>{run=!run;show();if(!run)save()};ta.oninput=()=>{if(!run&&sec<lim)run=true;show();save()};
 const grow=()=>{};
 const submit=()=>{run=false;const t=ta.value,low=norm(t),n=words(t),para=t.split(/\n+/).filter(p=>p.trim()).length,used=[l,...kit(l)].flatMap(labPh).filter(p=>low.includes(norm(p.en).replace(/^be /,'')));
  const ck=l.task===1?[[n>=min,`Đủ ${min} từ`,`${n} từ`],[/\boverall\b/i.test(t),'Có câu overview','Tìm từ “overall”'],[para>=3,'Chia ít nhất 3 đoạn',`${para} đoạn`]]:[[n>=min,`Đủ ${min} từ`,`${n} từ`],[/\b(I (partly |strongly |completely |firmly )?(believe|agree|disagree|think|consider|support|would argue)|in my (view|opinion)|my view)\b/i.test(t),'Có câu nêu lập trường','Tìm “I believe”, “in my view”…'],[para>=4,'Chia ít nhất 4 đoạn',`${para} đoạn`],[/\b(in conclusion|to conclude|overall|to sum up)\b/i.test(t),'Có câu kết bài','Tìm “in conclusion”…']];
  ck.push([used.length>=3,'Dùng ít nhất 3 cụm đã học',used.length?used.map(p=>p.en).join(', '):'Chưa dùng cụm nào']);
  if(['line','bar','pie','table','mixed'].includes(l.chart))ck.push([/\d/.test(t),'Có số liệu','Tìm chữ số trong bài']);
  put(id,{...D[id],t,sec});if(n>=min)put('step_'+l.id+'_write',{n});
  const tk=D[id].ck||{},cp=h('button',{class:'main',type:'button',onclick:async()=>{const m=`Chấm giúp tôi bài IELTS Writing Task ${l.task} này theo 4 tiêu chí, chỉ ra 3 lỗi quan trọng nhất và cách sửa.\n\nĐề: ${l.prompt}\n\nBài viết (${n} từ, ${Math.ceil(sec/60)} phút):\n${ta.value}`;try{await navigator.clipboard.writeText(m);cp.textContent='Đã copy, dán vào chat với Claude'}catch{ta.focus();ta.select();cp.textContent='Không copy được, hãy copy tay phần đang bôi đen'}}},'Copy bài để nhờ Claude chấm');
  out.replaceChildren(h('h2',{},n>=min?'Đối chiếu bài của bạn':`Còn thiếu ${min-n} từ để tính là xong`),h('div',{class:'two'},h('div',{},h('h3',{},'Máy kiểm tra được'),h('ul',{class:'ck'},ck.map(([ok,a,b])=>h('li',{class:ok?'y':'n'},h('b',{},ok?'Đạt':'Chưa'),h('span',{},a,h('small',{},b))))),h('h3',{},'Bạn tự soát'),CRIT[l.task].map(([a,b],i)=>{const c=h('input',{type:'checkbox',id:`ck-${l.id}-${i}`});c.checked=!!tk[i];c.onchange=()=>put(id,{...D[id],ck:{...D[id].ck,[i]:c.checked}});return h('label',{class:'self'},c,h('span',{},h('b',{},a),h('small',{},b)))})),h('div',{},h('h3',{},'Dàn ý tham khảo'),h('ol',{class:'ol'},l.outline.map(o=>h('li',{},o))),l.fc&&h('details',{class:'tbl'},h('summary',{},'Xem bài tham khảo'),l.e.map(p=>h('p',{lang:'en'},rich(p[1].map(n=>n[2]).join(' '))))),h('p',{class:'mut'},l.fc?`Bài mẫu của thầy Ngọc Bách ở trang ${l.page} trong file PDF dự đoán.`:`Bài mẫu đầy đủ ở trang ${l.page} trong file PDF của bạn.`),cp)));show();out.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};
 const v=h('section',{class:'band wr'},h('div',{class:'in'},h('div',{class:'wh'},h('a',{href:'#lab-'+l.id,class:'back'},l.name),h('span',{class:'mut'},`Task ${l.task}`),clock),h('div',{class:'split'},h('div',{class:'left'},h('p',{class:'prompt'},l.prompt),l.task===1&&h('p',{class:'mut'},'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.'),figure(l),h('details',{class:'tbl'},h('summary',{},'Bí thì mở: cụm từ và khung câu'),h('p',{},h('b',{},'Cụm của bài: '),labPh(l).map(p=>p.en).join(' · ')),l.fc?l.outline.map(o=>h('p',{},o)):l.order.map(o=>h('p',{},o[0].replaceAll('|',' ')))),kit(l).map(s=>h('details',{class:'tbl kd'},h('summary',{},s.name),h('ul',{},labPh(s).map(p=>h('li',{},h('b',{},p.en),' ',h('small',{},p.vi)))),s.order.map(o=>h('p',{},o[0].replaceAll('|',' ')))))),h('div',{class:'ed'},ta,h('div',{class:'eb'},wc,s2,h('button',{class:'main',type:'button',onclick:submit},'Đối chiếu bài')))),out));
 show();return v};

// ---- Điều hướng ----
const route=()=>{sess=null;onKey=null;liveTa=null;clearInterval(tick);document.body.classList.remove('focus');obs.disconnect();const r=location.hash.slice(1)||'home',[a]=r.split('-'),l=lab(r.slice(a.length+1));
 const v=a==='lab'&&l?labView(l):a==='write'&&l?write(l):a==='review'?review():a==='bank'?bank():a==='forecast'?forecast():home();app.replaceChildren(...[v].flat());
 document.querySelectorAll('nav a').forEach(n=>{const on=n.hash==='#'+(['review','bank','forecast'].includes(a)?a:l?.fc?'forecast':'home');on?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current')});scrollTo(0,0)};
addEventListener('hashchange',route);addEventListener('keydown',e=>onKey&&!e.isComposing&&onKey(e));
const start=d=>{if(d?.sess?.q?.length){sess=d.sess;renderSess()}else route()};
window.claude?.hot?.snapshot?.(()=>({sess}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);

const here=()=>setSave(local()?'Đang lưu trên máy này':'Trình duyệt đang chặn lưu, tiến độ sẽ mất khi đóng trang');here();
(async()=>{if(!window.claude?.use)return;
 try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]),id=user&&await user.id();if(!db||!id)return;
  remote=db.collection('data/users/'+id);
  remote.onSnapshot(s=>{let ch=false;const seen=new Set;for(const d of s.docs){seen.add(d.id);const v=d.data();if(!D[d.id]||(v.at||0)>(D[d.id].at||0)){D[d.id]={...v};ch=true;if(liveTa?.id===d.id&&!liveTa.dirty)liveTa.ta.value=v.t||''}}
   if(!s.metadata?.fromCache&&!synced){synced=true;for(const k in D){const r=s.docs.find(d=>d.id===k);if(!seen.has(k)||(D[k].at||0)>(r.data().at||0))push(k)}setSave('Đã lưu vào tài khoản Claude')}
   local();if(ch&&!sess&&!liveTa&&!document.body.classList.contains('focus')&&document.activeElement?.id!=='find')route()},()=>{remote=null;here()})
 }catch{here()}})();
}
