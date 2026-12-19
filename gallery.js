document.querySelector('#reel')?.remove();
const grid=document.querySelector('#grid');
const projects=[['JawFit','v0.jpg'],['HoloPath','v1.jpg'],['Haptic Echo','c2.jpg'],['Xylo','v3.jpg'],['NomadGo + More','v4.jpg']];
grid.innerHTML='<div class=track>'+projects.map(([n,img],i)=>`<button class=tile><span class=thumb><img src=art/${img}></span><span class=meta><strong>${n}</strong><span class=num>0${i+1}</span></span></button>`).join('')+'</div>';
