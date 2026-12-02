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
  </defs><ellipse class="disc" cx="470.5" cy="500" rx="449.5" ry="461" fill="${d.circle}"/>
  ${image('hash',41,51,155,160)}${image('spark',603,412,97,96)}
  <path class="orbit" fill="${d.blue}" d="M520 585C654 524 784 492 830 542C897 621 607 811 409 838C570 791 790 635 756 563C733 519 608 551 520 585ZM260 700C153 783 100 862 177 870C222 876 273 864 334 849C246 870 161 865 165 818C168 780 218 730 260 700Z"/>
  <ellipse class="small-disc" cx="138" cy="1031" rx="92" ry="95.5" fill="${d.circle}"/><ellipse class="small-disc" cx="710.5" cy="1099" rx="122" ry="128" fill="${d.circle}"/>
  <g class="pair">${image('hightops',225,355,335,763)}</g>${header}
  <g class="wave"><g mask="url(#wave-${prefix})"><rect x="10" y="1077" width="925" height="284" fill="${d.blue}"/></g></g>${caption}</svg>`;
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
  return {track, section, poster:section.querySelector('.poster'), wave:section.querySelector('.wave')};
});
dialog.querySelector('.close').onclick=()=>dialog.close();
menu.onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});


const ns = 'http://www.w3.org/2000/svg';
const liquid = document.createElementNS(ns, 'svg');
liquid.classList.add('liquid');
liquid.setAttribute('aria-hidden', 'true');
// A vector connection avoids a full-screen blur on every scroll frame.
liquid.innerHTML = '<path/><ellipse/><ellipse/>';
const connection = liquid.querySelector('path');
const circles = [...liquid.querySelectorAll('ellipse')];
gallery.append(liquid);

function ease(value, start, end) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t*t*t*(t*(t*6-15)+10);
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

// Tangent curves join the circles while they separate, with no pixel filters.
function circleConnection(a, b) {
  const dx = b.x-a.x;
  const dy = b.y-a.y;
  const distance = Math.hypot(dx,dy);
  const r1 = (a.rx+a.ry)/2;
  const r2 = (b.rx+b.ry)/2;
  const sum = r1+r2;
  if (distance <= Math.abs(r1-r2) || distance >= sum*1.12) return '';
  const angle = Math.atan2(dy,dx);
  const maximum = Math.acos((r1-r2)/distance);
  const overlap1 = distance < sum ? Math.acos(Math.min(1,(r1*r1+distance*distance-r2*r2)/(2*r1*distance))) : 0;
  const overlap2 = distance < sum ? Math.acos(Math.min(1,(r2*r2+distance*distance-r1*r1)/(2*r2*distance))) : 0;
  const blend = .5*(1-ease(distance,sum*.9,sum*1.12));
  const angles = [
    angle+overlap1+(maximum-overlap1)*blend,
    angle-overlap1-(maximum-overlap1)*blend,
    angle+Math.PI-overlap2-(Math.PI-overlap2-maximum)*blend,
    angle-Math.PI+overlap2+(Math.PI-overlap2-maximum)*blend
  ];
  const point = (circle, theta) => ({
    x:circle.x+Math.cos(theta)*circle.rx,
    y:circle.y+Math.sin(theta)*circle.ry
  });
  const points = [point(a,angles[0]),point(a,angles[1]),point(b,angles[2]),point(b,angles[3])];
  const handle = Math.min(blend*2.4,Math.hypot(points[0].x-points[2].x,points[0].y-points[2].y)/sum)*Math.min(1,distance*2/sum);
  const control = (p, theta, radius) => ({
    x:p.x+Math.cos(theta)*radius*handle,
    y:p.y+Math.sin(theta)*radius*handle
  });
  const controls = [
    control(points[0],angles[0]-Math.PI/2,r1),
    control(points[2],angles[2]+Math.PI/2,r2),
    control(points[3],angles[3]-Math.PI/2,r2),
    control(points[1],angles[1]+Math.PI/2,r1)
  ];
  const xy = p => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  return `M${xy(points[0])}C${xy(controls[0])} ${xy(controls[1])} ${xy(points[2])}L${xy(points[3])}C${xy(controls[2])} ${xy(controls[3])} ${xy(points[1])}Z`;
}

let frame = 0;
let active = -1;
let geometry;
let displayedScroll = scrollY;
let lastTime = 0;

function measure() {
  const box = scenes[0].poster.getBoundingClientRect();
  geometry = {
    box,
    stride:scenes[1].track.offsetTop-scenes[0].track.offsetTop,
    width:document.documentElement.clientWidth,
    height:scenes[0].section.clientHeight
  };
}

function render(time) {
  frame = 0;
  if (reduce.matches) {
    for (const {section} of scenes) {
      section.inert = false;
      section.style.removeProperty('--small-opacity');
      section.style.removeProperty('--small-fill');
    }
    active = -1;
    displayedScroll = scrollY;
    lastTime = 0;
    return;
  }
  if (!geometry) measure();
  const elapsed = Math.min(64,lastTime ? time-lastTime : 16.7);
  lastTime = time;
  displayedScroll += (scrollY-displayedScroll)*(1-Math.exp(-elapsed/55));
  if (Math.abs(scrollY-displayedScroll) < .2) displayedScroll = scrollY;
  const {box,stride,width,height} = geometry;
  const position = Math.max(0, Math.min(drops.length, displayedScroll/stride));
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
  const unit = box.width/941;
  const cx = box.left+470.5*unit;
  const cy = box.top+500*unit;
  const rx = 449.5*unit;
  const ry = 461*unit;
  const cover = Math.hypot(width/2,Math.max(cy,height-cy))*1.15;
  const grow = ease(t,.035,.44);
  const split = ease(t,.44,.94);
  const colour = mixColour(drops[index].circle,drops[(index+1)%drops.length].circle,ease(t,.88,.99));
  const circleX = mix(rx,cover,grow);
  const circleY = mix(ry,cover,grow);
  const destinations = [
    {x:box.left+138*unit,y:box.top+1031*unit,rx:92*unit,ry:95.5*unit},
    {x:box.left+710.5*unit,y:box.top+1099*unit,rx:122*unit,ry:128*unit}
  ];

  scene.section.style.setProperty('--small-opacity',current === index ? 1 : ease(t,.96,1));
  scene.section.style.setProperty('--small-fill',current === index ? drops[index].circle : colour);
  const waveProgress = current === index ? grow : 1-split;
  scene.wave.setAttribute('transform',`translate(0 1218) scale(1 ${1+.035*waveProgress}) skewX(${1.5*waveProgress}) translate(0 -1218)`);
  liquid.style.opacity = ease(t,.035,.25)*(1-ease(t,.96,1));
  liquid.style.fill = colour;
  const shapes = circles.map((circle,i) => {
    const target = destinations[i];
    const spread = ease(t,.46,.91);
    const bend = Math.sin(Math.PI*split);
    const direction = i === 0 ? -1 : 1;
    const shape = {
      x:mix(cx,target.x,spread)+direction*22*unit*bend,
      y:mix(cy,target.y,split)-65*unit*bend,
      rx:mix(circleX,target.rx,split),
      ry:mix(circleY,target.ry,split)
    };
    circle.setAttribute('cx',shape.x);
    circle.setAttribute('cy',shape.y);
    circle.setAttribute('rx',shape.rx);
    circle.setAttribute('ry',shape.ry);
    return shape;
  });
  connection.setAttribute('d',circleConnection(...shapes));
  if (displayedScroll !== scrollY) schedule();
  else lastTime = 0;
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}
function resize() {
  geometry = undefined;
  schedule();
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',resize);
reduce.addEventListener('change',resize);
schedule();
