(() => {
  const hero = document.querySelector('.radar-hero');
  const scene = hero?.querySelector('.radar-scenery');
  const canvas = scene?.querySelector('.radar-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedData = navigator.connection?.saveData;
  let active = false, frame = 0, pulse = 0, width = 0, height = 0, dots = [];
  let pointer = null, paused = false;
  const motionControl = document.createElement('button');
  motionControl.type = 'button';
  motionControl.className = 'radar-motion-toggle';
  motionControl.textContent = 'Pausar animação';
  motionControl.setAttribute('aria-pressed','false');
  motionControl.hidden = Boolean(reducedData || reduced.matches);
  hero.append(motionControl);
  motionControl.addEventListener('click', () => {
    paused = !paused;
    motionControl.setAttribute('aria-pressed', String(paused));
    sync();
  });
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const count = finePointer.matches && !reducedData ? 46 : 21;
    dots = Array.from({length: count}, (_, i) => ({
      x:width*((i*.618033988+0.24)%1), y:height*((i*.41421356+0.13)%1), weight:.6+(i%4)*.19,
    }));
    draw(0);
  };
  function draw(ms) {
    ctx.clearRect(0,0,width,height);
    const t = ms * .001;
    const split = width >= 850;
    const cx = width * (split ? .75 : .50), cy = height * (split ? .49 : .66);
    const spread = Math.min(Math.max(width*.46,310),680);
    ctx.lineWidth = 1;
    for (let trail=0; trail<3; trail++) {
      const phase = 1.8*trail + t*.04;
      ctx.beginPath();
      for (let step=0; step<118; step++) {
        const a = step*.061;
        const r = spread*(.216+step*.0067);
        const x = cx+Math.cos(a+phase)*r, y=cy+Math.sin(a+phase)*r*.64;
        if (step === 0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.strokeStyle = ['#56b5ff45','#946aff3d','#3ce9ff2e'][trail];
      ctx.stroke();
    }
    for (let i=0;i<dots.length;i++) {
      const d = dots[i];
      let x = d.x+9*Math.sin(i+t*.32), y=d.y+9*Math.cos(i+t*.23);
      let opacity=.32+i%5*.07;
      if (pointer) {
        const distance = Math.hypot(pointer.x-x,pointer.y-y);
        if (distance < 120) {
          const influence = (1-distance/120)*.17;
          x += (pointer.x-x)*influence;
          y += (pointer.y-y)*influence;
          opacity += influence*2;
        }
      }
      ctx.fillStyle = i%3===0 ? '#a694ff' : '#85eaff';
      ctx.globalAlpha=opacity;
      ctx.beginPath();
      ctx.arc(x,y,d.weight,0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  function tick(ms) {
    if (paused || !active || document.hidden || reduced.matches || reducedData) {frame=0;return;}
    if (ms-pulse > 32) {draw(ms);pulse=ms;}
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    motionControl.hidden = Boolean(reducedData || reduced.matches);
    const motion = !paused && active && !document.hidden && !reduced.matches && !reducedData;
    scene.classList.toggle('has-radar-motion', motion);
    if (motion && !frame) frame=requestAnimationFrame(tick);
    if (!motion && frame) {cancelAnimationFrame(frame);frame=0;}
    if (!motion) {clearPointer();draw(0);}
  }
  function clearPointer() {
    pointer=null; hero.style.removeProperty('--phone-x');hero.style.removeProperty('--phone-y');
  }
  hero.addEventListener('pointermove', e => {
    if (paused || !finePointer.matches || reduced.matches || reducedData || e.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    pointer={x:e.clientX-box.left,y:e.clientY-box.top};
    hero.style.setProperty('--phone-y',clamp((pointer.x/width-.72)*7,-4,4)+'deg');
    hero.style.setProperty('--phone-x',clamp((.50-pointer.y/height)*8,-4,4)+'deg');
  },{passive:true});
  hero.addEventListener('pointerleave',clearPointer);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(hero);
  else window.addEventListener('resize',resize,{passive:true});
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {active=entry.isIntersecting;sync();}).observe(hero);
  else {active=true;sync();}
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener?.('change',sync);
  resize();
})();
