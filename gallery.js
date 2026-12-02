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
  <path class="orbit" fill="${d.blue}" d="M520 585C654 524 784 492 830 542C897 621 607 811 409 838C570 791 790 635 756 563C733 519 608 551 520 585ZM260 700C153 783 100 862 177 870C222 876 273 864 334 849C246 870 161 865 165 818C168 780 218 730 260 700Z"/>
  <ellipse cx="138" cy="1031" rx="92" ry="95.5" fill="${d.circle}"/><ellipse cx="710.5" cy="1099" rx="122" ry="128" fill="${d.circle}"/>
  <g class="shoe-art"><g class="pair">${image('hightops',225,355,335,763)}</g></g>${header}
  <g filter="url(#flow-${prefix})"><g mask="url(#wave-${prefix})"><rect x="10" y="1077" width="925" height="284" fill="${d.blue}"/></g></g>${caption}</svg>`;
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
const drop = document.createElementNS(ns, 'path');
liquid.append(drop);
const beads = [[-.65,-.48,.027], [.28,-.72,.016], [.68,-.2,.038], [-.3,.32,.018]].map(([dx,dy,size]) => {
  const bead = document.createElementNS(ns,'circle');
  liquid.append(bead);
  return {bead,dx,dy,size};
});

gallery.append(liquid);

// Keep the spinning illustration above the colour while the posters change underneath.
const foreground = document.createElement('div');
foreground.className = 'transition-art';
foreground.setAttribute('aria-hidden', 'true');
const flight = document.createElementNS(ns, 'svg');
flight.setAttribute('viewBox', '0 0 941 1672');
const orbit = scenes[0].section.querySelector('.orbit').cloneNode(true);
const shoes = document.createElementNS(ns, 'g');
shoes.append(scenes[0].section.querySelector('.shoe-art image').cloneNode(true));
flight.append(orbit, shoes);
foreground.append(flight);
gallery.append(foreground);


function ease(value, start, end) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t*t*(3-2*t);
}

// Four smooth cubic segments blend from an ellipse to a pear-shaped drop.
function outline(bend) {
  const k = .552285;
  const neck = k * (1 - .93*bend);
  const tip = -1 - .48*bend;
  const waist = .22*bend;
  return `M0 ${tip} C${neck} ${tip} 1 ${waist-k} 1 ${waist}
    C1 ${waist+k} ${k} 1 0 1 C${-k} 1 -1 ${waist+k} -1 ${waist}
    C-1 ${waist-k} ${-neck} ${tip} 0 ${tip}Z`;
}
let frame = 0;
let active = -1;
function render() {
  frame = 0;
  if (reduce.matches) {
    for (const {section} of scenes) {
      section.inert = false;
      section.style.removeProperty('--zoom');
      section.style.removeProperty('--art-opacity');
    }
    active = -1;
    return;
  }
  const stride = scenes[1].track.offsetTop - scenes[0].track.offsetTop;
  const position = Math.max(0, Math.min(drops.length, scrollY / stride));
  const index = Math.min(drops.length - 1, Math.floor(position));
  const t = position - index;
  const current = t < .46 ? index : index + 1;
  if (active !== current) {
    scenes.forEach(({section}, i) => {
      section.classList.toggle('visible', i === current);
      section.inert = i !== current;
    });
    active = current;
  }
  const scene = scenes[current];
  const box = scene.poster.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const height = scene.section.clientHeight;
  const cx = box.left + box.width / 2;
  const cy = box.top + box.height * 500 / 1672;
  const rx = box.width * 449.5 / 941;
  const ry = box.height * 461 / 1672;
  const cover = Math.hypot(width / 2, Math.max(cy,height-cy)) * 1.15;
  const grow = ease(t,.035,.44);
  const drain = ease(t,.47,.86);
  const bend = Math.sin(Math.PI * drain);
  const x = cx + width * .14 * drain;
  const y = cy + height * .32 * drain;
  const sx = (rx + (cover-rx)*grow) * (1-drain) * (1-.32*bend);
  const sy = (ry + (cover-ry)*grow) * (1-drain);
  scene.section.style.setProperty('--zoom', current === index ? 1 + (cover/rx - 1)*grow : 1);
  scene.warp.setAttribute('scale', String(55 * (current === index ? grow : 1-drain)));
  liquid.style.opacity = ease(t,.035,.25);

  // The same scroll position controls both spins, so reversing scroll rewinds them.
  const spin = ease(t, .025, .86);
  const takeover = ease(t, .025, .09);
  const arrival = ease(t, .71, .94);
  const lift = Math.sin(Math.PI * spin);
  foreground.style.left = `${box.left}px`;
  foreground.style.top = `${box.top}px`;
  foreground.style.width = `${box.width}px`;
  foreground.style.height = `${box.height}px`;
  foreground.style.opacity = takeover * (1-arrival);
  scene.section.style.setProperty('--art-opacity', current === index ? 1-takeover : arrival);
  orbit.setAttribute('fill', drops[index].blue);
  orbit.setAttribute('transform', `translate(470 740) rotate(${spin*540}) scale(${1+.6*lift}) translate(-470 -740)`);
  shoes.setAttribute('transform', `translate(390 ${740-95*lift}) rotate(${spin*360}) scale(${1+.22*lift}) translate(-390 -740)`);
  liquid.style.fill = drops[index].circle;
  drop.setAttribute('d', outline(drain));
  drop.setAttribute('transform', `translate(${x} ${y}) rotate(${-16*bend}) scale(${sx} ${sy})`);
  for (const {bead,dx,dy,size} of beads) {
    const spread = Math.min(width,height) * drain;
    bead.setAttribute('cx', x + dx*spread);
    bead.setAttribute('cy', y + dy*spread);
    bead.setAttribute('r', Math.min(width,height)*size*bend);
  }
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}
addEventListener('scroll', schedule, {passive:true});
addEventListener('resize', schedule);
reduce.addEventListener('change', schedule);
render();
