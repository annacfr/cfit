const drops = [
  {id:'sneaker-drop', name:'Sneaker Drop', words:['SNEAKER','DROP'], circle:'#9d5e9a', blue:'#100e61', paper:'transparent', caption:'LIMITED RELEASE', lines:['Fresh silhouettes, classic attitude.','A curated drop for sneaker heads','and streetwear purists.']},
  {id:'court-club', name:'Court Club', words:['COURT','CLUB'], circle:'#b4cf79', blue:'#194b3d', paper:'#fcfcf5', caption:'COURT EDITION', lines:['Chalk lines and a flash of green.','High-tops in the colours','of an open-air court.']},
  {id:'night-shift', name:'Night Shift', words:['NIGHT','SHIFT'], circle:'#f3987d', blue:'#50213f', paper:'#fff9f5', caption:'AFTER HOURS', lines:['Coral skies fade into plum.','A late-night colour study','in black ink and canvas.']}
];
const gallery=document.querySelector('#gallery');
const dialog=document.querySelector('dialog');
const menu=dialog.querySelector('nav');
function artwork(d,i,index){
  const prefix=d.id + index;
  const image=(name,x,y,w,h)=>`<image href="assets/${name}.png" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const header=i===0?image('title',188,135,720,230):`<rect x="190" y="139" width="716" height="225" rx="113" fill="${d.blue}"/><text x="284" y="237" fill="white" font-size="98" font-weight="1000" letter-spacing="-4">${d.words[0]}<tspan x="285" y="330">${d.words[1]}</tspan></text>`;
  const caption=i===0?image('release',50,1400,550,230):`<text x="59" y="1453" font-weight="900" font-size="48" letter-spacing="-2">${d.caption}</text><text x="60" y="1503" font-size="30">${d.lines.map((s,n)=>`<tspan x="60" dy="${n?36:0}">${s}</tspan>`).join('')}</text><rect x="61" y="1607" width="178" height="12" fill="${d.blue}"/>`;
  return `<svg class="scene" viewBox="0 0 941 1672" aria-hidden="true"><defs>
  <mask id="wave-${prefix}" mask-type="alpha" x="0" y="0" width="941" height="1672" maskUnits="userSpaceOnUse">${image('wave',11,1078,923,282)}</mask>
  <filter id="flow-${prefix}" x="-8%" y="-20%" width="116%" height="140%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".003 .005" numOctaves="1" seed="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>
  </defs><ellipse class="disc" cx="470.5" cy="500" rx="449.5" ry="461" fill="${d.circle}"/>
  ${image('hash',41,51,155,160)}${image('spark',603,412,97,96)}
  <path fill="${d.blue}" d="M520 585C654 524 784 492 830 542C897 621 607 811 409 838C570 791 790 635 756 563C733 519 608 551 520 585ZM260 700C153 783 100 862 177 870C222 876 273 864 334 849C246 870 161 865 165 818C168 780 218 730 260 700Z"/>
  <ellipse class="small-disc" cx="138" cy="1031" rx="92" ry="95.5" fill="${d.circle}"/><ellipse class="small-disc" cx="710.5" cy="1099" rx="122" ry="128" fill="${d.circle}"/>
  <g class="pair">${image('hightops',225,355,335,763)}</g>${header}
  <g class="bottom-wave" filter="url(#flow-${prefix})"><g mask="url(#wave-${prefix})"><rect x="10" y="1077" width="925" height="284" fill="${d.blue}"/></g></g>${caption}</svg>`;
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const sequence = [...drops, drops[0]];
const scenes = sequence.map((d, index) => {
  const i = index % drops.length;
  const track = document.createElement('div');
  track.className = 'track';
  track.id = index < drops.length ? d.id : 'encore';
  gallery.append(track);
  const prev=drops[(i+2)%3],next=drops[(i+1)%3];
  const section=document.createElement('section');
  section.className='collection';section.setAttribute('aria-label',d.name);
  section.style.setProperty('--back',d.paper);section.style.setProperty('--blue',d.blue);
  const link=(cls,target)=>`<a class="hit ${cls}" href="#${target.id}" aria-label="Перейти к коллекции ${target.name}"><span>${target.name}</span></a>`;
  section.innerHTML=`<article class="poster"><h1 class="sr">${d.name}</h1><p class="sr" lang="en">${d.caption}. ${d.lines.join(' ')}</p>${artwork(d,i,index)}<button class="hit menu" aria-label="Все коллекции" aria-haspopup="dialog"><span>Коллекции</span></button>${link('prev',prev)}${link('next',next)}${link('sparklink',next)}</article>`;
  track.append(section);section.querySelector('button').onclick=()=>dialog.showModal();
  if (index < drops.length) menu.insertAdjacentHTML('beforeend',`<a href="#${d.id}" style="--swatch:${d.circle}">${d.name}</a>`);
  return {track, section, poster:section.querySelector('.poster'), warp:section.querySelector('feDisplacementMap')};
});
dialog.querySelector('.close').onclick=()=>dialog.close();
menu.onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});


const ns = 'http://www.w3.org/2000/svg';
const liquid = document.createElementNS(ns, 'svg');
liquid.classList.add('liquid');
liquid.setAttribute('aria-hidden', 'true');
const wholeCircle = document.createElementNS(ns, 'ellipse');
const halves = [0,1].map(() => document.createElementNS(ns, 'path'));
liquid.append(wholeCircle, ...halves);
gallery.append(liquid);

const waveLayer = document.createElement('div');
waveLayer.className = 'wave-transition';
waveLayer.setAttribute('aria-hidden', 'true');
waveLayer.innerHTML = `<svg viewBox="0 0 941 1672">
  <defs>
    <mask id="transition-wave-mask" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="941" height="1672">
      <image href="assets/wave.png" x="11" y="1078" width="923" height="282"/>
    </mask>
    ${[0,1,2].map(i => `<clipPath id="wave-piece-${i}"><rect x="${i*314}" y="1070" width="314" height="300"/></clipPath>`).join('')}
  </defs>
  <g class="wave-spin">
    ${[0,1,2].map(i => `<g class="wave-fragment"><g clip-path="url(#wave-piece-${i})"><g mask="url(#transition-wave-mask)"><rect x="0" y="1070" width="941" height="300"/></g></g></g>`).join('')}
  </g>
</svg>`;
gallery.append(waveLayer);
const waveSpin = waveLayer.querySelector('.wave-spin');
const fragments = [...waveLayer.querySelectorAll('.wave-fragment')];

function ease(value, start, end) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t*t*(3-2*t);
}

function mix(a, b, t) {
  return a + (b-a)*t;
}

function mixColour(from, to, t) {
  const channels = [1,3,5].map(offset =>
    Math.round(mix(parseInt(from.slice(offset,offset+2),16), parseInt(to.slice(offset,offset+2),16), t))
  );
  return `rgb(${channels.join(',')})`;
}

// Match the two halves of the original ellipse, then round each half into a disc.
function halfOutline(side, amount, cx, cy, rx, ry, destination) {
  const start = side === 0 ? Math.PI : 0;
  const points = [];
  for (let step = 0; step <= 64; step++) {
    const u = step/64;
    const arc = Math.min(u/.75,1);
    const angle = start + Math.PI*arc;
    let x = Math.cos(angle);
    let y = Math.sin(angle);
    if (u > .75) {
      x = Math.cos(start+Math.PI) * (1-2*(u-.75)/.25);
      y = 0;
    }
    const roundAngle = start+2*Math.PI*u;
    const targetX = destination.x + Math.cos(roundAngle)*destination.rx;
    const targetY = destination.y + Math.sin(roundAngle)*destination.ry;
    points.push(`${step === 0 ? 'M' : 'L'}${mix(cx+x*rx,targetX,amount).toFixed(2)} ${mix(cy+y*ry,targetY,amount).toFixed(2)}`);
  }
  return points.join(' ')+'Z';
}

let frame = 0;
let active = -1;
function render() {
  frame = 0;
  if (reduce.matches) {
    for (const {section} of scenes) {
      section.inert = false;
      section.style.removeProperty('--zoom');
      section.style.removeProperty('--small-opacity');
      section.style.removeProperty('--small-fill');
      section.style.removeProperty('--wave-opacity');
    }
    active = -1;
    return;
  }
  const stride = scenes[1].track.offsetTop - scenes[0].track.offsetTop;
  const position = Math.max(0, Math.min(drops.length, scrollY/stride));
  const index = Math.min(drops.length-1, Math.floor(position));
  const t = position-index;
  const current = t < .46 ? index : index+1;
  if (active !== current) {
    scenes.forEach(({section}, i) => {
      section.classList.toggle('visible',i === current);
      section.inert = i !== current;
    });
    active = current;
  }
  const scene = scenes[current];
  const box = scene.poster.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const height = scene.section.clientHeight;
  const unit = box.width/941;
  const cx = box.left+470.5*unit;
  const cy = box.top+500*unit;
  const rx = 449.5*unit;
  const ry = 461*unit;
  const cover = Math.hypot(width/2,Math.max(cy,height-cy))*1.15;
  const grow = ease(t,.035,.44);
  const split = ease(t,.47,.91);
  const colour = mixColour(drops[index].circle,drops[(index+1)%drops.length].circle,ease(t,.88,.99));
  const circleX = mix(rx,cover,grow);
  const circleY = mix(ry,cover,grow);
  const destinations = [
    {x:box.left+138*unit,y:box.top+1031*unit,rx:92*unit,ry:95.5*unit},
    {x:box.left+710.5*unit,y:box.top+1099*unit,rx:122*unit,ry:128*unit}
  ];

  scene.section.style.setProperty('--zoom',current === index ? circleX/rx : 1);
  scene.section.style.setProperty('--small-opacity',current === index ? 1 : ease(t,.96,1));
  scene.section.style.setProperty('--small-fill',current === index ? drops[index].circle : colour);
  scene.section.style.setProperty('--wave-opacity',current === index ? 1-ease(t,.025,.09) : ease(t,.7,.9));
  scene.warp.setAttribute('scale',String(45*Math.sin(Math.PI*t)));
  liquid.style.opacity = ease(t,.035,.25)*(1-ease(t,.96,1));
  liquid.style.fill = colour;
  wholeCircle.style.display = split === 0 ? '' : 'none';
  wholeCircle.setAttribute('cx',cx);
  wholeCircle.setAttribute('cy',cy);
  wholeCircle.setAttribute('rx',circleX);
  wholeCircle.setAttribute('ry',circleY);
  halves.forEach((half,i) => {
    half.style.display = split === 0 ? 'none' : '';
    half.setAttribute('d',halfOutline(i,split,cx,cy,circleX,circleY,destinations[i]));
  });

  // Only the bottom wave spins. Its three pieces separate as the circle opens.
  const spin = ease(t,.025,.68);
  const fracture = ease(t,.36,.78);
  waveLayer.style.left = `${box.left}px`;
  waveLayer.style.top = `${box.top}px`;
  waveLayer.style.width = `${box.width}px`;
  waveLayer.style.height = `${box.height}px`;
  waveLayer.style.opacity = ease(t,.025,.09)*(1-ease(t,.67,.87));
  waveLayer.style.fill = drops[index].blue;
  waveSpin.setAttribute('transform',`translate(470 ${1215-420*spin}) rotate(${spin*-230}) scale(${1+.15*Math.sin(Math.PI*spin)}) translate(-470 -1215)`);
  fragments.forEach((fragment,i) => {
    const direction = i-1;
    const x = direction*250*fracture;
    const y = (i === 1 ? -180 : 120)*fracture;
    const pivot = i*314+157;
    fragment.setAttribute('transform',`translate(${x} ${y}) rotate(${direction*42*fracture} ${pivot} 1215)`);
  });
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
reduce.addEventListener('change',schedule);
render();
