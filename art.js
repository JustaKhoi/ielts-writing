// Hình minh họa cho từng cụm từ, khung 200 x 130. Không ghi tiếng Anh trong hình để khỏi lộ đáp án.
const ART=(()=>{
const I='#14162b',B='#2f6fe0',D='#2236c7',Y='#ffd92e',R='#e5484d',G='#00a886',O='#f47230',W='#fff',S='#f6c69b',L='#a9b8f2',N='#8a8fa8';
const r=(x,y,w,h,f,q=3,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${e}/>`;
const c=(x,y,a,f,e='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${e}/>`;
const p=(d,s=I,w=4,f='none')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
const f=(d,q)=>`<path d="${d}" fill="${q}"/>`;
const t=(x,y,s,z=16,q=I)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="700" text-anchor="middle" fill="${q}">${s}</text>`;
const g=(x,y,k,s,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`;
const man=(x,y,q=B,k=1)=>g(x,y,k,f('M-17 44V28q0-15 17-15t17 15v16z',q)+c(0,0,11,S)+f('M-12 0q-1-13 12-13t12 13q-4-7-12-7t-12 7z',I));
const arr=(x1,y1,x2,y2,q=I,w=4)=>{const a=Math.atan2(y2-y1,x2-x1),h=10,z=b=>`${x2-h*Math.cos(a+b)} ${y2-h*Math.sin(a+b)}`;return p(`M${x1} ${y1}L${x2} ${y2}M${z(.55)}L${x2} ${y2}L${z(-.55)}`,q,w)};
const coin=(x,y,a=9)=>c(x,y,a,Y,`stroke="${I}" stroke-width="2"`)+t(x,y+a*.45,'$',a*1.3);
const tick=(x,y,k=1,q=G)=>g(x,y,k,p('M-8 0l6 7L9-8',q,5));
const cross=(x,y,k=1)=>g(x,y,k,p('M-7-7L7 7M7-7L-7 7',R,5));
const scr=(x,y,w,h,s='')=>r(x,y,w,h,I,6)+r(x+5,y+5,w-10,h-10,W,2)+f(`M${x-10} ${y+h}h${w+20}l-6 8H${x-4}z`,N)+s;
const book=(x,y,q=R,k=1)=>g(x,y,k,r(-13,-17,26,34,q)+r(-8,-10,16,5,W,1)+r(-13,11,26,6,W,1));
const bot=(x,y,q=B,k=1,a=0)=>g(x,y,k,r(-4,-24,8,6,R,1)+f('M-4-18h8v5q7 4 7 10v23q0 3-3 3H-8q-3 0-3-3V-3q0-6 7-10z',q)+r(-11,3,22,9,W,0),a);
const gov=(x,y,k=1)=>g(x,y,k,f('M-34-8L0-28 34-8z',D)+r(-30,-8,60,5,I,0)+[-24,-9,6,21].map(a=>r(a-1,-3,7,26,L,0)).join('')+r(-34,23,68,7,I,0)+c(0,-15,4,Y));
const fire=(x,y,k=1)=>g(x,y,k,f('M0-18q14 12 11 24-3 11-11 11T-11 6q-1-9 5-13 2 5 5 5Q3-8 0-18z',O)+f('M0-2q7 7 5 12-2 5-5 5t-5-5q-1-5 5-12z',Y));
const drop=(x,y,k=1)=>g(x,y,k,f('M0-17q13 16 13 24a13 13 0 0 1-26 0q0-8 13-24z',B));
const sun=(x,y,k=1)=>g(x,y,k,[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a})" d="M0-17v-7" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`).join('')+c(0,0,12,Y,`stroke="${O}" stroke-width="3"`));
const atom=(x,y,k=1)=>g(x,y,k,[0,60,120].map(a=>`<ellipse rx="17" ry="7" transform="rotate(${a})" fill="none" stroke="${G}" stroke-width="3"/>`).join('')+c(0,0,4,I));
const bolt=(x,y,k=1)=>g(x,y,k,`<path d="M4-20L-11 4h9l-4 16L12-6H2z" fill="${Y}" stroke="${I}" stroke-width="2.5" stroke-linejoin="round"/>`);
const clock=(x,y,a=18)=>c(x,y,a,W,`stroke="${I}" stroke-width="4"`)+p(`M${x} ${y-a*.6}V${y}L${x+a*.45} ${y+a*.25}`,R,3.5);
const pie=(x,y,a,v,q,e)=>{const w=v/100*2*Math.PI,k=[x+a*Math.sin(w),y-a*Math.cos(w)];return c(x,y,a,L)+`<path d="M${x} ${y}V${y-a}A${a} ${a} 0 ${v>50?1:0} 1 ${k[0]} ${k[1]}z" fill="${q}" stroke="${W}" stroke-width="3" ${e||''}/>`};
const mill=(x,y,k=1)=>g(x,y,k,p('M0 0V48',I,5)+[20,140,260].map(a=>`<path transform="rotate(${a})" d="M-3 0L0-30 4 0z" fill="${W}" stroke="${I}" stroke-width="2"/>`).join('')+c(0,0,4,R));
const shirt=(x,y,k=1,q=O)=>g(x,y,k,`<path d="M-9-20q9 8 18 0l17 9-7 14-7-4v25h-24V-1l-7 4-7-14z" fill="${q}" stroke="${I}" stroke-width="2.5" stroke-linejoin="round"/>`);
const bin=(x,y,q)=>f(`M${x-24} ${y}h48l-5 42h-38z`,q)+r(x-27,y-5,54,8,I);
const doc=(x,y,w=52,h=70)=>r(x,y,w,h,W,3,`stroke="${I}" stroke-width="3"`);
const lines=(x,y,w,n,s=11)=>[...Array(n)].map((_,i)=>r(x,y+i*s,i%2?w*.7:w,4,L,2)).join('');
const mask=(x,y,k=1)=>g(x,y,k,f('M-18-17q18 7 36 0v16q0 19-18 23-18-4-18-23z',Y)+p('M-10-5q4-4 7 0M3-5q4-4 7 0M-8 5q8 9 16 0',I,3));
const ax=p('M26 12V112H188',I,4);
const tree=(x,y,k=1)=>g(x,y,k,r(-4,8,8,30,'#8b5a2b',1)+c(0,-8,20,G)+c(-14,4,13,G)+c(14,4,13,G));
const home=(x,y,k=1)=>g(x,y,k,r(-22,-8,44,38,O,1)+f('M-29-6L0-32 29-6z',R)+r(-7,8,14,22,I,1));
const church=f('M-24 24V-2L-8-14V24z',N)+r(-8,-22,16,46,B,0)+f('M-11-22L0-38 11-22z',R)+f('M8 24V-14L24-2V24z',N)+r(-4,8,8,16,I,1);
const gear=[0,45,90,135].map(a=>`<rect x="-6" y="-31" width="12" height="62" rx="2" fill="${N}" transform="rotate(${a})"/>`).join('')+c(0,0,23,N)+c(0,0,9,'#dfe6ff');
const bub=(x,y,w,h)=>r(x,y,w,h,W,10)+f(`M${x+10} ${y+h-6}L${x-8} ${y+h+16}L${x+32} ${y+h-2}z`,W);
const scale=d=>p(`M100 20V108M68 112H132M40 ${28+d}L160 ${28-d}`,I,5)+[[40,28+d],[160,28-d]].map(([x,y])=>p(`M${x} ${y}l-20 34h40z`,I,2.5)+f(`M${x-26} ${y+34}h52q-4 14-26 14t-26-14z`,D)).join('')+c(100,20,6,R);
const heart=(x,y,k=1,q=R)=>g(x,y,k,f('M0 10C-16-2-10-13-4-11q3 1 4 5 1-4 4-5c6-2 12 9-4 21z',q));
const wheel=(x,y,a=8)=>c(x,y,a,I)+c(x,y,a*.4,W);
const bus=(x,y,k=1,q=B)=>g(x,y,k,r(-36,-26,72,46,q,7)+[-30,-12,6].map(a=>r(a,-19,14,16,W,2)).join('')+r(23,-19,10,32,'#dfe6ff',2)+r(-36,4,56,4,Y,0)+wheel(-20,20)+wheel(16,20));
const car=(x,y,k=1,q=R)=>g(x,y,k,f('M-34 14V0q0-5 6-6l8-2 9-13q2-3 6-3h14q4 0 7 3l10 13 6 2q4 1 4 6v14z',q)+f('M-14-8l7-10h7v10zM4-8v-10h6l8 10z',W)+wheel(-18,14,7)+wheel(18,14,7));
const bike=(x,y,k=1)=>g(x,y,k,c(-18,8,13,'none',`stroke="${I}" stroke-width="4"`)+c(18,8,13,'none',`stroke="${I}" stroke-width="4"`)+p('M-18 8L-8-12H12L0 8H-18M0 8L-10-16M18 8L10-18h8',G,4)+p('M-16-17h12',I,4));
const walker=(x,y,k=1,q=O)=>g(x,y,k,c(2,-24,7,S)+p('M0-14L-2 4M-2 4L8 20M-2 4L-8 14-16 20',q,7)+p('M0-11L-11-2M0-11L10-1',S,4));
const ticket=(x,y,q=Y)=>r(x-20,y-6,40,12,q,2,`stroke="${I}" stroke-width="2"`)+p(`M${x+9} ${y-4}v8`,I,2);
const old=(x,y,q,k=1)=>man(x,y,q,k)+g(x,y,k,f('M-12 0q-1-13 12-13t12 13q-4-7-12-7t-12 7z','#f4f4f8')+p('M-9 1h7M2 1h7M-2 1h4',I,2)+c(-5.5,2,4,'none',`stroke="${I}" stroke-width="2"`)+c(5.500,2,4,'none',`stroke="${I}" stroke-width="2"`));
const cal=(x,y,w,h,a,b,n)=>r(x,y,w,h,W,5,`stroke="${I}" stroke-width="3"`)+r(x,y,w,12,R,4)+[...Array(a*b)].map((_,i)=>r(x+5+(i%a)*(w-8)/a,y+16+Math.floor(i/a)*(h-18)/b,(w-8)/a-3,(h-18)/b-3,i<n?B:L,1)).join('');
const shop=(x,y,k=1)=>g(x,y,k,r(-36,-16,72,56,W,2,`stroke="${I}" stroke-width="3"`)+[0,1,2,3].map(i=>f(`M${-42+i*21}-34h21v20q-10.500 12-21 0z`,i%2?W:R)).join('')+p('M-42-34H42',I,4)+r(-28,2,28,22,L)+r(8,2,20,38,D));
const box=(x,y,k=1)=>g(x,y,k,r(-20,-15,40,32,O,2,`stroke="${I}" stroke-width="2.5"`)+r(-5,-15,10,14,S,0));
const glass=(x,y,k=1)=>g(x,y,k,f('M-13-20h26l-4 40H-9z','#c3cdf5')+f('M-11.500-9h23L9 20H-9z',W)+p('M-13-20h26l-4 40H-9z',I,3));
const carton=(x,y,k=1)=>g(x,y,k,r(-22,-18,44,62,W,2,`stroke="${I}" stroke-width="3"`)+`<path d="M-22-18L-12-36h24l10 18z" fill="${B}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>`+r(-12,-46,24,10,B,1,`stroke="${I}" stroke-width="3"`)+r(-20,22,40,20,B,0)+glass(0,2,.6));
const fat=(x,y,k=1)=>g(x,y,k,`<path d="M0-20q15 18 15 27a15 15 0 0 1-30 0q0-9 15-27z" fill="${Y}" stroke="${I}" stroke-width="3"/>`+p('M-8 9q1 7 7 8',W,3.5));
const wifi=(x,y,k=1,q=G)=>g(x,y,k,p('M-22-14Q0-34 22-14M-13-4Q0-16 13-4',q,6)+c(0,6,5,q));
const face=(x,y,a,m,q=Y)=>g(x,y,a/20,c(0,0,19,q,`stroke="${I}" stroke-width="3"`)+c(-7,-5,3,I)+c(7,-5,3,I)+p(m>0?'M-9 5q9 10 18 0':m<0?'M-9 11q9-10 18 0':'M-8 8h16',I,3.5));
const cart=(x,y,k=1,q=I)=>g(x,y,k,p('M-20-14h8l6 20h20l5-14H-9',q,4)+c(-4,13,3.5,q)+c(12,13,3.5,q));
const train=(x,y,k=1)=>g(x,y,k,r(-30,-34,60,62,R,12)+r(-22,-25,44,24,W,4)+r(-30,4,60,6,Y,0)+c(-17,18,5,W)+c(17,18,5,W)+p('M-16 30l-10 14M16 30l10 14M-21 38h42',I,4));
const bag=(x,y,k=1)=>g(x,y,k,p('M-6-9v-5h12v5',I,3)+r(-13,-9,26,18,'#8b5a2b',3)+r(-3,-2,6,5,Y,1));
const flask=(x,y,k=1,q=G)=>g(x,y,k,f('M-6-18h12v12l13 24q2 6-4 6h-30q-6 0-4-6l13-24z',W)+f('M-12 6h24l7 12q2 6-4 6h-30q-6 0-4-6z',q)+p('M-6-18v12l-13 24q-2 6 4 6h30q6 0 4-6L6-6v-12M-10-20h20',I,3)+c(-3,14,2.5,W)+c(6,17,2,W));
return {
't1-01_average-weekly-hours':r(18,14,112,102,W,6,`stroke="${I}" stroke-width="3"`)+r(18,14,112,18,R,5)+[34,52,26,60,44,30,48].map((h,i)=>r(26+i*14,110-h,10,h,B,2)).join('')+`<path d="M22 68H126" stroke="${O}" stroke-width="4" stroke-dasharray="7 5"/>`+clock(164,54,24)+t(164,102,'7 ngày',15),
't1-01_rose-steadily':[0,1,2,3,4].map(i=>r(20+i*32,106-i*16,32,14+i*16,i%2?L:B,0)).join('')+arr(26,82,150,20,R,5)+man(166,2,O,.0)+c(0,0,0,W),
't1-01_remained-the-highest':r(76,64,48,56,D)+r(28,84,48,36,L)+r(124,92,48,28,L)+t(100,100,'1',26,W)+t(52,110,'2',20)+t(148,114,'3',18)+man(100,26,R,.86)+f('M86 14l3-13 6 7 5-9 5 9 6-7 3 13z',Y)+man(52,52,N,.7)+man(148,60,N,.7),
't1-01_the-gap-widened':p('M20 62L180 18',B,6)+p('M20 72L180 114',O,6)+p('M60 58v18',I,3)+arr(155,66,155,32,R)+arr(155,66,155,100,R),
't1-01_younger-learners':man(56,46,O,.95)+man(104,54,G,.8)+book(80,96,R,.8)+man(160,24,N,1.7)+r(37,64,9,22,D)+r(114,68,8,18,D),
't1-01_digital-learning':scr(66,26,100,62,f('M106 44v26l24-13z',R))+man(40,58,G,1.1)+f('M116 6l30 11-30 11-30-11z',I)+p('M146 17v13',Y,4)+r(10,106,180,6,I),
't1-02_cinema-attendance':r(34,6,132,62,I,4)+r(40,12,120,50,W,2)+f('M88 22v30l28-15z',R)+[26,63,100,137,174].map((x,i)=>man(x,88,[O,B,G,D,R][i],.75)+r(x-15,108,30,22,'#b7323a',5)).join(''),
't1-02_per-person-per-year':man(46,38,O,1.25)+t(46,118,'1 người',16)+p('M106 26L90 104',R,6)+r(118,22,66,70,W,6,`stroke="${I}" stroke-width="3"`)+r(118,22,66,18,R,5)+p('M134 14v14M168 14v14',I,4)+[0,1,2,3].flatMap(i=>[0,1,2].map(j=>r(125+i*14,47+j*14,10,10,j*4+i<5?B:L,2))).join('')+t(151,118,'1 năm',16),
't1-02_highest-attendance':r(16,114,168,5,I)+[0,1].map(i=>ticket(42,106-i*14,W)).join('')+[0,1,2,3,4,5].map(i=>ticket(100,106-i*14)).join('')+[0,1,2].map(i=>ticket(158,106-i*14,W)).join('')+f('M84 26l-3-19 10 8 9-12 9 12 10-8-3 19z',O),
't1-02_rose-gradually':f('M14 116L186 78V116z',G)+g(92,82,1,p('M-34 14h52q12 0 12-14',S,11)+c(-6,-4,19,O)+p('M-6-4a5 5 0 1 1 5 5 11 11 0 1 1 6-12',W,3.5)+p('M27-6l-2-13M33-5l5-12',S,3),-12)+arr(40,50,150,24,R,5),
't1-02_remained-the-least-frequent':ax+p('M34 34L178 18',N,3)+p('M34 50L178 36',N,3)+p('M34 66L178 54',N,3)+p('M34 100L178 92',R,8)+t(106,84,'luôn ít nhất',15,R),
't1-02_older-viewers':r(60,4,80,36,I,4)+r(65,9,70,26,W,2)+f('M94 13v18l16-9z',R)+old(58,66,D,1.2)+old(142,66,R,1.2)+f('M86 84h28l-5 34H91z',W)+f('M90 84h7l-1 34h-4zM103 84h7l-3 34h-4z',R)+[90,100,110,95,105].map((x,i)=>c(x,i<3?81:74,6,Y)).join(''),
't1-03_accounted-for':pie(100,65,54,45,O)+t(127,64,'45%',19,W),
't1-03_electricity-generation':f('M14 110l8-58h26l8 58z',N)+f('M56 110l6-44h22l6 44z',L)+p('M30 42q-8-10 4-16t2-16M70 56q-7-9 3-15',N,5)+bolt(114,66,1.2)+arr(128,66,146,66)+c(170,56,20,Y,`stroke="${I}" stroke-width="3"`)+r(162,76,16,14,I)+p('M164 60q6-10 12 0',I,3),
't1-03_dominant-source':c(74,66,50,L)+drop(74,68,2.2)+c(150,30,17,W)+fire(150,31,.75)+c(166,70,17,W)+sun(166,70,.62)+c(148,108,17,W)+atom(148,108,.75),
't1-03_renewable-sources':sun(38,40,1.25)+mill(100,40,1.25)+f('M0 100q12-14 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0v30H0z',B)+drop(162,58,1.4),
't1-03_contributed-only':r(16,44,168,38,L,5)+r(16,44,10,38,R,2)+arr(40,112,24,90,R)+t(80,120,'chỉ 5%',18)+t(105,70,'100%',16,D),
't1-03_energy-mix':f('M34 66h132q-4 52-66 52T34 66z',D)+r(28,60,144,9,I,4)+fire(58,34)+drop(88,28)+sun(120,32,.9)+atom(152,34,.95),
't1-04_preferred-mode-of-transport':bus(138,30,.8)+heart(182,28,.85)+`<rect x="102" y="2" width="96" height="54" rx="8" fill="none" stroke="${R}" stroke-width="3.500"/>`+car(140,80,.62,N)+bike(140,112,.55)+man(40,56,O,1.25)+arr(66,58,96,38,I,4),
't1-04_public-transport':bus(108,66,1.75)+[[-21,66],[-3,66],[15,66]].map(([a],i)=>g(108+(a-2)*1.75,51,.72,c(0,0,11,S)+f('M-12 0q-1-13 12-13t12 13q-4-7-12-7t-12 7z',I))).join('')+r(6,112,188,6,I)+p('M22 112V34',I,4)+c(22,24,16,D)+t(22,31,'B',18,W),
't1-04_ride-hailing-services':r(18,8,62,112,I,10)+r(24,18,50,88,W,3)+p('M28 90q14-24 20-12t22-26',L,5)+f('M49 30q-14 0-14 14 0 10 14 24 14-14 14-24 0-14-14-14z',R)+c(49,44,5,W)+c(49,113,4,W)+arr(88,42,120,60,R,4)+car(144,88,1.25,Y)+man(172,24,B,.8),
't1-04_by-far-the-most-popular':r(8,6,108,116,'#fff6bf',10)+[[24,72],[50,72],[76,72],[102,72],[37,46],[63,46],[89,46]].reverse().map(([x,y],i)=>man(x,y+8,[O,B,G,R,D][i%5],.68)).join('')+bus(62,26,.58)+car(144,40,.6,N)+man(183,26,N,.58)+bike(144,94,.6)+man(183,80,N,.58),
't1-04_roughly-equal':scale(3)+t(40,100,'12%',17)+t(160,94,'10%',17)+c(100,66,19,W,`stroke="${R}" stroke-width="4"`)+t(100,76,'≈',28,R),
't1-04_least-preferred':bus(38,24,.62)+[84,108,132,156,180].map(x=>heart(x,22,.95)).join('')+car(38,64,.62,D)+[84,108,132].map(x=>heart(x,62,.95)).join('')+r(8,84,184,42,W,6,`stroke="${R}" stroke-width="4"`)+walker(38,108,.66)+heart(84,106,.95)+[108,132,156,180].map(x=>heart(x,106,.95,L)).join(''),
't1-05_energy-production':f('M12 112V58l22 14V58l22 14V58l22 14v40z',N)+r(18,30,12,40,N,1)+p('M24 22q-8-8 2-16',N,5)+r(22,86,12,12,Y,1)+r(44,86,12,12,Y,1)+arr(84,86,106,86,R,5)+bolt(130,38,1.1)+bolt(164,38,1.1)+bolt(130,88,1.1)+bolt(164,88,1.1)+r(8,112,184,6,I),
't1-05_share-of-total-output':pie(66,66,50,30,O)+arr(104,40,130,40,R,5)+t(162,48,'30%',24,O)+t(154,98,'cả hình',15)+t(154,116,'= 100%',16,D),
't1-05_fossil-fuels':r(0,84,200,46,'#e7c9a3',0)+r(0,80,200,6,'#8b5a2b',0)+f('M10 78l8-24 16-10 18 8 10 26z',I)+f('M22 60l10-8 8 8-8 8z',N)+r(84,34,36,44,D,4)+r(82,46,40,5,L,0)+r(82,62,40,5,L,0)+g(102,56,.5,f('M0-17q13 16 13 24a13 13 0 0 1-26 0q0-8 13-24z',I))+fire(162,54,1.35)+p('M36 106q14-14 30 0-16 14-30 0l-12-8v16z',W,3.5)+c(58,104,2,W)+p('M128 106a12 12 0 1 1 12 12 8 8 0 1 1 4-15',W,3.5),
't1-05_renewable-sources':sun(100,58,1.15)+mill(34,50,1.15)+drop(166,58,1.35)+p('M52 26Q100-8 148 24',G,5)+arr(144,20,152,29,G,5)+p('M152 98Q100 134 54 104',G,5)+arr(58,108,48,98,G,5),
't1-05_declined-significantly':ax+r(44,22,34,87,B)+r(128,55,34,54,B)+arr(84,24,122,46,R,7)+t(61,17,'40',15)+t(145,49,'25',15),
't1-05_quadrupled':r(22,88,34,24,B)+t(39,80,'1',20)+arr(66,98,92,98,R,5)+[0,1,2,3].map(i=>r(110,88-i*26,34,24,O)).join('')+t(172,70,'×4',28,R)+r(12,112,176,5,I),
't1-06_sales-channel':book(26,64,R,1.1)+p('M48 64H70M70 22V108M70 22H92M70 64H92M70 108H92',I,4)+home(118,30,.55)+scr(102,50,34,24)+g(118,106,.8,p('M-20-14h8l6 20h20l5-14H-9',I,4)+c(-4,13,3.5,I)+c(12,13,3.5,I))+[22,64,108].map(y=>arr(142,y,160,y,R,3.5)+man(180,y-6,O,.5)).join(''),
't1-06_physical-bookshops':r(26,44,148,70,W,2,`stroke="${I}" stroke-width="3"`)+[0,1,2,3,4,5].map(i=>f(`M${20+i*26.7} 18h26.7v24q-13.300 14-26.7 0z`,i%2?W:G)).join('')+p('M20 18H180',I,4)+r(38,62,74,38,'#dfe6ff',2)+[R,B,O,G,D].map((q,i)=>r(43+i*13,68+i%2*4,10,30-i%2*4,q,1)).join('')+r(126,62,34,52,D,2)+c(153,90,3,Y)+r(8,114,184,5,I),
't1-06_online-retailers':scr(14,22,104,72,[0,1,2].map(i=>book(36+i*30,48,[R,B,O][i],.62)).join('')+r(42,70,48,14,G,4))+f('M84 74l0 24 7-6 5 10 6-3-5-10 9-1z',I)+arr(124,60,142,60,R,5)+f('M148 48l22-9 22 9-22 9z',S)+f('M148 48v32l22 10V57z',O)+f('M192 48v32l-22 10V57z','#c9561d'),
't1-06_e-books':r(60,8,80,114,I,9)+r(68,16,64,92,W,2)+f('M100 34q-12-8-26-4v34q14-4 26 4 12-8 26-4V30q-14-4-26 4z',B)+p('M100 34v34',W,3)+lines(74,78,52,3,10)+c(100,115,3.5,W)+man(26,64,O,1)+r(152,54,34,20,W,3,`stroke="${I}" stroke-width="3"`)+r(187,60,5,8,I,1)+r(156,58,18,12,G,1),
't1-06_market-share':c(64,66,52,L)+p('M64 66V14M64 66L109 92M64 66L19 92',W,4)+`<path d="M70 62V10A52 52 0 0 1 115 88z" fill="${O}" stroke="${I}" stroke-width="3"/>`+t(90,58,'$',26)+man(156,52,O,1.2)+p('M140 78L118 60',S,7),
't1-06_overtook':r(0,30,200,80,N,0)+p('M6 70H30M50 70H74M94 70H118M138 70H162M182 70H196',W,4)+car(58,92,.95,L)+car(146,48,.95,R)+p('M30 92Q54 46 100 46',Y,5)+arr(92,46,106,46,Y,5),
't1-07_annual-revenue':shop(48,66,1)+arr(124,92,96,92,G,6)+[0,1,2,3].map(i=>coin(146,112-i*9,11)).join('')+[0,1,2].map(i=>coin(176,112-i*9,11)).join('')+cal(122,4,64,42,6,2,12)+t(154,63,'12 tháng',13),
't1-07_monthly-users':cal(8,18,72,66,6,5,30)+t(44,108,'30 ngày',16)+[[112,26],[148,26],[184,26],[112,78],[148,78],[184,78]].map(([x,y],i)=>man(x,y,[O,B,G,R,D,O][i],.72)+r(x-7,y+15,14,20,I,2)+r(x-5,y+17,10,14,W,1)).join(''),
't1-07_average-order-value':[[34,5],[88,2],[142,4]].map(([x,n])=>[...Array(n)].map((_,i)=>coin(x+12,82-i*14,10)).join('')+box(x+12,108,.8)).join('')+`<path d="M12 38H188" stroke="${R}" stroke-width="5" stroke-dasharray="9 6"/>`+t(184,30,'≈',26,R),
't1-07_return-rate':home(34,60,.95)+shop(160,56,.72)+box(98,84,1.1)+p('M52 44Q98-4 140 30',R,6)+arr(130,20,142,32,R,6)+box(96,24,.55)+cross(98,84,1.2)+t(98,122,'gửi lại',14),
't1-07_ranked-first':r(72,66,56,58,Y,3)+r(16,84,56,40,L,3)+r(128,94,56,30,L,3)+t(100,106,'1',32)+t(44,113,'2',22)+t(156,117,'3',20)+f('M82 12h36v14q0 20-14 23v7h10v8H86v-8h10v-7q-14-3-14-23z',O)+p('M82 18H70q0 18 16 20M118 18h12q0 18-16 20',O,4)+man(44,48,B,.72)+man(156,58,G,.72),
't1-07_despite-attracting-fewer-users':p('M100 8V122',N,3)+shop(48,34,.62)+shop(152,34,.62)+man(22,76,O,.7)+[0,1,2,3,4].map(i=>coin(58,112-i*10,10)).join('')+[0,1,2,3].map(i=>coin(82,112-i*10,10)).join('')+[[116,66],[136,66],[156,66],[116,92],[136,92],[156,92]].map(([x,y],i)=>man(x,y,[B,G,R,D,O,B][i],.52)).join('')+coin(184,112,10),
't1-08_per-person-per-week':man(34,44,O,1.25)+t(34,118,'1 người',15)+p('M84 24L70 104',R,6)+cal(92,24,98,34,7,1,7)+glass(108,86,.8)+glass(140,86,.8)+glass(172,86,.8)+t(140,124,'7 ngày',15),
't1-08_consumption':man(62,50,B,1.7)+c(62,59,5,I)+g(104,56,1,glass(0,0,1.15),-38)+r(128,84,58,24,Y,3,`stroke="${I}" stroke-width="3"`)+p('M146 84v24',I,2.5)+r(116,108,80,6,N),
't1-08_age-group':[[6,'0–15'],[70,'16–30'],[134,'56+']].map(([x,s],i)=>r(x,10,60,84,W,8,`stroke="${[O,G,D][i]}" stroke-width="4"`)+t(x+30,116,s,16)).join('')+man(24,58,O,.62)+man(48,58,R,.62)+man(87,50,G,.7)+man(113,50,B,.7)+old(151,50,D,.7)+old(177,50,R,.7),
't1-08_low-fat-milk':carton(58,68,1.25)+arr(172,24,172,96,R,7)+`<g opacity=".95">${fat(130,40,1.25)}</g>`+arr(130,66,130,82,I,4)+fat(130,100,.5)+t(130,126,'ít béo',14),
't1-08_the-highest-intake':[[34,1],[100,3],[166,2]].map(([x,n],i)=>man(x-14,i===1?56:62,[B,R,G][i],.85)+[...Array(n)].map((_,j)=>glass(x+16,102-j*30,.72)).join('')).join('')+r(8,118,184,5,I)+f('M74 44l-3-18 9 8 6-11 6 11 9-8-3 18z',Y),
't1-08_increased-with-age':r(16,98,40,20,L)+r(80,74,40,44,B)+r(144,54,40,64,D)+man(36,70,O,.6)+man(100,40,G,.76)+old(164,20,R,.76)+arr(20,54,74,20,R,5)+r(8,118,184,5,I),
't1-09_internet-access':c(48,66,38,B)+p('M10 66H86M48 28V104M48 28q-26 38 0 76M48 28q26 38 0 76M17 46h62M17 86h62',W,2.5)+p('M88 66H112',I,5)+scr(112,34,74,54,wifi(149,66,.95)),
't1-09_online-shoppers':[[30,O],[100,B],[170,G]].map(([x,q])=>man(x,72,q,.95)+r(x-20,6,40,44,I,5)+r(x-16,10,32,36,W,2)+cart(x,28,.62,R)).join(''),
't1-09_among-internet-users':r(8,8,128,114,'#dff5ef',12,`stroke="${G}" stroke-width="4" stroke-dasharray="9 6"`)+wifi(72,38,.8)+[28,57,86,115].map((x,i)=>man(x,72,i<3?O:B,.72)+(i<3?cart(x+1,113,.45,R):'')).join('')+man(158,46,N,.62)+man(184,46,N,.62)+man(171,92,N,.62),
't1-09_corresponding-figure':[8,120].map((x,k)=>r(x,10,72,108,W,4,`stroke="${I}" stroke-width="3"`)+[0,1,2,3].map(i=>r(x+6,17+i*25,60,19,i===2?Y:'#e6eafb',2)).join('')+[0,1,3].map(i=>r(x+14,24+i*25,k?26:38,5,N,2)).join('')+t(x+36,82,k?'70%':'92%',16)).join('')+arr(84,76,116,76,R,5),
't1-09_ranked-highest':[[8,Y,130],[46,L,98],[84,L,66]].map(([y,q,w],i)=>r(40,y,w,30,q,4,i?'':`stroke="${I}" stroke-width="3"`)+c(20,y+15,13,i?N:R)+t(20,y+21,i+1,17,W)+man(56,y+12,[O,B,G][i],.42)).join('')+arr(184,112,184,16,R,6),
't1-09_the-same-broad-pattern':[8,108].map((x,k)=>[70,56,40,24].map((h,i)=>r(x+i*21,116-h*(k?.8:1),17,h*(k?.8:1),k?O:B,2)).join('')+arr(x+6,k?42:30,x+80,k?82:76,R,5)).join('')+r(4,116,192,5,I)+t(98,28,'=',30,G),
't1-10_average-commute':home(30,76,.85)+r(150,34,40,72,D,2)+[0,1,2].flatMap(i=>[0,1].map(j=>r(157+j*15,42+i*18,10,11,Y,1))).join('')+p('M8 112H192',I,5)+bus(94,90,.72)+clock(94,34,24)+t(56,42,'≈',30,R)+arr(56,112,140,112,Y,3),
't1-10_commuters':r(4,108,192,6,I)+[[30,O],[74,B],[118,G]].map(([x,q])=>walker(x,82,1.25,q)+bag(x+15,86,.72)).join('')+bus(168,86,.7,R)+c(28,20,11,Y)+p('M14 36h28',O,4),
't1-10_satisfaction-rate':[0,1,2,3,4,5,6,7,8,9].map(i=>face(24+(i%5)*38,28+Math.floor(i/5)*38,15,i<7?1:-1,i<7?Y:L)).join('')+r(12,96,176,18,L,9)+r(12,96,123,18,G,9)+t(100,111,'70%',15),
't1-10_public-transport':train(46,56,1.05)+bus(138,62,1.2)+p('M8 106H86',N,4)+p('M94 92H190',N,4)+[104,124,144,164,184].map((x,i)=>man(x,104,[O,G,R,D,B][i],.36)).join(''),
't1-10_the-shortest-journey-time':[[24,66,G],[66,112,N],[108,148,N]].map(([y,w,q],i)=>home(18,y,.42)+p(`M36 ${y+4}H${36+w-14}`,q,i?5:9)+c(36+w,y+4,7,i?N:R)).join('')+g(150,30,1,clock(0,0,21)+r(-4,-30,8,8,I,2))+tick(182,30,1.1),
't1-10_the-lowest-satisfaction':[[30,74,1],[76,58,1],[122,46,0]].map(([x,h,m])=>r(x-15,114-h,30,h,L,2)+face(x,114-h-18,14,m)).join('')+r(153,92,30,22,R,2)+face(168,74,16,-1,O)+arr(168,14,168,50,R,6)+r(8,114,184,5,I),
't1-11_be-converted-into':r(4,36,80,58,I,3)+p('M10 65H78',Y,3)+car(44,58,.8)+arr(88,65,112,65,R,5)+r(116,36,80,58,S,3)+p('M122 65H190',W,2)+walker(136,66,1.05,B)+walker(162,66,1.05,O)+tree(184,54,.55)+t(44,116,'xưa',15)+t(156,116,'sau này',15),
't1-11_be-replaced-by':`<g opacity=".5">${shop(42,62,.8)}</g>`+cross(42,60,2.4)+arr(82,66,106,66,I,5)+r(112,22,82,86,D,4)+[0,1,2].flatMap(i=>[0,1].map(j=>r(120+i*24,32+j*22,18,15,Y,1))).join('')+r(140,80,26,28,W,2)+r(8,108,186,5,I),
't1-11_pedestrian-street':r(0,78,200,52,S,0)+p('M0 78H200',I,3)+tree(18,52,.85)+[[52,O],[86,B],[120,G]].map(([x,q])=>walker(x,92,1.25,q)).join('')+c(162,42,30,W,`stroke="${R}" stroke-width="7"`)+car(162,42,.62,N)+p('M142 22L182 62',R,6)+p('M162 76V122',I,5),
't1-11_transport-hub':[[100,8,100,28],[14,66,44,66],[186,66,156,66]].map(a=>arr(...a,R,5)).join('')+f('M40 40L100 22 160 40v10H40z',D)+p('M48 50V110M152 50V110',I,5)+bus(76,78,.62)+bus(126,78,.62,G)+bus(100,108,.62,O),
't1-11_apartment-blocks':[[18,30,B],[74,10,O],[130,38,G]].map(([x,y,q])=>r(x,y,50,114-y,q,3)+[...Array(Math.floor((100-y)/18))].flatMap((_,i)=>[0,1,2].map(j=>r(x+6+j*14,y+8+i*18,10,11,W,1))).join('')).join('')+r(4,114,192,6,I),
't1-11_commercial-development':r(24,20,152,92,L,4)+r(24,20,152,14,D,4)+[52,100,148].map((x,i)=>shop(x,78,.55)+coin(x,48,9)).join('')+cart(24,106,.9,R)+cart(180,106,.9,R)+r(4,122,192,5,I),
't1-11_is-expected-to':cal(12,22,62,72,4,4,9)+arr(80,58,104,58,R,5)+`<g fill="none" stroke="${B}" stroke-width="3.5" stroke-dasharray="7 5"><path d="M116 104V34h34v70zM150 104V56h36v48z"/><path d="M126 46h14M126 62h14M126 78h14M160 70h16M160 86h16"/></g>`+t(43,116,'nay',15)+t(151,122,'sắp tới',15),
't1-12_original-office-building':r(58,18,84,92,N,3)+[0,1,2].flatMap(i=>[0,1,2,3].map(j=>r(65+j*19,26+i*20,13,12,Y,1))).join('')+r(90,86,20,24,I,1)+bag(162,96,1.1)+man(28,68,D,.95)+r(10,110,180,6,I)+r(148,18,48,24,W,4,`stroke="${I}" stroke-width="2.5"`)+t(172,36,'2010',16),
't1-12_was-retained':[[26,1],[174,1]].map(([x])=>`<g opacity=".4">${home(x,76,.75)}</g>`+cross(x,72,1.7)).join('')+r(72,30,56,76,B,3)+[0,1,2].flatMap(i=>[0,1].map(j=>r(80+j*24,38+i*20,16,12,Y,1))).join('')+`<rect x="60" y="16" width="80" height="98" rx="12" fill="none" stroke="${G}" stroke-width="5"/>`+c(140,18,13,W)+tick(140,18,1.1),
't1-12_additional-laboratory':[[46,L],[154,B]].map(([x,q])=>r(x-36,30,72,80,q,4)+c(x,68,25,W)+flask(x,68,.8)).join('')+c(100,70,15,G)+p('M100 62v16M92 70h16',W,4)+r(4,110,192,6,I),
't1-12_research-capacity':[1,2,3].map((n,i)=>[...Array(n)].map((_,k)=>flask(30+i*54,96-k*34,.72,[B,G,O][k])).join('')).join('')+arr(12,60,96,12,R,5)+r(8,114,150,5,I)+man(180,70,W,.8)+c(180,66,0,W),
't1-12_solar-energy-facility':sun(34,30,1.1)+[[70,64],[122,64]].map(([x,y])=>`<path d="M${x} ${y}h44l14 34h-44z" fill="${D}" stroke="${I}" stroke-width="3"/>`+p(`M${x+15} ${y}l14 34M${x+30} ${y}l14 34M${x+7} ${y+17}h44`,L,2)+p(`M${x+30} ${y+36}v14`,I,4)).join('')+bolt(170,34,1.1)+p('M52 40L74 56',O,4)+f('M0 114q50-8 100 0t100 0v16H0z',G),
't1-12_amenity':r(14,44,46,42,W,6,`stroke="${I}" stroke-width="3"`)+p('M60 54q16 0 14 12t-16 12',I,4)+r(16,48,42,10,'#8b5a2b',2)+p('M28 36q-6-8 0-14M44 36q-6-8 0-14',N,3)+p('M8 94H70',I,4)+wifi(104,46,1)+tree(168,52,1.15)+p('M88 94H136M94 94v18M130 94v18M88 80H136',O,6)+r(4,114,192,5,I),
't1-13_be-collected':bin(100,70,G)+bot(78,38,B,.85,-25)+bot(104,30,L,.85,10)+bot(130,40,B,.85,35)+man(30,62,O,1)+man(170,62,R,1)+t(100,100,'♻',26,W),
't1-13_be-sorted':r(14,44,172,9,I,4)+[26,62,98,134,170].map(x=>c(x,58,5,N)).join('')+bot(44,28,B,.7)+r(82,20,16,24,R,3)+bot(130,28,B,.7)+arr(60,64,48,78,I,3)+arr(140,64,152,78,I,3)+bin(46,84,B)+bin(154,84,R)+bot(46,112,W,.5)+r(149,100,10,15,W,2),
't1-13_be-shredded':bot(100,26,B,1)+f('M62 40h24l14 20 14-20h24l-14 32H76z',N)+r(68,68,64,20,I)+[76,90,104,118].map(x=>f(`M${x-6} 70l6 8 6-8z`,W)).join('')+[[72,98],[88,108],[100,97],[114,110],[128,100],[80,118],[104,120],[126,118]].map(([x,y],i)=>r(x,y,8,6,i%2?B:L,1,`transform="rotate(${i*23} ${x} ${y})"`)).join(''),
't1-13_molten-plastic':f('M52 34h84l-8 50H60z',I)+f('M58 40h72l-1 8H59z',B)+f('M126 40q30-4 30 22v22q0 6-5 6t-5-6V64q0-12-16-10z',B)+f('M134 108q16-14 34 0 6 8-17 8t-17-8z',B)+fire(72,104)+fire(96,106,1.1)+fire(118,104)+p('M76 26q-6-8 0-16M98 26q-6-8 0-16',N,4),
't1-13_fibres':r(24,22,50,10,I)+r(24,98,50,10,I)+r(30,32,38,66,O,0)+[40,50,60,70,80,90].map(y=>p(`M30 ${y}l38-6`,W,2)).join('')+['M68 46q30-26 56 0t60-8','M68 66q30-22 56 2t60-4','M68 84q30-18 56 6t60 0'].map((d,i)=>p(d,[O,R,B][i],3)).join(''),
't1-13_woven-fabric':(()=>{let s='';for(let i=0;i<7;i++)for(let j=0;j<5;j++)s+=r(39+i*18,20+j*18,17,17,(i+j)%2?O:B,2);for(let i=0;i<7;i++)s+=p(`M${47+i*18} 112v8`,O,3);return s})(),
't1-13_manufactured-into':r(10,42,40,46,B)+p('M10 54h40M10 66h40M10 78h40M22 42v46M36 42v46',W,2)+arr(56,66,70,66)+f('M76 96V56l18 12V56l18 12V56l12 8v32z',I)+r(84,78,8,8,Y,0)+r(100,78,8,8,Y,0)+arr(130,66,144,66)+shirt(170,66,1.05),
't2-01_self-paced-learning':scr(70,18,112,66,f('M112 34v22l20-11z',D))+r(80,66,92,5,L)+r(80,66,40,5,R)+c(120,68,6,R)+man(36,54,G,1.1)+p('M86 112a10 10 0 1 1 3 8M86 104v9h9',I,4)+r(120,102,6,18,I)+r(131,102,6,18,I)+f('M156 102v18l16-9z',I),
't2-01_digital-literacy':scr(30,18,120,74,r(42,30,58,7,L)+r(42,46,58,7,L)+r(42,62,58,7,L)+tick(116,33,.8)+cross(116,50,.8)+tick(116,66,.8))+c(146,76,24,'#ffffffaa',`stroke="${R}" stroke-width="6"`)+p('M163 94l18 20',R,8)+t(146,85,'?',26),
't2-01_access-to-resources':man(100,52,O,1.1)+arr(78,56,54,38,I,3)+arr(122,56,146,38,I,3)+arr(78,84,54,96,I,3)+arr(122,84,146,96,I,3)+book(34,30,R)+r(150,16,38,26,I)+f('M164 22v14l12-7z',W)+c(34,102,17,B)+p('M17 102h34M34 85q-12 17 0 34M34 85q12 17 0 34',W,2)+doc(152,82,30,38)+lines(158,90,18,3,9),
't2-01_instant-feedback':r(62,8,64,114,I,10)+r(68,18,52,92,W,3)+lines(74,28,40,2)+c(94,76,20,G)+tick(94,76,1.2,W)+bolt(156,46,1.5)+t(156,102,'1 giây',16)+man(28,62,B,1),
't2-01_passive-consumption':r(118,20,70,52,I,5)+r(124,26,58,40,L,2)+f('M146 36v20l18-10z',W)+r(148,72,10,14,I)+r(12,72,88,30,R,8)+r(6,58,18,44,'#b7323a',8)+c(34,56,12,S)+f('M22 55q0-13 12-13t12 11q-6-5-24 2z',I)+f('M42 62h40q12 0 12 10H40z',B)+t(62,40,'z',18,N)+t(76,26,'z',22,N)+r(14,102,8,10,I)+r(88,102,8,10,I),
't2-01_reliable-sources':doc(36,14,72,98)+lines(48,28,48,6,13)+f('M132 34q18-2 26-12 8 10 26 12 0 44-26 56-26-12-26-56z',D)+tick(158,58,1.7,Y),
't2-02_public-funding':gov(44,58,1.05)+coin(94,46)+coin(108,66)+arr(90,86,124,86)+p('M140 116l18-90 18 90M146 90h24',I,4)+r(136,36,44,38,W,2,`stroke="${I}" stroke-width="3"`)+c(150,50,7,R)+f('M142 70l14-16 18 16z',G),
't2-02_taxpayers-money':gov(100,34,1)+man(26,82,B,.8)+man(74,86,O,.8)+man(126,86,G,.8)+man(174,82,R,.8)+coin(42,60,8)+coin(84,72,7)+coin(116,72,7)+coin(158,60,8),
't2-02_cultural-heritage':f('M22 48q26-6 44-28h12q18 22 44 28l-8 8H30z',R)+r(34,56,8,56,I)+r(102,56,8,56,I)+f('M30 76h84v8H30z',R)+r(22,112,100,7,N)+c(72,102,10,Y)+`<ellipse cx="160" cy="76" rx="24" ry="9" fill="${S}" stroke="${I}" stroke-width="3"/>`+f('M136 78q-5 18 2 34h44q7-16 2-34-24 14-48 0z',O)+p('M140 50l14 22M182 48l-14 24',I,4),
't2-02_commercial-market':r(28,52,104,60,W,2,`stroke="${I}" stroke-width="3"`)+[0,1,2,3,4].map(i=>f(`M${22+i*23.2} 26h23.2v24q-11.6 14-23.2 0z`,i%2?W:R)).join('')+p('M22 26h116',I,4)+r(40,72,30,40,D)+r(82,72,40,24,L)+g(166,70,1,f('M-20-14L-4-30h24v60h-40z',Y)+c(8,-20,4,W)+t(0,16,'$',26))+p('M174 50q14-20 4-34',I,3),
't2-02_state-subsidy':gov(38,56,.95)+arr(74,58,98,58)+f('M108 60q40-46 80 0z',D)+r(112,60,72,30,R,0)+r(128,60,40,30,I,0)+mask(148,74,.55)+[116,132,148,164,180].map(x=>`<ellipse cx="${x}" cy="96" rx="8" ry="4" fill="${Y}" stroke="${I}" stroke-width="2"/><ellipse cx="${x}" cy="104" rx="8" ry="4" fill="${Y}" stroke="${I}" stroke-width="2"/><ellipse cx="${x}" cy="112" rx="8" ry="4" fill="${Y}" stroke="${I}" stroke-width="2"/>`).join(''),
't2-02_public-scrutiny':doc(66,54,68,66)+lines(76,66,48,3)+coin(100,106,8)+[[40,30],[100,22],[160,30]].map(([x,y])=>`<path d="M${x-28} ${y}q28-28 56 0-28 28-56 0z" fill="${W}" stroke="${I}" stroke-width="3"/>`+c(x,y,9,B)+c(x,y,4,I)).join('')+p('M50 52l10 10M150 52l-10 10',R,3),
't2-07_selection-criteria':doc(74,10,96,110)+[30,58,86].map((y,i)=>r(84,y-8,18,18,W,3,`stroke="${I}" stroke-width="3"`)+(i<2?tick(93,y,.75):cross(93,y+1,.6))+r(112,y-3,46,6,L)).join('')+man(36,56,O,1.2),
't2-07_recruitment-process':man(18,46,B,.62)+man(40,46,O,.62)+man(62,46,G,.62)+arr(78,60,92,60)+doc(98,40,26,38)+lines(103,49,16,2,9)+arr(130,60,144,60)+man(170,42,O,1)+tick(188,28,1)+t(40,104,'nộp',14)+t(111,104,'xét',14)+t(170,108,'nhận',14),
't2-07_unconscious-bias':man(44,66,O,1.3)+`<path d="M74 56l10-6" stroke="${W}" stroke-width="6"/>`+f('M84 8h100q8 0 8 8v52q0 8-8 8H92L70 86l6-18V16q0-8 8-8z',W)+man(106,28,O,.8)+tick(106,8,0)+man(158,28,B,.8)+r(84,14,44,58,'none',6,`stroke="${G}" stroke-width="4"`)+cross(182,64,.7)+t(44,48,'',1),
't2-07_work-sample-test':scr(78,32,84,54,p('M94 50l-8 8 8 8M112 50l8 8-8 8M106 48l-6 20',D,4))+man(44,46,G,1.15)+r(14,96,172,8,I)+p('M24 104v18M176 104v18',I,5)+clock(178,28,16),
't2-07_candidate-suitability':(()=>f('M20 30h52v24q-14-6-14 10t14 10v26H20z',L)+f('M104 30h64v70h-64V76q-14 8-14-11t14-11z',O)+man(136,48,D,.9)+arr(96,116,70,116,I)+tick(182,24,1.1))(),
't2-07_structured-scoring':r(24,12,152,106,W,5,`stroke="${I}" stroke-width="3"`)+p('M24 46h152M24 82h152M66 12v106',I,2.5)+[[29,B,8],[64,O,6],[99,G,9]].map(([y,q,n])=>c(45,y-3,7,S)+f(`M34 ${y+13}q0-9 11-9t11 9z`,q)+[0,1,2,3,4].map(i=>r(74+i*13,y-6,10,12,i<n/2-.4?Y:L,2)).join('')+t(158,y+6,n,18)).join(''),
's-overview_an-upward-trend':ax+p('M34 100L176 60',B,6)+p('M34 84L176 38',O,6)+p('M34 66L170 18',G,6),
's-overview_the-opposite-pattern':ax+arr(36,96,172,26,B,6)+arr(36,30,172,98,R,6),
's-overview_by-far':r(10,102,180,6,N)+p('M168 18v84',I,4)+f('M168 18h26v18h-26z',R)+man(148,58,O,1)+man(26,64,N,.85)+man(52,64,N,.85)+p('M76 88h48',R,4)+p('M84 80l-8 8 8 8M116 80l8 8-8 8',R,4),
's-overview_the-most-striking-feature':f('M100 0L66 112h68z','#fff6bf')+[[34,34],[58,46],[128,40],[152,30]].map(([x,h])=>r(x,112-h,18,h,L)).join('')+r(90,34,20,78,R)+r(20,112,160,5,I)+f('M100 6l5 10 11 2-8 7 2 11-10-5-10 5 2-11-8-7 11-2z',O),
's-overview_throughout-the-period':p('M22 92H178',I,5)+r(22,50,156,24,G,4)+[22,74,126,178].map(x=>p(`M${x} 84v16`,I,4)).join('')+t(30,120,'2000',15)+t(170,120,'2030',15)+f('M84 40l3-20 13 11 13-11 3 20z',Y),
's-overview_three-broad-stages':[14,76,138].map((x,i)=>r(x,24,50,58,[B,O,G][i],8)+t(x+25,62,i+1,28,W)).join('')+arr(64,53,75,53)+arr(126,53,137,53)+[20,32,44,56,84,96,108,146,158,170].map(x=>c(x,102,4,N)).join(''),
's-trend_surged':ax+p('M34 102L88 96 112 28',R,7)+arr(112,30,116,12,R,7)+t(152,40,'+++',22,R),
's-trend_climbed-gradually':ax+p('M34 98C80 92 130 74 176 44',G,7)+t(110,46,'từng chút',15),
's-trend_fell-sharply':ax+p('M34 22L88 28 112 90',R,7)+arr(112,88,116,106,R,7)+t(152,50,'−−−',22,R),
's-trend_remained-stable':ax+p('M34 62H178',B,7)+p('M34 44H178M34 80H178',N,2),
's-trend_levelled-off':ax+p('M34 102L92 40',N,7)+p('M92 40H178',B,7)+c(92,40,7,R),
's-trend_reached-a-peak':f('M20 114L92 30 164 114z',L)+f('M92 30l-20 23 12 6 8-7 8 7 12-6z',W)+p('M92 30V6',I,4)+f('M92 6h26l-6 8 6 8H92z',R)+r(12,112,176,6,I),
's-trend_fluctuated':ax+p('M34 70L54 36 76 92 98 38 120 90 142 42 164 84 178 56',O,6),
's-trend_dipped-slightly':ax+p('M34 46H84L106 62 128 46H178',B,7)+arr(106,84,106,70,R),
's-compare_the-largest-proportion':pie(100,72,50,60,O)+t(122,80,'60%',18,W)+f('M84 20l3-17 13 9 13-9 3 17z',Y),
's-compare_making-up-only':c(84,66,52,L)+`<path d="M84 66V14A52 52 0 0 1 100 16.500z" fill="${R}" stroke="${W}" stroke-width="2"/>`+arr(140,34,106,22,R)+t(160,50,'chỉ 4%',16),
's-compare_broadly-similar':r(46,34,34,80,B)+r(120,38,34,76,O)+t(100,84,'≈',34)+r(30,112,140,5,I),
's-compare_double-that-of':r(46,24,34,90,B)+p('M46 69h34',W,3)+r(116,69,34,45,O)+t(133,56,'1',20)+t(63,17,'×2',18,R)+r(30,112,140,5,I),
's-compare_respectively':c(56,30,17,B)+t(56,37,'A',18,W)+c(144,30,17,O)+t(144,37,'B',18,W)+arr(56,52,56,82,B)+arr(144,52,144,82,O)+t(56,110,'20%',20)+t(144,110,'35%',20),
's-compare_a-clear-contrast':r(0,0,100,130,W,0)+r(100,0,100,130,I,0)+r(36,18,30,94,B)+r(134,96,30,16,Y),
's-map_was-constructed':r(98,54,56,60,B)+[62,80,98].map(y=>[106,122,138].map(x=>r(x,y,9,9,Y,1)).join('')).join('')+p('M50 114V16H150M50 34L84 16M126 16v20',O,5)+r(114,36,24,10,R)+r(20,112,160,6,I),
's-map_were-demolished':f('M106 114V58l12 10 8-20 12 14 16-22v74z',N)+c(80,72,17,I)+p('M80 56L58 8M20 114V20L58 8',I,4)+[[104,46],[128,34],[96,96],[164,60]].map(([x,y],i)=>r(x,y,9,8,R,1,`transform="rotate(${i*30} ${x} ${y})"`)).join('')+r(12,112,176,6,I),
's-map_made-way-for':g(44,64,1,`<g opacity=".45">${tree(0,0,1.1)}</g>`)+cross(44,56,1.6)+arr(82,70,110,70)+home(150,72,1.2),
's-map_was-converted-into':f('M16 96V50l16 12V50l16 12V50l16 12v34z',N)+r(24,74,10,22,I,0)+arr(76,62,112,62)+gov(154,70,.95)+t(94,46,'đổi',15),
's-map_was-extended':r(0,52,100,30,I,0)+p('M6 67H94',Y,3)+`<rect x="102" y="52" width="66" height="30" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="8 6"/>`+arr(110,67,186,67,R,5)+f('M0 104q12-10 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0v26H0z',G),
's-map_remained-unchanged':[14,108].map(x=>r(x,18,78,82,W,4,`stroke="${I}" stroke-width="3"`)+g(x+39,66,.9,church)).join('')+t(100,66,'=',26,G)+t(53,120,'xưa',15)+t(147,120,'nay',15),
's-map_to-the-north-of':r(82,12,40,34,B,5)+t(102,38,'P',26,W)+arr(102,76,102,52,R,5)+r(66,84,72,30,O,4)+r(76,92,14,12,W,1)+r(95,92,14,12,W,1)+r(114,92,14,12,W,1)+c(82,117,5,I)+c(122,117,5,I)+c(168,38,20,W,`stroke="${I}" stroke-width="3"`)+f('M168 22l7 16h-14z',R)+f('M168 54l7-16h-14z',N)+t(168,14,'B',14),
's-process_the-process-begins-with':[60,108,156].map((x,i)=>c(x,78,16,i?L:R)+(i<2?arr(x+18,78,x+29,78):'')).join('')+t(60,85,'1',20,W)+p('M60 60V14',I,4)+f('M60 14h32l-8 9 8 9H60z',G)+man(24,60,B,.8),
's-process_after-this-stage':r(20,40,60,50,L,6)+tick(50,65,1.7)+arr(86,65,116,65,R,5)+r(124,40,60,50,W,6,`stroke="${I}" stroke-width="3" stroke-dasharray="6 5"`)+clock(100,28,14)+t(154,73,'?',26,N),
's-process_the-next-step-involves':[40,100,160].map((x,i)=>c(x,70,i===1?24:15,i===1?R:L)+t(x,i===1?79:76,i+1,i===1?26:17,i===1?W:I)).join('')+arr(57,70,73,70)+arr(126,70,142,70)+p('M44 44q28-34 50-6',I,4)+arr(90,33,97,43),
's-process_is-then-transferred-to':r(16,20,52,56,L,6)+r(16,42,52,34,B,5)+p('M68 64h34v-24h38v18',I,9)+p('M68 64h34v-24h38v18',B,4)+r(112,60,68,56,L,6)+r(112,84,68,32,B,5)+arr(84,92,104,100,R),
's-process_this-produces':g(56,62,1.25,gear)+arr(98,62,122,62,R,5)+f('M128 102q30-58 60 0z',O)+[[142,40],[158,28],[174,42]].map(([x,y])=>c(x,y,4,Y)).join('')+r(120,102,72,5,I),
's-process_is-packaged-for-sale':f('M34 46l54-20 54 20-54 20z',S)+f('M34 46v50l54 22V66z',O)+f('M142 46v50l-54 22V66z','#c9561d')+p('M61 36l54 20v16',W,5)+g(164,72,.9,f('M-18-12L-4-26h22v52h-36z',Y)+c(8,-17,4,W)+t(0,16,'$',24)),
's-intro_i-would-argue-that':man(48,56,B,1.35)+bub(84,10,102,58)+t(135,54,'!',44,R)+r(20,98,56,20,I),
's-intro_has-some-merit':bub(50,10,130,76)+lines(64,26,60,1)+tick(150,29,1)+lines(64,48,80,1)+cross(150,49,.7)+lines(64,68,50,1)+cross(150,68,.7)+man(28,62,O,1.1),
's-intro_i-side-with':r(10,18,70,94,'#cfe9e2',8)+r(120,18,70,94,'#f7d3d5',8)+man(30,56,G,.8)+man(60,56,G,.8)+man(140,56,R,.8)+man(170,56,R,.8)+man(100,48,B,1.1)+arr(100,20,66,26,B,5),
's-intro_is-largely-driven-by':g(66,66,1.6,gear)+g(134,50,.85,gear)+p('M26 40a48 48 0 0 1 32-24',R,5)+arr(52,17,64,14,R,5)+arr(156,62,186,62,I,5),
's-intro_outweigh-the-drawbacks':scale(12)+t(48,68,'+',36,G)+t(152,44,'−',36,R),
's-intro_underlying-causes':tree(100,34,1.05)+r(0,66,200,5,'#8b5a2b',0)+r(0,70,200,60,'#e7c9a3',0)+p('M100 66V92M100 74Q80 82 66 104M100 74q20 8 34 30M100 92q-10 8-14 26M100 92q10 8 14 26',R,5)+c(134,100,20,'#ffffff66',`stroke="${I}" stroke-width="5"`)+p('M148 114l12 12',I,6),
's-body_the-main-reason-for-this-is-that':t(158,82,'?',66,D)+c(58,64,34,R)+t(58,75,'1',32,W)+c(30,22,11,L)+c(30,110,11,L)+arr(98,64,126,64,I,5),
's-body_this-means-that':home(42,72,1)+coin(24,24)+coin(44,18)+coin(64,24)+p('M84 58h24M84 72h24',I,5)+p('M102 46l20 19-20 19',I,5)+man(142,56,O,1)+p('M124 114h66M134 114l10-8',I,4)+t(174,76,'xa',16),
's-body_over-time':tree(32,96,.42)+tree(82,80,.75)+tree(150,60,1.2)+r(10,112,180,6,'#8b5a2b')+clock(32,28,17)+arr(56,28,104,28),
's-body_can-lead-to':[[34,-0],[62,16],[92,34],[128,56]].map(([x,a],i)=>`<g transform="rotate(${60-i*20} ${x+8} 108)">${r(x,48,14,60,[R,O,Y,B][i],3)}</g>`).join('')+r(12,108,176,6,I)+arr(24,24,96,24,R,5),
's-body_a-clear-example-of-this':r(76,12,112,76,W,4,`stroke="${I}" stroke-width="4"`)+home(116,54,.85)+g(158,52,.42,scr(-30,-20,60,44))+man(34,52,B,1.2)+p('M50 74l34-18',S,7)+p('M112 88l-10 28M152 88l10 28',I,4),
's-body_for-this-reason':c(48,48,26,Y,`stroke="${I}" stroke-width="3"`)+r(38,74,20,16,I)+p('M40 52q8-12 16 0',I,3)+arr(84,58,114,58,R,6)+doc(126,20,56,78)+lines(136,32,36,2)+tick(154,76,1.6),
's-counter_admittedly':man(48,60,B,1.3)+p('M66 76L82 44',B,9)+c(83,40,7,S)+bub(98,12,90,52)+tick(143,38,1.7)+man(164,86,R,.8),
's-counter_it-overlooks-the-fact-that':man(50,54,O,1.4)+r(33,49,34,10,I,2)+doc(118,20,60,84)+lines(128,34,40,2)+t(148,86,'!',34,R)+p('M84 52h22',N,4)+cross(95,52,1),
's-counter_too-broad-as-a-general-rule':f('M8 58q92-88 184 0z',D)+p('M100 14v8',I,4)+[28,64,136,172].map(x=>man(x,74,G,.75)).join('')+man(100,74,R,.75)+cross(100,64,1.1),
's-counter_the-real-issue-is-not':r(24,26,46,78,I,8)+r(29,34,36,56,L,2)+p('M20 22l56 86M76 22L20 108',R,6)+arr(88,64,112,64,I,5)+man(152,50,O,1.2)+r(140,78,12,20,I,2)+`<circle cx="152" cy="68" r="42" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="8 6"/>`,
's-counter_in-conclusion':doc(48,8,84,112)+lines(58,20,64,5)+r(56,82,68,26,Y,2)+lines(62,89,54,2,9)+p('M156 108V40',I,4)+f('M156 40h32v22h-32z',I)+[0,1,2,3].map(i=>r(156+(i%4)*8,i%2?51:40,8,11,W,0)).join(''),
's-counter_strike-a-balance-between':scale(0)+coin(40,48,13)+tree(160,46,.5)
}})();
