const projects=[
['JawFit','UX / Product Design',2,7,'A wearable and companion app turn jaw activity into feedback for daily exercises, family support and clinical follow-up.'],
['HoloPath','Service / Circular Design',8,12,'An immersive sandbox connects migrant children with school and community support through play.'],
['Haptic Echo','Installation / Critical Design',13,18,'Inspired by my grandmother’s Alzheimer’s, a robotic hand traces a familiar palm-writing game. What gets lost when a machine takes over the gesture?'],
['Xylo','HMI / Interaction Design',19,24,'An adaptive steering wheel and driving display explore how people can relax while staying aware of what an intelligent vehicle is doing.'],
['NomadGo','Transportation / Future Design',25,27,'A mobile space for living, working and resting on the move, followed by selected product and interaction studies.'],
['BMW','Automotive HMI',29,34,'A BMW in-car interaction and display concept.']]
let active=-1
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const titles=['JawFit','HoloPath','Haptic Echo','Xylo','NomadGo','BMW']
const types=['UX Design','Service Design','HCI','Automotive HMI','Transportation Design','Automotive HMI']
const photos=["jawfit.jpg?v=21","holopath.jpg","echo.jpg","xylo.png","nomadgo.jpg","bmw-cover.png"]
const blurbs=[
'A wearable and an app help people track jaw movement and practice exercises at home.',
'A shared space where migrant children can explore a new community through play.',
'Inspired by my grandmother’s Alzheimer’s, I built a machine that writes on a palm. Can it convey the warmth of a familiar hand?',
'A steering wheel that changes shape explores how drivers share control with an intelligent vehicle.',
'A mobile space for living, working and resting between destinations.',
'A BMW in-car interaction and display concept.'
]
const track=document.createElement('div')
track.className='track'
grid.append(track)
const tiles=projects.map((project,i)=>{
 const b=document.createElement('button')
 b.className='tile'
 b.innerHTML='<span class="thumb"><img alt="" src="art/'+(i===5?'bmw-cover.png':(i===2?'c':'v')+i+'.jpg')+'"></span><span class="meta"><strong>'+titles[i]+'</strong><span class="num">'+String(i+1).padStart(2,'0')+'</span></span>'
 track.append(b)
 b.onpointermove=e=>{if(e.pointerType==='mouse'&&!intro.open)go(i)}
 b.onfocus=()=>{if(b.matches(':focus-visible'))go(i)}
 b.onclick=e=>{
  if(e.pointerType==='touch'&&active!==i){go(i);feature.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});return}
  show(i)
 }
 if(!reduced.matches)b.animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:500,delay:i*65,fill:'backwards'})
 const pre=new Image();pre.src='art/'+photos[i]
 return b
})
function pixelReveal(img){
 img.style.visibility='hidden'
 function start(){
  img.style.visibility=''
  if(!img.isConnected || !img.naturalWidth || reduced.matches)return
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  cover.append(canvas)
  const focus=parseFloat(cover.style.getPropertyValue('--focus'))/100
  const begin=performance.now()
  let last=-1
  function draw(){
   if(!canvas.isConnected)return
   const t=(performance.now()-begin)/1250
   if(t>=1 || reduced.matches){canvas.remove();return}
   const step=Math.floor(t*12)
   if(step!==last){
    last=step
    const block=32*Math.pow(2,-step/2)
    canvas.width=Math.max(1,Math.round(cover.clientWidth/block))
    canvas.height=Math.max(1,Math.round(cover.clientHeight/block))
    const ratio=cover.clientWidth/cover.clientHeight
    const w=Math.min(img.naturalWidth,img.naturalHeight*ratio),h=w/ratio
    ctx.drawImage(img,(img.naturalWidth-w)/2,(img.naturalHeight-h)*focus,w,h,0,0,canvas.width,canvas.height)
   }
   canvas.style.opacity=Math.min(1,(1-t)/.38)
   requestAnimationFrame(draw)
  }
  draw()
 }
 if(img.complete)start()
 else {img.onload=start;img.onerror=start}
}
function go(n){
 const i=(n+projects.length)%projects.length
 if(active===i)return
 active=i
 const tileBox=tiles[i].getBoundingClientRect()
 const bounds=track.getBoundingClientRect()
 if(tileBox.left<bounds.left-1||tileBox.right>bounds.right+1){
  track.scrollBy({left:tileBox.left<bounds.left?tileBox.left-bounds.left:tileBox.right-bounds.right,behavior:reduced.matches?'instant':'smooth'})
 }
 tiles.forEach((tile,j)=>tile.classList.toggle('selected',i===j))
 cover.style.setProperty('--focus',['50%','52%','10%','50%','80%','50%'][i]||'50%')
 cover.innerHTML='<img src="art/'+photos[i]+'" alt="">'
 copy.innerHTML='<span class="kicker">TYPE　/　'+types[i]+'</span><span class="title">'+titles[i]+'</span><span class="desc">'+blurbs[i]+'</span><span class="more">VIEW PROJECT</span>' 
 feature.setAttribute('aria-label','Open '+titles[i])
 if(reduced.matches)return
 const easing='cubic-bezier(.19,1,.22,1)'
 pixelReveal(cover.firstChild)
 Array.from(copy.children).forEach((el,j)=>el.animate([{opacity:0,transform:'translateY(18px)',filter:'blur(7px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:480,delay:j*45,easing,fill:'backwards'}))
}
const intro=document.querySelector('#reel')
intro.showModal()
async function enterGallery(){
 if(!reduced.matches){
  intro.classList.add('expose')
  const frame=intro.querySelector('[data-no="03A"]')
  const roll=frame.closest('.roll')
  const stage=intro.querySelector('#enter')
  const rect=frame.getBoundingClientRect()
  const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2
  const dx=innerWidth/2-cx,dy=innerHeight/2-cy
  const tilt=parseFloat(getComputedStyle(roll).rotate)
  const zoom=Math.min(innerWidth*.84/frame.offsetWidth,innerHeight*.76/roll.offsetHeight)
  stage.style.transformOrigin=cx+'px '+cy+'px'
  // Track the frame across the whole sheet with one continuous camera move.
  const path=Array.from({length:81},(_,i)=>{
   const t=i/80
   const ease=u=>u*u*u*(10-15*u+6*u*u)
   const pan=ease(t),push=ease(t*t*.38+t*.62)
   const x=dx*pan-innerWidth*.055*Math.sin(Math.PI*pan)
   const y=dy*(1-(1-pan)**1.55)
   return {transform:'translate('+x+'px,'+y+'px) rotate('+(-tilt*pan)+'deg) scale('+zoom**push+')'}
  })
  await stage.animate(path,{duration:1000,fill:'forwards'}).finished
  await new Promise(resolve=>setTimeout(resolve,100))
  const burn=intro.querySelector('.burn')
  burn.animate([
   {opacity:0,transform:'translateX(-45%)'},
   {opacity:.45,offset:.17,transform:'translateX(-26%)'},
   {opacity:.98,offset:.32,transform:'translateX(0)'},
   {opacity:.72,offset:.49,transform:'translateX(6%)'},
   {opacity:0,transform:'translateX(30%)'}
  ],{duration:260,fill:'forwards'})
  await intro.animate([
   {clipPath:'inset(0)',filter:'brightness(1)'},
   {clipPath:'inset(0)',filter:'brightness(2.4)',offset:.48},
   {clipPath:'inset(51% 0)',filter:'brightness(.6)'}
  ],{duration:260,fill:'forwards'}).finished
  await new Promise(resolve=>setTimeout(resolve,100))
 }
 go(0)
 if(!reduced.matches)await intro.animate([{opacity:1},{opacity:0}],{duration:300,easing:'ease-out',fill:'forwards'}).finished
 intro.close()
}
intro.oncancel=e=>e.preventDefault()
setTimeout(enterGallery,reduced.matches?0:2000)
pet.onclick=()=>{location.reload()}
feature.onclick=()=>show(active)
feature.onpointermove=e=>{
 if(reduced.matches||e.pointerType!=='mouse')return
 const r=feature.getBoundingClientRect()
 cover.style.transform='translate('+((.5-e.clientX/innerWidth)*2)+'%,'+((.5-(e.clientY-r.top)/r.height)*2)+'%)'
}
feature.onpointerleave=()=>cover.style.transform='' 
works.onclick=()=>{grid.scrollIntoView({block:'nearest'});feature.focus({preventScroll:true})}
let startX
feature.addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true})
feature.addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-startX
 if(Math.abs(dx)>50){e.preventDefault();go(active-Math.sign(dx))}
},{passive:false})
function panel(html){
 detail.classList.remove("profile");content.innerHTML=html
 if(!detail.open)detail.showModal()
 detail.scrollTop=0
}
const filmURL='https://www.youtube.com/watch?v=BMfMM2zj0UU'
function film(){
 const local=location.protocol==='file:'
 const label='<span>▶ Play film'+(local?' on YouTube':'')+'</span>'
 const poster=local?'<a class="poster" target="_blank" rel="noopener" href="'+filmURL+'">'+label+'</a>':'<button class="poster">'+label+'</button><a class="external" href="'+filmURL+'" target="_blank" rel="noopener">Watch on YouTube</a>'
 return '<div class="film">'+poster+'</div>'
}
detail.addEventListener('close',()=>content.querySelector('iframe')?.remove())
function show(i){
 go(i)
 const [name,type,start,end,desc]=projects[i]
 panel('<em>'+String(i+1).padStart(2,'0')+' / '+type+'</em><h2>'+name+'</h2><p>'+desc+'</p>'+(i===2?film():'')+
 (i===5?'<div class="bmw-story"><p>As an HMI Design Intern at BMW Skylab, I was immersed in the challenge of future mobility, exploring HCI through hands-on research, design, and testing. This experience was crucial for me in spearheading UX innovations for next-generation vehicles. And I’m extremely excited to be involved in the design of the new generation of BMW car infotainment system. This is an opportunity that I have been dreaming of for a long time.</p><div class="bmw-photos"><img src="art/bmw-1.jpg" alt="At BMW Group"><img src="art/bmw-2.jpg" alt="BMW team outing"><img src="art/bmw-3.jpg" alt="At the driving simulator"></div></div>':
 Array.from({length:end-start+1},(_,j)=>'<article><img loading=lazy alt="'+name+' — '+(j+1)+'" src="art/'+(start+j)+'.jpg"></article>').join('')+
 '')+
 '<button id=next>Next → '+projects[(i+1)%projects.length][0]+'</button>')
 const play=content.querySelector('button.poster')
 if(play)play.onclick=()=>{
  play.outerHTML='<iframe title="Haptic Echo installation film" src="https://www.youtube-nocookie.com/embed/BMfMM2zj0UU?autoplay=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
 }
 document.querySelector('#next').onclick=()=>show((i+1)%projects.length)
}
content.onclick=e=>{if(e.target.closest('article')&&e.target.tagName==='IMG')e.target.classList.toggle('zoom')}
list.onclick=()=>panel('<h2>Index</h2>'+projects.map(([name,type],i)=>'<button style="display:block;font-size:clamp(22px,4vw,65px)" onclick="show('+i+')"><em>'+String(i+1).padStart(2,'0')+'</em> '+name+' ↗</button>').join(''))
bio.onclick=()=>{
 panel(`<h2>Hi, I’m Zyan.</h2>
 <div class="story">
 <img class="portrait" src="art/zihan.jpg" alt="Zyan outdoors in a yellow jacket">
 <p><strong>I design interactions you can feel, hear and see.</strong> From automotive design to wearable technology, I’m interested in how small cues help people know what to do next.</p>
 </div>
 <h3>Experience</h3>
 <div class="row"><strong>Insta360</strong><div>Product Manager<span>I designed light and audio cues for screenless capture on smart glasses and worked on AI framing.</span></div><time>Jul – Nov 2026</time></div>
 <div class="row"><strong>BMW Beijing R&amp;D Center</strong><div>UX Designer<span>I led a concept that turns music into a visual story inside a parked or charging car.</span></div><time>Aug 2025 – Feb 2026</time></div>
 <div class="row"><strong>NIO</strong><div>Smart Cockpit Product Manager<span>I interviewed 15 drivers and mapped over 50 types of places to help NOMI answer questions about landmarks outside the car.</span></div><time>Aug – Oct 2024</time></div>
 <h3>Education</h3>
 <div class="row"><strong>The University of Hong Kong</strong><div>MSc in Innovative Design and Technology</div><time>2026 – 2027</time></div>
 <div class="row"><strong>Shanghai Normal University</strong><div>BA in Product Design</div><time>2022 – 2026</time></div>
 <div class="contact"><a href="mailto:zihanwang477@gmail.com">zihanwang477@gmail.com ↗</a><a href="resume.pdf" download>Résumé ↓</a></div>`)
 detail.classList.add('profile')
 if(!reduced.matches)content.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'})
}
back.onclick=closeBtn.onclick=()=>detail.close()
onkeydown=e=>{
 if(intro.open||detail.open)return
 if(e.key==='ArrowRight')go(active+1)
 if(e.key==='ArrowLeft')go(active-1)
 if(e.key==='Enter'&&e.target===document.body)show(active)
}
