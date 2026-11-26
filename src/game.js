(() => {
  'use strict';

  const screen = document.querySelector('#field');
  const terrain = document.createElement('canvas');
  const scene = document.createElement('canvas');
  for (const layer of [terrain, scene]) {
    layer.width = screen.width;
    layer.height = screen.height;
  }
  const ctx = scene.getContext('2d');
  const render = RasterGame.createRenderer(screen);
  const selection = [...document.querySelectorAll('[data-mode]')];
  const status = document.querySelector('#status');
  const count = document.querySelector('#core-count');
  const bounds = { x: 35, y: 35, width: 794, height: 506 };
  const dock = { x: 108, y: 453, r: 40 };
  const roverRadius = 16;
  const rocks = [
    { x: 298, y: 230, r: 59 }, { x: 528, y: 276, r: 71 },
    { x: 710, y: 239, r: 57 }, { x: 346, y: 354, r: 39 },
    { x: 529, y: 93, r: 34 }, { x: 103, y: 227, r: 35 },
  ];
  const cores = [
    { x: 215, y: 407 }, { x: 169, y: 117 }, { x: 406, y: 128 },
    { x: 692, y: 117 }, { x: 716, y: 410 }, { x: 454, y: 459 },
  ];
  const directions = {
    arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1],
    arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0],
  };
  const keys = new Set();
  const pointers = new Map();
  const player = { x: dock.x, y: dock.y, angle: 0 };
  const found = new Set();
  let won = false;
  let mode = 'ascii';
  let dirty = true;

  function ellipse(target, x, y, rx, ry, style) {
    target.fillStyle = style;
    target.beginPath();
    target.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    target.fill();
  }

  function ring(target, x, y, radius, lineWidth, color) {
    target.strokeStyle = color;
    target.lineWidth = lineWidth;
    target.beginPath();
    target.arc(x, y, radius, 0, Math.PI * 2);
    target.stroke();
  }

  function paintRock(target, { x, y, r }) {
    const shadow = target.createRadialGradient(x + 10, y + 16, r * 0.3, x + 10, y + 16, r * 1.32);
    shadow.addColorStop(0, '#10171a');
    shadow.addColorStop(1, '#10171a00');
    ellipse(target, x + 10, y + 16, r * 1.32, r * 1.32, shadow);
    const stone = target.createRadialGradient(x - r / 3, y - r / 2, 2, x, y, r * 1.18);
    stone.addColorStop(0, '#a8ac8b');
    stone.addColorStop(0.42, '#657b6d');
    stone.addColorStop(0.8, '#344c48');
    stone.addColorStop(1, '#1e2d2b');
    ellipse(target, x, y, r, r, stone);
    for (let i = 0; i < 3; i++) {
      target.beginPath();
      target.ellipse(x - r * (0.08 + i * 0.035), y - r * 0.09, r * (0.53 + i * 0.12), r * (0.6 + i * 0.11), -0.35, 3.18, 4.8);
      target.lineWidth = 2;
      target.strokeStyle = 'rgba(235, 220, 173, 0.17)';
      target.stroke();
    }
  }

  function paintTerrain() {
    const target = terrain.getContext('2d');
    const { width, height } = terrain;
    target.fillStyle = '#101819';
    target.fillRect(0, 0, width, height);
    const outline = new Path2D();
    outline.roundRect(20, 20, width - 40, height - 40, 30);
    target.save();
    target.clip(outline);
    const soil = target.createLinearGradient(0, 0, width * 0.8, height);
    soil.addColorStop(0, '#526963');
    soil.addColorStop(0.5, '#2e4544');
    soil.addColorStop(1, '#182628');
    target.fillStyle = soil;
    target.fillRect(0, 0, width, height);

    // Survey contour lines and an old track bed give movement a visual reference.
    for (let i = 0; i < 12; i++) {
      target.beginPath();
      target.ellipse(136, 130, 70 + i * 58, 36 + i * 33, -0.35, 0, Math.PI * 2);
      target.lineWidth = i % 3 === 0 ? 2 : 1;
      target.strokeStyle = i % 3 === 0 ? '#b5c4a22a' : '#c1cda819';
      target.stroke();
    }
    target.save();
    target.translate(0, 370);
    target.rotate(-0.16);
    target.fillStyle = '#14212055';
    target.fillRect(-20, -18, width + 60, 36);
    for (let x = 0; x < width + 60; x += 17) {
      target.fillStyle = '#ad9c7350';
      target.fillRect(x, -12, 3, 24);
    }
    target.fillStyle = '#ccb27f70';
    target.fillRect(-20, -9, width + 60, 2);
    target.fillRect(-20, 7, width + 60, 2);
    target.restore();

    for (let i = 0; i < 165; i++) {
      const x = 30 + (i * 157 + i * i * 17) % (width - 60);
      const y = 30 + (i * 109 + i * i * 11) % (height - 60);
      ellipse(target, x, y, 1 + i % 4, 1 + i % 2, i % 3 ? '#d5c19335' : '#000a');
    }
    for (const rock of rocks) paintRock(target, rock);
    target.restore();
    target.strokeStyle = '#c9c39a65';
    target.lineWidth = 2;
    target.stroke(outline);
  }

  function paintDock() {
    const ready = found.size === cores.length;
    const color = ready ? '#ffe0a1' : '#bac3a0';
    ellipse(ctx, dock.x, dock.y, dock.r, dock.r, ready ? '#8f6f42' : '#293c40');
    ring(ctx, dock.x, dock.y, dock.r, 3, color);
    ring(ctx, dock.x, dock.y, dock.r - 8, 1.4, color);
    ctx.fillStyle = color;
    ctx.fillRect(dock.x - 9, dock.y - 10, 3, 20);
    ctx.fillRect(dock.x + 6, dock.y - 10, 3, 20);
    ctx.fillRect(dock.x - 9, dock.y - 1.4, 18, 2.8);
  }

  function paintCore({ x, y }) {
    const halo = ctx.createRadialGradient(x, y, 2, x, y, 26);
    halo.addColorStop(0, '#ffd69265');
    halo.addColorStop(1, '#ffd69200');
    ellipse(ctx, x, y, 26, 26, halo);
    ctx.beginPath();
    ctx.moveTo(x, y - 14);
    ctx.lineTo(x + 12, y);
    ctx.lineTo(x, y + 14);
    ctx.lineTo(x - 12, y);
    ctx.closePath();
    ctx.fillStyle = '#df9d46';
    ctx.fill();
    ctx.strokeStyle = '#ffe5aa';
    ctx.lineWidth = 3;
    ctx.stroke();
    ellipse(ctx, x - 2, y - 2, 3, 5, '#fff5d5');
  }

  function paintRover() {
    ctx.save();
    ctx.translate(player.x, player.y);
    ellipse(ctx, 5, 7, 21, 17, '#101818b8');
    ctx.rotate(player.angle);
    ellipse(ctx, -1, -13, 11, 5, '#212d29');
    ellipse(ctx, -1, 13, 11, 5, '#212d29');
    const enamel = ctx.createLinearGradient(-13, -12, 13, 15);
    enamel.addColorStop(0, '#fff4ce');
    enamel.addColorStop(0.55, '#b5c6a0');
    enamel.addColorStop(1, '#667e68');
    ellipse(ctx, 0, 0, 16, 14, enamel);
    ellipse(ctx, 6, 0, 7.6, 9, '#182224');
    ellipse(ctx, 8, -3, 2.8, 3.4, '#ffe1a0');
    ctx.restore();
  }

  function redraw() {
    ctx.drawImage(terrain, 0, 0);
    paintDock();
    cores.forEach((core, index) => { if (!found.has(index)) paintCore(core); });
    paintRover();
    render(scene, mode);
    dirty = false;
  }

  function progress() {
    count.textContent = `${found.size} / ${cores.length}`;
    if (won) {
      status.textContent = 'Survey complete. All six cores recovered.';
    } else if (found.size === cores.length) {
      status.textContent = 'All cores recovered. Return to the landing pad.';
    } else if (found.size) {
      status.textContent = `${found.size} of ${cores.length} cores recovered.`;
    } else {
      status.textContent = 'Collect six cores and return to the landing pad.';
    }
  }

  function blocked(x, y) {
    return rocks.some(rock => Math.hypot(rock.x - x, rock.y - y) < rock.r + roverRadius);
  }

  function move(dx, dy) {
    if (won) return;
    const x = Math.max(bounds.x + roverRadius, Math.min(bounds.x + bounds.width - roverRadius, player.x + dx));
    const y = Math.max(bounds.y + roverRadius, Math.min(bounds.y + bounds.height - roverRadius, player.y + dy));
    const angle = Math.atan2(dy, dx);
    dirty ||= angle !== player.angle || x !== player.x || y !== player.y;
    player.angle = angle;
    if (!blocked(x, player.y)) player.x = x;
    if (!blocked(player.x, y)) player.y = y;

    const before = found.size;
    cores.forEach((core, index) => {
      if (Math.hypot(core.x - player.x, core.y - player.y) <= roverRadius + 10) found.add(index);
    });
    won = found.size === cores.length && Math.hypot(dock.x - player.x, dock.y - player.y) < dock.r - 5;
    if (won || before !== found.size) progress();
  }

  function choose(next) {
    if (mode === next && !dirty) return;
    mode = next;
    for (const button of selection) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    redraw();
  }

  function reset() {
    found.clear();
    won = false;
    Object.assign(player, { x: dock.x, y: dock.y, angle: 0 });
    keys.clear();
    pointers.clear();
    progress();
    redraw();
  }

  for (const button of selection) button.addEventListener('click', () => choose(button.dataset.mode));
  document.querySelector('#reset').addEventListener('click', reset);
  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    if (Object.hasOwn(directions, key)) {
      event.preventDefault();
      keys.add(key);
      return;
    }
    if (event.repeat) return;
    const shortcut = { '1': 'dither', '2': 'pixel', '3': 'ascii' }[key];
    if (shortcut) choose(shortcut);
    if (key === 'r') reset();
  });
  window.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
  window.addEventListener('blur', () => {
    keys.clear();
    pointers.clear();
  });
  for (const button of document.querySelectorAll('[data-direction]')) {
    const key = button.dataset.direction;
    const [x, y] = directions[key];
    button.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      button.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, key);
      move(x * 10, y * 10);
    });
    button.addEventListener('lostpointercapture', event => pointers.delete(event.pointerId));
    button.addEventListener('click', event => {
      if (event.detail === 0) move(x * 18, y * 18);
    });
  }

  let previous = 0;
  let painted = 0;
  function update(now) {
    const elapsed = Math.min(0.04, (now - previous) / 1000);
    previous = now;
    let dx = 0;
    let dy = 0;
    for (const key of new Set([...keys, ...pointers.values()])) {
      const [x, y] = directions[key];
      dx += x;
      dy += y;
    }
    const length = Math.hypot(dx, dy);
    if (length) move(dx / length * elapsed * 196, dy / length * elapsed * 196);
    if (dirty && now - painted >= 1000 / 30) {
      redraw();
      painted = now;
    }
    requestAnimationFrame(update);
  }

  paintTerrain();
  progress();
  choose(mode);
  requestAnimationFrame(update);
})();
