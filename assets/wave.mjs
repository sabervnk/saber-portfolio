(() => {
  const canvas = document.querySelector('#wave');
  const context = canvas.getContext('2d');
  if (!context) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width:760px)');
  const steps = 180;
  const samples = Array.from({length: steps + 1}, (_, index) => {
    const angle = index / steps * Math.PI * 2;
    const sine = Math.sin(angle);
    const cosine = Math.cos(angle);
    const denominator = 1 + sine * sine;
    return {
      x: cosine / denominator,
      y: 2.7 * sine * cosine / denominator,
      flowSin: Math.sin(angle * 3),
      flowCos: Math.cos(angle * 3),
      drift: Math.sin(angle * 2),
    };
  });
  const ribbons = Array.from({length: 23}, (_, index) => (index - 11) / 11);
  let width, height, density, frameId = 0, visible = true;
  let pointerX = .5, pointerY = .5, targetX = .5, targetY = .5;
  let influence = 0, targetInfluence = 0, lastFrame;
  const clamp = value => Math.max(0, Math.min(1, value));

  function draw(timestamp) {
    frameId = 0;
    if (!visible || document.hidden) return;
    const delta = lastFrame === undefined ? 16 : Math.min(80, timestamp - lastFrame);
    lastFrame = timestamp;
    const easing = 1 - Math.exp(-delta / 95);
    pointerX += (targetX - pointerX) * easing;
    pointerY += (targetY - pointerY) * easing;
    influence = motion.matches ? 0 : influence + (targetInfluence - influence) * easing;
    const phase = motion.matches ? 0 : timestamp * .00115;
    const sine = Math.sin(phase);
    const cosine = Math.cos(phase);
    const aspect = width / height;
    const shapeHeight = Math.min(.26, aspect * .24);

    context.clearRect(0, 0, width, height);
    context.lineWidth = .75;
    for (const ribbon of ribbons) {
      context.beginPath();
      for (let index = 0; index < samples.length; index++) {
        const sample = samples[index];
        const flow = sample.flowSin * cosine - sample.flowCos * sine;
        let x = .5 + sample.x * (.404 + ribbon * .024) + ribbon * sample.drift * .006;
        let y = .44 + sample.y * shapeHeight * (1 + ribbon * .19) + ribbon * (.026 + flow * .014);
        if (influence > .002) {
          const dx = pointerX - x;
          const dy = pointerY - y;
          const pull = influence * Math.exp(-21 * dx * dx - 9 * dy * dy);
          x += dx * pull * .29;
          y += dy * pull * .62 + Math.sin(dx * 18) * pull * .018;
        }
        if (index === 0) context.moveTo(x * width, y * height);
        else context.lineTo(x * width, y * height);
      }
      context.strokeStyle = `rgba(210,255,36,${.23 + (1 - Math.abs(ribbon)) * .30})`;
      context.stroke();
    }

    context.strokeStyle = 'rgba(212,255,36,.52)';
    context.lineWidth = 1;
    for (const [x, y, sx, sy] of [[12,15,1,1],[width-12,15,-1,1],[12,height-50,1,-1],[width-12,height-50,-1,-1]]) {
      context.beginPath();
      context.moveTo(x + sx * 12, y);
      context.lineTo(x, y);
      context.lineTo(x, y + sy * 12);
      context.stroke();
    }
    if (!motion.matches) synchronize();
  }

  function synchronize() {
    if (visible && !document.hidden) {
      if (!frameId) frameId = requestAnimationFrame(draw);
    } else if (frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const nextDensity = Math.min(devicePixelRatio || 1, mobile.matches ? 1.5 : 2);
    if (width === bounds.width && height === bounds.height && density === nextDensity) return;
    width = bounds.width;
    height = bounds.height;
    density = nextDensity;
    canvas.width = width * density;
    canvas.height = height * density;
    context.setTransform(density, 0, 0, density, 0, 0);
    synchronize();
  }

  new ResizeObserver(resize).observe(canvas);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      synchronize();
    }).observe(canvas);
  }
  canvas.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motion.matches || !width || !height) return;
    const {left, top} = canvas.getBoundingClientRect();
    targetX = clamp((event.clientX - left) / width);
    targetY = clamp((event.clientY - top) / height);
    if (!targetInfluence && influence < .002) {
      pointerX = targetX;
      pointerY = targetY;
    }
    targetInfluence = 1;
    synchronize();
  });
  function releasePointer() {
    targetInfluence = 0;
  }
  canvas.addEventListener('pointerleave', releasePointer);
  canvas.addEventListener('pointercancel', releasePointer);
  motion.addEventListener('change', () => {
    releasePointer();
    synchronize();
  });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', synchronize);
  window.addEventListener('pageshow', synchronize);
  resize();
})();
