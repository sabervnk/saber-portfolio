(() => {
  const canvas = document.querySelector('#wave');
  const context = canvas.getContext('2d');
  if (!context) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const isStatic = () => motion.matches || document.documentElement.hasAttribute('data-static-wave');
  const mobile = matchMedia('(max-width:760px)');
  const steps = 180;
  const wavelength = .64;
  const turn = Math.PI * 2;
  const ribbons = Array.from({length: 23}, (_, index) => (index - 11) / 11);
  const samples = Array.from({length: steps + 1}, (_, index) => {
    const position = index / steps;
    return {
      x: .018 + position * .964,
      angle: (position - .30) / wavelength * turn,
      edge: Math.min(1, position * 12, (1 - position) * 12),
    };
  });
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
    influence = isStatic() ? 0 : influence + (targetInfluence - influence) * easing;
    const phase = isStatic() ? 0 : (timestamp * .00125) % (turn * 2);

    const light = document.documentElement.dataset.theme === 'light';
    const waveColor = light ? '50,82,21' : '210,255,36';
    context.clearRect(0, 0, width, height);
    context.lineWidth = light ? 1 : .8;
    for (const ribbon of ribbons) {
      context.beginPath();
      for (let index = 0; index < samples.length; index++) {
        const sample = samples[index];
        const wave = sample.angle - phase;
        const angle = wave + ribbon * .67;
        const amplitude = .132 + .051 * Math.cos(wave * .5);
        let y = .50 - amplitude * Math.cos(angle) - .033 * Math.cos(angle * 2)
          + ribbon * (.030 - .027 * Math.cos(wave));
        if (influence > .002) {
          const dx = pointerX - sample.x;
          const dy = pointerY - y;
          const pull = influence * sample.edge * Math.exp(-47 * dx * dx - 9 * dy * dy);
          y += dy * pull * .63 + Math.sin(dx * 25) * pull * .034;
        }
        if (index === 0) context.moveTo(sample.x * width, y * height);
        else context.lineTo(sample.x * width, y * height);
      }
      context.strokeStyle = `rgba(${waveColor},${(light ? .30 : .19) + (ribbon + 1) * .15})`;
      context.stroke();
    }

    context.strokeStyle = `rgba(${waveColor},.52)`;
    context.lineWidth = 1;
    for (const [x, y, sx, sy] of [[12,15,1,1],[width-12,15,-1,1],[12,height-50,1,-1],[width-12,height-50,-1,-1]]) {
      context.beginPath();
      context.moveTo(x + sx * 12, y);
      context.lineTo(x, y);
      context.lineTo(x, y + sy * 12);
      context.stroke();
    }
    if (!isStatic()) synchronize();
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
    if (event.pointerType !== 'mouse' || isStatic() || !width || !height) return;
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
  new MutationObserver(synchronize).observe(document.documentElement, {attributeFilter: ['data-theme', 'data-static-wave']});
  resize();
})();
