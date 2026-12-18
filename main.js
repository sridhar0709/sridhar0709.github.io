const $=s=>document.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, D=$('dialog'),grid=$('#grid'),search=$('input'),base='https://github.com/sridhar0709/';
function modal(content){$('#detail').innerHTML=content;D.showModal();D.scrollTop=0}
$('.close').onclick=()=>D.close();D.onclick=e=>{if(e.target===D)D.close()}
for(const id of ['cv','res','download'])$('#'+id).onclick=()=>modal('<div><small>PDF / One page each</small><h2>Choose a résumé</h2>'+['Analyst','Scientist'].map(t=>'<a class=outline download href="Sridhar_R_Data_'+t+'.pdf">Data '+t+' ↓</a>').join('')+'</div>')
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));$('.links').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
const {sin,cos,PI}=Math,T=PI*2;
function cover(i){
let h=[254,167,22,205,322,62,285,180][i%8],lines='',col='hsl('+h+' 90% 72%)'
for(let j=0;j<45;j++){
let path='',v=j/44;
for(let k=0;k<=100;k++){
let u=k/100,a=T*u,x,y,r=55+v*70;
switch(i%5){
case 0:x=u*540-20;y=146+sin(7*u+3*v+i)*48+cos(14*u-2*v)*31+70*(v-.5);break;
case 1:x=250+155*cos(a+v*2)*cos(v*2)+58*sin(a+v*2)*sin(v*2);y=120+88*cos(a+v*2)*sin(v*2)-65*sin(a+v*2)*cos(v*2);break;
case 2:r*=1+.2*cos(a*(3+i%4)+v*4);x=250+1.3*r*cos(a);y=120+r*sin(a);break;
case 3:x=70+u*300+65*v;y=178-110*u+58*v+34*sin(11*u+v*3+i);break;
default:x=250+155*sin(2*a+v+i);y=120+92*sin(3*a-v);
}path+=(k?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}
lines+='<path stroke-opacity="'+(.32+.55*v)+'" d="'+path+'"/>'}
return '<svg aria-hidden="true" viewBox="0 0 500 240" style="background:radial-gradient(ellipse,hsl('+h+' 62% 23%),hsl('+h+' 45% 8%))"><g stroke="'+col+'" fill="none" stroke-width="1">'+lines+'</g></svg>'}
let cat='All',limit=6;
function show(i){let [name,c,repo,tech,metric,story,more]=projects[i];modal(cover(i)+'<div><small>'+c+' / '+metric+'</small><h2>'+name+'</h2>'+tech+'<p>'+story+'</p>'+plot(i)+(more?'<p>'+more+'</p>':'')+(repo?'<a target=_blank rel=noopener class=primary href="'+base+repo+'">View on GitHub ↗</a>':'')+'</div>')}
function render(){
let list=projects.map((p,i)=>i).filter(i=>(cat==='All'||projects[i][1]===cat)&&projects[i].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()));
$('sup').textContent='('+list.length+')';grid.innerHTML=list.slice(0,limit).map((i,j)=>{let [n,c,r,t,m]=projects[i];return '<button data-i="'+i+'" class=card style="--delay:'+((j%6)*45)+'ms">'+cover(i)+'<div><b>↗</b><small>'+m+'</small><h3>'+n+'</h3><em>'+t+'</em></div></button>'}).join('')||'<p>No matches. Try another term or category.</p>';
$('#more').hidden=list.length<=limit;$('#more').textContent='Show all '+list.length+' projects ↓'}
for(const c of new Set(['All',...projects.map(p=>p[1])])){let b=document.createElement('button');b.textContent=c;b.className=c===cat?'active':'';b.onclick=()=>{$('.active').classList.remove('active');b.classList.add('active');cat=c;limit=6;render()};$('#filters').append(b)}
grid.onclick=e=>{let b=e.target.closest('button');if(b)show(+b.dataset.i)};search.oninput=()=>{limit=6;render()};$('#more').onclick=()=>{limit=projects.length;render()};render();
if(!reduced){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(35px)'},{opacity:1,transform:'none'}],{duration:750,easing:'ease-out'});io.unobserve(e.target)}}));document.querySelectorAll('section:not(.hero)>h2,article,.cols>div:first-child').forEach(el=>io.observe(el))}
const cv=$('canvas'),ctx=cv.getContext('2d'),pause=$('#pause'),names=['Torus knot','Helix','Orbital'],points=[],N=innerWidth<750?11000:23500;
for(let i=0;i<N;i++){
let a=T*(i%410)/410,b=i*2.39996,d=i%7===0?Math.random():1,r=.32*d+.016*Math.random(),q=1+.4*cos(3*a)+r*cos(b),z=.51*sin(3*a)+r*sin(b),u=i/N*2-1,w=Math.sqrt(1-u*u),v=u*5+(i%2)*PI,s=1.2+.13*cos(7*a+u*6);
points.push([[q*cos(2*a),q*sin(2*a),z],[1.55*u,.72*sin(v)+r*cos(b),.72*cos(v)+r*sin(b)],[s*w*cos(b),s*w*sin(b),s*u],i%9===0?1:0])}
let current=0,last=0,mix=1,time=0,stop=reduced,px=0,py=0,rx=0,ry=0,shown=true,prevTime=0;
function resize(){let k=Math.min(2,devicePixelRatio);cv.width=cv.clientWidth*k;cv.height=cv.clientHeight*k;draw()}
function draw(){
let W=cv.width,H=cv.height,A=.56+sin(time*.5)*.26+py*.55,B=.36+px*.7+time*.18,C=-.35+time*.12,ca=cos(A),sa=sin(A),cb=cos(B),sb=sin(B),cc=cos(C),sc=sin(C),f=mix*mix*(3-2*mix),scale=Math.min(W,H)*.235;
ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
let bins=Array.from({length:20},()=>[]);
for(let p of points){let l=p[last],n=p[current],x=l[0]+f*(n[0]-l[0]),y=l[1]+f*(n[1]-l[1]),z=l[2]+f*(n[2]-l[2]),j=x*cc-y*sc,k=x*sc+y*cc,Y=k*ca-z*sa,Z=k*sa+z*ca,X=j*cb+Z*sb,depth=Z*cb-j*sb,m=scale*(1+.095*depth);
let h=X*.52+Y*.32+sin(time*.6+x)*.4,idx=(h<-.6?0:h<0?1:h<.64?2:3)*5+Math.min(4,Math.max(0,Math.floor((depth+1.8)*1.45)));
bins[idx].push(W*.5+X*m,H*.46+Y*m,p[3])}
bins.forEach((bin,i)=>{let g=i%5;ctx.fillStyle=['#59cbff','#7276ff','#b078ff','#ff89df'][Math.floor(i/5)];ctx.globalAlpha=.3+g*.15;let r=(.006+g*.0017)*scale;for(let t=0;t<bin.length;t+=3){let size=r*(bin[t+2]?1.75:1);ctx.fillRect(bin[t],bin[t+1],size,size)}})
ctx.globalAlpha=.35;ctx.filter='blur(7px)';ctx.drawImage(cv,0,0);ctx.filter='none';ctx.globalAlpha=1}
function tick(t){let dt=Math.min(.05,(t-prevTime)/1000);if(shown&&dt>.023&&(!stop||mix<1)){if(!stop)time+=dt;px+=(rx-px)*.075;py+=(ry-py)*.075;mix=Math.min(1,mix+dt*.9);draw();prevTime=t}requestAnimationFrame(tick)}
function shift(k){last=current;current=(current+3+k)%3;mix=stop?1:0;$('#shape').textContent='0'+(current+1)+' / '+names[current];draw()}
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);function label(){pause.textContent=stop?'▶':'Ⅱ';pause.setAttribute('aria-label',stop?'Play animation':'Pause animation')}pause.onclick=()=>{stop=!stop;label()};label();
cv.onpointermove=e=>{rx=e.offsetX/cv.clientWidth*2-1;ry=e.offsetY/cv.clientHeight*2-1};cv.onpointerleave=()=>rx=ry=0;
new IntersectionObserver(es=>shown=es[0].isIntersecting).observe(cv);onresize=resize;resize();requestAnimationFrame(tick);
function plot(i){
const repo=projects[i][2];
let data={
'demand-forecasting':['Daily error · units, lower is better',['Weekly baseline',13.33],['Ridge regression',9.85]],
'customer-churn-analysis':['Churn by contract · %',['Monthly',38.89],['One year',8.41],['Two years',4.93]],
'offer-experiment':['Conversion rate · %',['Control',11.80],['Offer',13.03]],
'model-drift-monitoring':['ROC AUC · higher is better',['Reference',0.826],['Shifted cohort',0.534]]
}[repo];if(!data)return '';let [title,...rows]=data,max=repo==='model-drift-monitoring'?1:Math.max(...rows.map(r=>r[1]));
return '<figure><small>'+title+'</small>'+rows.map(([name,val])=>'<label>'+name+'<strong>'+val+'</strong></label><aside><i style="width:'+val/max*100+'%"></i></aside>').join('')+'<figcaption>Simulated data</figcaption></figure>'}

