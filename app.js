const $=id=>document.getElementById(id)
const icons={
pen:'M4 16L16 4Q18 2 21 6L8 19L3 20Z M14 6L18 10',
undo:'M9 5L3 11L9 17M4 11H14Q21 11 21 19',redo:'M15 5L21 11L15 17M20 11H10Q3 11 3 19',
help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9C9 5 16 5 15 10Q15 11 12 13V14M12 17h.1',
download:'M12 3V15M7 10L12 15L17 10M4 15V20H20V15',
Characters:'M20 13A8 8 0 1 1 4 13A8 8 0 1 1 20 13M4 10C-2 6 6 0 9 5M15 5C18 0 26 6 20 10M9 12v1M15 12v1M10 16q2 2 4 0',
Props:'M12 2L22 8V17L12 22L2 17V8ZM2 8L12 13L22 8M12 13V22M7 5L17 10',
Scenes:'M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM3 17L9 11L13 15L16 12L21 17M16 7a1 1 0 1 0 0.01 0',
move:'M4 3L21 12L14 14L11 21Z',hand:'M6 13V7Q8 4 10 7V13V4Q12 1 14 4V13V6Q16 3 18 6V13V9Q21 7 21 10V15Q20 24 10 21L3 14Q1 10 6 13Z',
text:'M4 8V4H20V8M12 4V20M8 20H16',copy:'M9 9H21V21H9ZM5 15H3V3H15V5',
flip:'M12 2V22M8 6L2 18H8ZM16 6L22 18H16Z',trash:'M3 6H21M9 6V3H15V6M5 6L7 21H17L19 6M10 10V17M14 10V17',
minus:'M5 12H19',plus:'M5 12H19M12 5V19',fit:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',
rotate:'M20 10A8 8 0 1 0 19 16M20 4V10H14',
play:'M6 4L20 12L6 20Z',pause:'M6 5H10V19H6ZM14 5H18V19H14Z',
start:'M5 5V19M19 5L9 12L19 19Z',end:'M19 5V19M5 5L15 12L5 19Z',
loop:'M16 2L20 6L16 10M20 6H7Q3 6 3 11M8 22L4 18L8 14M4 18H17Q21 18 21 13',
key:'M10 3L19 12L10 21L1 12ZM16 5H23M19.5 1.5V8.5',
spark:'M10 4Q11 13 19 13Q11 14 10 22Q9 14 1 13Q9 13 10 4ZM19 2V8M16 5H22',
eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1 -6 0a3 3 0 1 1 6 0',close:'M5 5L19 19M19 5L5 19'}
function icon(k){
 const opacity=['play','pause','start','end','move'].includes(k)?1:.14
 return '<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" fill-opacity="'+opacity+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
}
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
const art={...cast,...props}, esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const drawing=a=>a.text?'<text x="120" y="177" fill="white" stroke-width="6" paint-order="stroke" font-family="sans-serif" font-size="78" font-weight="900" text-anchor="middle" textLength="230" lengthAdjust="spacingAndGlyphs">'+esc(a.text)+'</text>':art[a.name]
const group=body=>'<g stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</g>'
const thumb=a=>'<svg viewBox="0 0 240 300">'+group(drawing(a))+'</svg>'
const pose=(t,x,y,r=0,s=1)=>({t,x,y,r,s})
let project={name:'Beach Party',duration:5,tween:true,scene:'Beach',actors:[
 {name:'Tux Frog',keys:[pose(0,330,305),pose(1.25,395,219,14),pose(2.5,430,305),pose(3.75,345,238,-12),pose(5,330,305)]},
 {name:'Beach Flamingo',keys:[pose(0,630,270,0,1.22),pose(2.5,670,251,-12,1.28),pose(5,630,270,0,1.22)]}
]}
try{project=JSON.parse(localStorage.simpleflip)||project}catch{}
let selected=0,t=0,playing=false,loop=true,pan=false,zoom=1,dx=0,dy=0,drag=null,historyBack=[],future=[]
const active=()=>project.actors[selected],clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
function save(){
 try{localStorage.simpleflip=JSON.stringify(project)}catch{$('name').title='Browser storage unavailable'}
}
function stop(){playing=false;$('play').innerHTML=icon('play');draw()}
function remember(){
 stop()
 historyBack.push(JSON.stringify(project))
 if(historyBack.length>80)historyBack.shift()
 future=[]
}
function edit(task){remember();task();refresh()}
function restore(from,to){
 if(!from.length)return
 stop()
 to.push(JSON.stringify(project));project=JSON.parse(from.pop());selected=Math.min(selected,project.actors.length-1);refresh()
}
$('undo').onclick=()=>restore(historyBack,future)
$('redo').onclick=()=>restore(future,historyBack)
$('rename').onclick=()=>$('name').select()
$('name').onchange=e=>edit(()=>project.name=e.target.value.trim()||'Untitled')
function sample(a,time){
 const end=a.keys.findIndex(k=>k.t>time)
 if(end<0)return {...a.keys.at(-1)}
 if(!end)return {...a.keys[0]}
 const first=a.keys[end-1],last=a.keys[end],u=(time-first.t)/(last.t-first.t)
 const p={...first}
 if(project.tween)for(const k of ['x','y','r','s'])p[k]+=(last[k]-first[k])*u*u*(3-2*u)
 return p
}
function setPose(a,p){
 a.keys=a.keys.filter(k=>k.t!==t).concat({...p,t}).sort((a,b)=>a.t-b.t)
}
const transform=(p,a)=>'translate('+p.x+' '+p.y+') rotate('+p.r+') scale('+(a.flip?-p.s:p.s)+' '+p.s+')'
function content(a){
 return '<g transform="translate(-120 -150)">'+(!a.text&&cast[a.name]?oval(120,289,91,10,'#57302133'):'')+group(drawing(a))+'</g>'
}
function draw(){
 const a=active()
 project.actors.forEach((o,i)=>$('actor'+i)?.setAttribute('transform',transform(sample(o,t),o)))
 $('box').hidden=!a||a.hidden||playing||pan
 if(!$('box').hidden){
 const p=sample(a,t)
 Object.assign($('box').style,{width:25*p.s+'%',height:(a.text?100:300)*p.s/5.4+'%',left:p.x/9.6+'%',top:p.y/5.4+'%',transform:'translate(-50%,-50%) rotate('+p.r+'deg)'})
 }
 $('time').textContent=t.toFixed(2)+'s'
 $('needle').style.left='calc(var(--side) + (100% - var(--side) - var(--end)) * '+t/project.duration+')'
 const existing=a?.keys.some(k=>k.t===t)
 $('key').innerHTML=icon('key')+(existing?'Remove keyframe':'Add keyframe')
 $('key').title=existing?'Remove keyframe':'Add keyframe'
 $('key').disabled=!a||a.hidden||playing||(existing&&a.keys.length===1)
}
function refresh(){
 save()
 $('name').value=project.name
 $('undo').disabled=!historyBack.length;$('redo').disabled=!future.length
 for(const k of ['duplicate','flip','delete'])$(k).disabled=!active()
 $('duration').textContent=project.duration.toFixed(2)+'s'
 $('tween').classList.toggle('active',project.tween)
 $('tween').setAttribute('aria-pressed',project.tween)
 $('picture').innerHTML=scenes[project.scene]+project.actors.map((a,i)=>a.hidden?'':'<g id="actor'+i+'" data-actor="'+i+'"><rect x="-120" y="-'+(a.text?50:150)+'" width="240" height="'+(a.text?100:300)+'" fill="transparent"/>'+content(a)+'</g>').join('')
 t=Math.min(t,project.duration)
 const n=project.duration
 let ticks=''
 for(let i=0;i<=n*5;i++){
 const step=n>15?5:n>7?2:innerWidth<650?2:1
 const left='style="left:'+i*20/n+'%"'
 ticks+=i%(5*step)===0||i===n*5?'<small '+left+'>'+i/5+'s</small>':'<u '+left+'></u>'
 }
 $('ruler').innerHTML='<span>Layers</span><div class="scale">'+ticks+'</div>'
 $('tracks').innerHTML=project.actors.map((a,i)=>'<div data-row="'+i+'" class="row '+(i===selected?'selected':'')+'"><div class="label">'+thumb(a)+'<span>'+esc(a.name)+'</span><button title="'+(a.hidden?'Show':'Hide')+' layer" style="opacity:'+(a.hidden?.35:1)+'">'+icon('eye')+'</button></div><div class="lane">'+a.keys.map(k=>'<div class="diamond" data-time="'+k.t+'" style="left:'+100*k.t/n+'%"></div>').join('')+'</div></div>').join('')
 draw();edges()
}
function edges(){
 document.querySelectorAll('.scroll').forEach(el=>{
 el.style.setProperty('--top',el.scrollTop?'8px':'0px')
 el.style.setProperty('--bottom',el.scrollHeight-el.scrollTop>el.clientHeight+1?'8px':'0px')
 })
}
document.querySelectorAll('.scroll').forEach(el=>el.onscroll=edges)
function add(a){
 edit(()=>{selected=project.actors.push(a)-1})
 $('tracks').scrollTop=$('tracks').scrollHeight
 mode(false)
}
for(const [tab,items] of Object.entries({Characters:cast,Props:props,Scenes:scenes})){
 const btn=document.createElement('button');btn.innerHTML=icon(tab)+tab;$('tabs').append(btn)
 btn.onclick=()=>{
 for(const b of $('tabs').children)b.classList.toggle('on',b===btn)
 const lib=$('library');lib.innerHTML='';lib.classList.toggle('scenes',items===scenes)
 for(const name in items){
 const card=document.createElement('button')
 card.innerHTML=(items===scenes?'<svg viewBox="0 0 960 540">'+items[name]+'</svg>':thumb({name}))+'<span>'+name+'</span>'
 card.onclick=()=>items===scenes?edit(()=>project.scene=name):add({name,keys:[pose(0,480,270,0,items===props?.65:1)]})
 lib.append(card)
 }
 lib.scrollTop=0;edges()
 }
}
$('tabs').firstChild.click()
function mode(value){
 pan=value;$('workspace').classList.toggle('pan',pan);$('move').classList.toggle('on',!pan);$('hand').classList.toggle('on',pan);draw()
}
$('hand').onclick=()=>mode(true)
$('move').onclick=()=>mode(false)
$('delete').onclick=()=>edit(()=>{project.actors.splice(selected,1);selected=Math.min(selected,project.actors.length-1)})
$('duplicate').onclick=()=>{
 const copy=structuredClone(active());copy.hidden=false;copy.keys.forEach(k=>k.x+=k.x>800?-55:55);add(copy)
}
$('flip').onclick=()=>edit(()=>active().flip=!active().flip)
$('key').onclick=()=>edit(()=>{
 const a=active()
 if(a.keys.some(k=>k.t===t))a.keys=a.keys.filter(k=>k.t!==t)
 else setPose(a,sample(a,t))
})
$('tween').onclick=()=>edit(()=>project.tween=!project.tween)
function view(z){
 zoom=clamp(z,.25,3)
 $('stage').style.transform='translate('+dx+'px,'+dy+'px) scale('+zoom+')'
 $('zoom').textContent=zoom*100+'%'
}
$('plus').onclick=()=>view(zoom+.25)
$('minus').onclick=()=>view(zoom-.25)
$('zoom').onclick=()=>{dx=dy=0;view(1)}
$('fit').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('workspace').onpointerdown=e=>{
 stop()
 const el=e.target.closest('[data-actor]'),handle=e.target.closest('b,em')
 if(pan){drag={pan:true,x:e.clientX-dx,y:e.clientY-dy};return}
 if(!handle){selected=el?Number(el.dataset.actor):-1;refresh()}
 if(!active())return
 const rect=$('stage').getBoundingClientRect(),p=sample(active(),t),unit=960/rect.width
 drag={handle:handle?.tagName,p,unit,x:e.clientX,y:e.clientY,cx:rect.left+p.x/unit,cy:rect.top+p.y/unit}
}
function scrub(x){
 const r=document.querySelector('.scale').getBoundingClientRect()
 t=Math.round(clamp((x-r.left)/r.width,0,1)*project.duration*100)/100;draw()
}
$('timeline').onpointerdown=e=>{
 stop()
 const row=e.target.closest('.row')
 if(row)selected=+row.dataset.row
 if(e.target.closest('button')){edit(()=>active().hidden=!active().hidden);return}
 if(e.target.closest('.diamond'))t=+e.target.dataset.time
 else if(e.target.closest('.lane,.scale')){drag={seek:true};scrub(e.clientX)}
 refresh()
}
window.onpointermove=e=>{
 if(!drag)return
 const d=drag,x=e.clientX,y=e.clientY
 if(d.seek)return scrub(x)
 if(d.pan){dx=x-d.x;dy=y-d.y;view(zoom);return}
 if(!d.changed){if(Math.hypot(x-d.x,y-d.y)<2)return;remember();d.changed=true}
 const p={...d.p}
 if(d.handle==='B')p.s=clamp(p.s*Math.hypot(x-d.cx,y-d.cy)/Math.hypot(d.x-d.cx,d.y-d.cy),.15,3)
 else if(d.handle==='EM')p.r=Math.atan2(x-d.cx,d.cy-y)*180/Math.PI
 else {p.x=clamp(p.x+(x-d.x)*d.unit,0,960);p.y=clamp(p.y+(y-d.y)*d.unit,0,540)}
 setPose(active(),p);draw()
}
window.onpointerup=window.onpointercancel=()=>{if(drag?.changed)refresh();drag=null}
$('start').onclick=()=>{t=0;stop()}
$('end').onclick=()=>{t=project.duration;stop()}
$('loop').onclick=()=>{$('loop').classList.toggle('on',loop=!loop)}
let frame
$('play').onclick=()=>{
 if(playing)return stop()
 if(t>=project.duration)t=0
 const start=performance.now()-t*1000
 playing=true;$('play').innerHTML=icon('pause')
 function tick(now){
 if(!playing)return
 t=Math.max(0,(now-start)/1000)
 if(t>=project.duration){
 if(!loop){t=project.duration;stop();return}
 t%=project.duration
 }
 draw();frame=requestAnimationFrame(tick)
 }
 cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)
}
const modal=document.querySelector('dialog')
function show(title,html){
 stop();$('contents').innerHTML='<h2>'+title+'</h2>'+html;modal.showModal()
}
function input(title,attrs,done){
 show(title,'<form><input required '+attrs+'><button>Done</button></form>')
 const form=$('contents').querySelector('form')
 form.onsubmit=e=>{e.preventDefault();const v=form.elements[0].value.trim();if(v){modal.close();done(v)}}
 form.elements[0].focus()
}
$('duration').onclick=()=>input('Duration in seconds','type="number" min="1" max="30" value="'+project.duration+'"',v=>edit(()=>{
 for(const a of project.actors)for(const k of a.keys)k.t=k.t*v/project.duration
 t=t*v/project.duration;project.duration=+v
}))
$('text').onclick=()=>input('Add text','maxlength="40" placeholder="Your text"',v=>add({name:v,text:v,keys:[pose(0,480,120)]}))
$('help').onclick=()=>show('Animate in three steps','<p>1. Choose a character, then drag it into place.</p><p>2. Click later on the timeline and drag again. Each move creates a diamond keyframe. Use the corners to resize and the round handle to rotate.</p><p>3. Press Space to play. Auto tween smooths the motion between diamonds. Turn it off for sudden changes.</p><p>Click a diamond to edit its pose. Click the duration to change the length of the animation.</p>')
window.onkeydown=e=>{
 if(modal.open||e.target.tagName==='INPUT')return
 if(e.code==='Space'){e.preventDefault();$('play').click()}
 if(e.key==='Delete')$('delete').click()
 if(e.ctrlKey||e.metaKey){
 if(e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
 if(e.key==='y')$('redo').click()
 }
}
function exportSvg(animated){
 const body=project.actors.map(a=>{
 if(a.hidden)return ''
 if(!animated)return '<g transform="'+transform(sample(a,t),a)+'">'+content(a)+'</g>'
 const frames=[...new Set([0,...a.keys.map(k=>k.t),project.duration])].map(time=>sample(a,time))
 const times=[...new Set([0,...a.keys.map(k=>k.t),project.duration])]
 const motion=(type,fn)=>'<animateTransform attributeName="transform" type="'+type+'" values="'+frames.map(fn).join(';')+'" keyTimes="'+times.map(v=>v/project.duration).join(';')+'" dur="'+project.duration+'s" repeatCount="'+(loop?'indefinite':'1')+'" fill="freeze" '+(project.tween?'calcMode="spline" keySplines="'+frames.slice(1).map(()=>'.333333 0 .666667 1').join(';')+'"':'calcMode="discrete"')+'/>'
 return '<g>'+motion('translate',p=>p.x+' '+p.y)+'<g>'+motion('rotate',p=>p.r)+'<g>'+motion('scale',p=>(a.flip?-p.s:p.s)+' '+p.s)+content(a)+'</g></g></g>'
 }).join('')
 const data='<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">'+scenes[project.scene]+body+'</svg>'
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([data],{type:'image/svg+xml'}));link.download=project.name+'.svg';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);modal.close()
}
$('export').onclick=()=>{
 show('Export','<p>Open the downloaded SVG in a browser to view it.</p><button id="animation">Animated SVG</button><button id="still">Current frame SVG</button>')
 $('animation').onclick=()=>exportSvg(true);$('still').onclick=()=>exportSvg(false)
}
window.onresize=refresh
refresh()
