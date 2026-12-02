const drops = [
  {id:'sneaker-drop', name:'Sneaker Drop', words:['SNEAKER','DROP'], circle:'#9d5e9a', blue:'#100e61', paper:'transparent', caption:'LIMITED RELEASE', lines:['Fresh silhouettes, classic attitude.','A curated drop for sneaker heads','and streetwear purists.']},
  {id:'court-club', name:'Court Club', words:['COURT','CLUB'], circle:'#b4cf79', blue:'#194b3d', paper:'#fcfcf5', caption:'COURT EDITION', lines:['Chalk lines and a flash of green.','High-tops in the colours','of an open-air court.']},
  {id:'night-shift', name:'Night Shift', words:['NIGHT','SHIFT'], circle:'#f3987d', blue:'#50213f', paper:'#fff9f5', caption:'AFTER HOURS', lines:['Coral skies fade into plum.','A late-night colour study','in black ink and canvas.']}
];
const gallery=document.querySelector('#gallery');
const dialog=document.querySelector('dialog');
const menu=dialog.querySelector('nav');
function artwork(d,i){
  const prefix=d.id;
  const image=(name,x,y,w,h)=>`<image href="assets/${name}.png" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const header=i===0?image('title',188,135,720,230):`<rect x="190" y="139" width="716" height="225" rx="113" fill="${d.blue}"/><text x="284" y="237" fill="white" font-size="98" font-weight="1000" letter-spacing="-4">${d.words[0]}<tspan x="285" y="330">${d.words[1]}</tspan></text>`;
  const caption=i===0?image('release',50,1400,550,230):`<text x="59" y="1453" font-weight="900" font-size="48" letter-spacing="-2">${d.caption}</text><text x="60" y="1503" font-size="30">${d.lines.map((s,n)=>`<tspan x="60" dy="${n?36:0}">${s}</tspan>`).join('')}</text><rect x="61" y="1607" width="178" height="12" fill="${d.blue}"/>`;
  return `<svg class="scene" viewBox="0 0 941 1672" aria-hidden="true"><defs>
  <mask id="wave-${prefix}" mask-type="alpha" x="0" y="0" width="941" height="1672" maskUnits="userSpaceOnUse">${image('wave',11,1078,923,282)}</mask>
  <filter id="flow-${prefix}" x="-8%" y="-20%" width="116%" height="140%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".003 .005" numOctaves="1" seed="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>
  </defs><ellipse class="disc" cx="470.5" cy="500" rx="449.5" ry="461" fill="${d.circle}"/>
  ${image('hash',41,51,155,160)}${image('spark',603,412,97,96)}
  <path fill="${d.blue}" d="M520 585C654 524 784 492 830 542C897 621 607 811 409 838C570 791 790 635 756 563C733 519 608 551 520 585ZM260 700C153 783 100 862 177 870C222 876 273 864 334 849C246 870 161 865 165 818C168 780 218 730 260 700Z"/>
  <ellipse cx="138" cy="1031" rx="92" ry="95.5" fill="${d.circle}"/><ellipse cx="710.5" cy="1099" rx="122" ry="128" fill="${d.circle}"/>
  <g class="pair">${image('hightops',225,355,335,763)}</g>${header}
  <g filter="url(#flow-${prefix})"><g mask="url(#wave-${prefix})"><rect x="10" y="1077" width="925" height="284" fill="${d.blue}"/></g></g>${caption}</svg>`;
}
const scenes=drops.map((d,i)=>{
  const prev=drops[(i+2)%3],next=drops[(i+1)%3];
  const section=document.createElement('section');
  section.className='collection';section.id=d.id;section.setAttribute('aria-label',d.name);
  section.style.setProperty('--back',d.paper);section.style.setProperty('--blue',d.blue);
  const link=(cls,target)=>`<a class="hit ${cls}" href="#${target.id}" aria-label="Перейти к коллекции ${target.name}"><span>${target.name}</span></a>`;
  section.innerHTML=`<article class="poster"><h1 class="sr">${d.name}</h1><p class="sr" lang="en">${d.caption}. ${d.lines.join(' ')}</p>${artwork(d,i)}<button class="hit menu" aria-label="Все коллекции" aria-haspopup="dialog"><span>Коллекции</span></button>${link('prev',prev)}${link('next',next)}${link('sparklink',next)}</article>`;
  gallery.append(section);section.querySelector('button').onclick=()=>dialog.showModal();
  menu.insertAdjacentHTML('beforeend',`<a href="#${d.id}" style="--swatch:${d.circle}">${d.name}</a>`);
  return {section,warp:section.querySelector('feDisplacementMap')};
});
dialog.querySelector('.close').onclick=()=>dialog.close();
menu.onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let pending=false;
function update(){
  pending=false;
  for(const {section,warp} of scenes){
    const box=section.getBoundingClientRect();
    const progress=reduce.matches?0:Math.min(1,Math.max(-1,-box.top/box.height));
    section.style.setProperty('--zoom',1+Math.max(0,progress)*.115);
    warp.setAttribute('scale',String(progress*86));
  }
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduce.addEventListener('change',schedule);update();
