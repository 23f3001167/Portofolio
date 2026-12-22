// A trefoil swept with a ring of ink strands. Calculate the moving frame only once.
(() => {
  const canvas = document.querySelector('#knot');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {sin, cos, PI, hypot} = Math;
  const count = 520, strands = 122, tau = PI * 2;
  const samples = [], dust = [];
  let seed = 71;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    const t = i / count * tau;
    const x = sin(t) + 2*sin(2*t), y = cos(t) - 2*cos(2*t), z = -1.24*sin(3*t);
    const dx = cos(t)+4*cos(2*t), dy = -sin(t)+4*sin(2*t), dz = -3.72*cos(3*t);
    const len = hypot(dx,dy), mag = hypot(len,dz);
    const nx = -dy/len, ny = dx/len;
    const section = {x,y,z,points:[]};
    for (let j = 0; j < strands + 6; j++) {
      const scatter = j >= strands;
      const angle = (scatter ? random() : j/strands) * tau + 2*t + .4*sin(3*t);
      const r = (.80 + .12*sin(3*t+.2)) * (scatter ? 1.02 + random()**2*1.18 : 1);
      const a = r*cos(angle), b = r*sin(angle);
      const point = {x:x+a*nx-b*ny*dz/mag, y:y+a*ny+b*nx*dz/mag, z:z+b*len/mag, X:0,Y:0};
      if (scatter) {point.size = .48+random()**4*1.55; dust.push(point)}
      else section.points.push(point);
    }
    samples.push(section);
  }
  const segments = samples.map((s,i)=>({s, next:samples[(i+1)%count], depth:0}));
  let pitch = -.18, yaw = .16, spin = -.48;
  let scale = 1, w = 0, h = 0;
  function draw() {
    const dark = document.documentElement.classList.contains('night');
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,w,h);
    const a=cos(yaw), b=sin(yaw), c=cos(pitch), d=sin(pitch), e=cos(spin), f=sin(spin);
    const zoom = Math.min(w/8.65,h/8.12);
    function project(p) {
      const u=a*p.x+b*p.z, v=c*p.y-d*(a*p.z-b*p.x);
      p.X=(e*u-f*v)*zoom+w*.5;
      p.Y=(f*u+e*v)*zoom+h*.495;
      return d*p.y+c*(a*p.z-b*p.x);
    }
    ctx.fillStyle = dark ? '#84a6ff' : '#1a4bff';
    ctx.globalAlpha = .42;
    for(const p of dust){
      project(p);
      const size = p.size*zoom/57;
      ctx.fillRect(p.X,p.Y,size,size);
    }
    ctx.globalAlpha=1;
    for (const seg of segments) {
      seg.depth=project(seg.s);
      for(const p of seg.s.points) p.Z=project(p);
    }
    segments.sort((l,r)=>l.depth-r.depth);
    // A small software depth buffer prevents rear-facing dots showing through crossings.
    const res=90/zoom, stride=Math.ceil(w*res);
    const depths=new Float32Array(stride*Math.ceil(h*res)).fill(-10);
    for (const {s} of segments) {
      for (const p of s.points) {
        const idx=Math.floor(p.Y*res)*stride+Math.floor(p.X*res);
        p.index=idx;
        for(let j=-3;j<=3;j++){
          const start=idx+j*stride;
          for(let k=start-3;k<=start+3;k++) if(depths[k]<p.Z)depths[k]=p.Z;
        }
      }
    }
    const ink = dark ? '#90adff' : '#103cfa';
    ctx.fillStyle=ctx.strokeStyle=ink;
    for(const {s,next,depth} of segments) {
      const t = Math.min(1,Math.max(0,(depth+2.2)/4.4));
      ctx.globalAlpha=.32 + t*.63;
      ctx.lineWidth=zoom*.012;
      ctx.beginPath();
      for(let j=0;j<strands;j++){
        const p=s.points[j],q=next.points[j];
        if(p.Z<depths[p.index]-.23)continue;
        ctx.moveTo(p.X,p.Y);ctx.lineTo(q.X,q.Y);
      }
      ctx.stroke();
      ctx.globalAlpha=.66+t*.32;
      const diameter=zoom*(.024+.009*t);
      for (const p of s.points) {
        if(p.Z>=depths[p.index]-.23)ctx.fillRect(p.X-diameter/2,p.Y-diameter/2,diameter,diameter);
      }
    }
    ctx.globalAlpha=1;
  }
  let visible=false, dragging=false, pending=0;
  const motion=document.getElementById('motion');
  const pref=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=pref.matches;
  // Let the compositor rotate the finished drawing between user interactions.
  const orbit=canvas.animate([{transform:'rotate(0turn)'},{transform:'rotate(1turn)'}],
    {duration:96000,iterations:Infinity});
  function queueDraw(){
    if(!pending)pending=requestAnimationFrame(()=>{pending=0;draw()});
  }
  function refresh(){

    motion.setAttribute('aria-label', paused ? 'Play rotation' : 'Pause rotation');
    motion.querySelector('path').setAttribute('d',paused?'M6 4v16l13-8Z':'M8 5v14m8-14v14');
    if(visible && !paused && !dragging && !document.hidden) orbit.play();
    else orbit.pause();
  }
  motion.onclick=()=>{paused=!paused;refresh()};
  pref.onchange=()=>{paused=pref.matches;refresh()};
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(canvas);
  document.addEventListener('visibilitychange',refresh);
  new ResizeObserver(()=>{
    w=canvas.clientWidth;h=canvas.clientHeight;
    scale=Math.min(2,devicePixelRatio||1);
    canvas.width=w*scale;canvas.height=h*scale;draw();
  }).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  let px,py;
  canvas.onpointerdown=ev=>{
    if(!ev.isPrimary)return;
    canvas.setPointerCapture(ev.pointerId);dragging=true;px=ev.clientX;py=ev.clientY;refresh();
  };
  canvas.onpointermove=ev=>{
    if(!dragging||!ev.isPrimary)return;
    yaw+=(ev.clientX-px)*.009;pitch-=(ev.clientY-py)*.009;
    px=ev.clientX;py=ev.clientY;queueDraw();
  };
  canvas.onlostpointercapture=()=>{dragging=false;refresh()};
  canvas.onkeydown=ev=>{
    if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown',' '].includes(ev.key))return;
    ev.preventDefault();
    if(ev.key===' ') return motion.click();
    yaw+=ev.key==='ArrowRight'?.14:ev.key==='ArrowLeft'?-.14:0;
    pitch+=ev.key==='ArrowUp'?.14:ev.key==='ArrowDown'?-.14:0;
    draw();
  };
  refresh();
})();
