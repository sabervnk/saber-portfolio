(() => {
  const canvas = document.querySelector('#wave');
  const context = canvas.getContext('2d');
  if (!context) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width:760px)');
  const rows = Array.from({length:25}, (_, row) =>
    mesh(88, step => [step / 88, row / 24]));
  const columns = Array.from({length:53}, (_, column) =>
    mesh(24, step => [column / 52, step / 24]));
  const rowColors = rows.map((_, row) =>
    `rgba(210,255,36,${.22 + .48 * Math.sin(row / 24 * Math.PI)})`);
  let width, height, density, frameId = 0, visible = true;
  let pointerX = .5, pointerY = .5, targetX = .5, targetY = .5;
  let influence = 0, targetInfluence = 0, lastFrame;
  const clamp = value => Math.max(0, Math.min(1, value));

  // Precompute the spatial part of the wave, which is the same in every frame.
  function mesh(steps, coordinates) {
    return Array.from({length:steps + 1}, (_, step) => {
      const [x,z] = coordinates(step);
      const a = (x - .5) * 2;
      const b = (z - .5) * 2;
      const first = a * 5.2 + b * 2.3;
      const second = a * 2.1 - b * 3;
      return [.5 + a * .40 + b * .075, .43 + b * .14,
        Math.sin(first) * .225, Math.cos(first) * .225,
        Math.cos(second) * .0975, Math.sin(second) * .0975];
    });
  }

  function draw(timestamp) {
    frameId = 0;
    if (!visible || document.hidden) return;
    const delta = lastFrame === undefined ? 16 : Math.min(80, timestamp - lastFrame);
    lastFrame = timestamp;
    const easing = 1 - Math.exp(-delta / 95);
    pointerX += (targetX - pointerX) * easing;
    pointerY += (targetY - pointerY) * easing;
    influence = motion.matches ? 0 : influence + (targetInfluence - influence) * easing;
    const time = motion.matches ? 0 : timestamp * .00065;
    const cos = Math.cos(time);
    const sin = Math.sin(time);
    const cosSlow = Math.cos(time * .6);
    const sinSlow = Math.sin(time * .6);
    context.clearRect(0, 0, width, height);
    context.lineWidth = .65;
    function stroke(line) {
      context.beginPath();
      for (let step = 0; step < line.length; step++) {
        const [horizontal, baseline, s1, c1, c2, s2] = line[step];
        const baseY = baseline + s1 * cos - c1 * sin + c2 * cosSlow - s2 * sinSlow;
        let warpedX = horizontal;
        let warpedY = baseY;
        if (influence > .002) {
          const dx = pointerX - horizontal;
          const dy = pointerY - baseY;
          const pull = influence * Math.exp(-17 * dx * dx - 6 * dy * dy);
          warpedX += dx * pull * .23;
          warpedY += dy * pull * .55 + Math.sin(dx * 16) * pull * .025;
        }
        if (step === 0) context.moveTo(width * warpedX, height * warpedY);
        else context.lineTo(width * warpedX, height * warpedY);
      }
      context.stroke();
    }
    rows.forEach((line, index) => {
      context.strokeStyle = rowColors[index];
      stroke(line);
    });
    context.strokeStyle = 'rgba(210,255,36,.40)';
    columns.forEach(stroke);
    context.strokeStyle = '#d4ff24';
    context.lineWidth = 1.4;
    for (const [x,y,sx,sy] of [[12,15,1,1],[width-12,15,-1,1],[12,height-50,1,-1],[width-12,height-50,-1,-1]]) {
      context.beginPath();
      context.moveTo(x + sx * 13, y);
      context.lineTo(x,y);
      context.lineTo(x, y + sy * 13);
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