const voice=$('#voice'),bubble=$('#caption'),guide=$('#guide'),synth=window.speechSynthesis;
let enabled=false,timer,hide,seq=0,activeEl;
const intro='Hi, I’m Sridhar. I’m a Data Science and AI intern at Besant Technologies, from Dharmapuri in Tamil Nadu. Hover over my projects to hear what I built.';
function halt(){seq++;clearTimeout(hide);if(synth&&enabled)synth.cancel();guide.classList.remove('talk');bubble.hidden=true}
function tell(line){
 halt();let id=seq;bubble.textContent=line;bubble.hidden=false;guide.classList.add('talk');
 function done(){if(id!==seq)return;guide.classList.remove('talk');hide=setTimeout(()=>bubble.hidden=true,2200)}
 hide=setTimeout(done,Math.max(3200,line.length*(enabled?110:48)));
 if(enabled&&synth){let u=new SpeechSynthesisUtterance(line);u.lang='en-IN';u.rate=1;u.onend=()=>{if(seq===id){clearTimeout(hide);done()}};u.onerror=()=>{if(seq===id){bubble.textContent=line+' (Audio unavailable)';enabled=false;buttonText()}};synth.speak(u)}
}
function buttonText(){voice.setAttribute('aria-pressed',String(enabled));voice.querySelector('span').textContent=enabled?'Mute voice':synth?'Hear my intro':'Read my intro'}
buttonText();voice.onclick=()=>{clearTimeout(timer);halt();if(enabled)enabled=false;else{enabled=!!synth;tell(intro)}buttonText()};
function describe(el){
 if(el.matches('.card')){let a=projects[el.dataset.i];return a[0]+'. '+a[5]}
 if(el.matches('article'))return el.querySelector('h3').textContent+' at '+el.lastChild.textContent+'. '+el.querySelector('small').textContent;
 if(el.matches('.bio'))return 'I’m studying Artificial Intelligence and Data Science at Shreenivasa Engineering College. I graduate in 2027.';
 if(el.matches('#contact h2,.email'))return 'I’m open to opportunities in data science and analytics. You can reach me by email or on LinkedIn.';
 if(el.matches('#work h2'))return 'Start with my demand forecast, sales dashboard and customer churn analysis. You can also filter by data science, analytics, apps or web development.';
 if(el.matches('p'))return el.innerText;
 return intro
}
function focusItem(e){
 const el=e.target.closest('.portrait,.copy h1,.copy h2,.bio,.card,article,#about p,.copy p,#contact h2,.email,#work h2');
 if(el===activeEl)return;activeEl=el;clearTimeout(timer);if(!el||D.open)return;
 timer=setTimeout(()=>tell(describe(el)),e.type==='pointerdown'?0:480)
}
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')focusItem(e)});
document.addEventListener('focusin',focusItem);
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')focusItem(e)});
document.addEventListener('click',()=>{if(D.open&&!D.contains(guide)){clearTimeout(timer);halt();if(enabled&&D.querySelector('p')){D.append(guide);tell(D.querySelector('h2').textContent+'. '+D.querySelector('p').textContent)}}});
D.addEventListener('close',()=>{halt();document.body.append(guide)});document.addEventListener('keydown',e=>{if(e.key==='Escape')halt()});document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
