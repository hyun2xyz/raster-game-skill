(() => {
  'use strict';

  const source = document.querySelector('#source');
  const detail = document.querySelector('#detail');
  const status = document.querySelector('#image-status');
  const file = document.querySelector('#image-file');
  const exportButton = document.querySelector('#export');
  const textButton = document.querySelector('#ascii-text');
  const { width, height } = source;
  const panels = [
    { canvas: source, name: 'Source', note: 'RGB input' },
    { name: 'Dither', mode: 'dither', note: '2 inks  /  8 × 8 Bayer' },
    { name: 'Pixel', mode: 'pixel', note: '144 × 96 grid  /  22 colors' },
    { name: 'Clay ASCII', mode: 'ascii', note: '216 × 96 cells  /  raised glyphs' },
  ];
  for (const panel of panels.slice(1)) panel.canvas = document.getElementById(panel.mode);

  const scratch = document.createElement('canvas');
  scratch.width = width;
  scratch.height = height;
  const render = RasterGame.createRenderer(scratch);
  let asciiText = '';
  let request = 0;

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('This image could not be opened.'));
      img.src = url;
    });
  }

  function fillPanels(img) {
    const target = source.getContext('2d', { alpha: false });
    const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight);
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    target.fillStyle = '#142020';
    target.fillRect(0, 0, width, height);
    target.imageSmoothingQuality = 'high';
    target.drawImage(img, Math.floor((width - w) / 2), Math.floor((height - h) / 2), w, h);

    for (const panel of panels.slice(1)) {
      const text = render(source, panel.mode, { captureText: panel.mode === 'ascii' });
      panel.canvas.getContext('2d').drawImage(scratch, 0, 0);
      if (text !== undefined) asciiText = text;
    }
    const zoom = detail.getContext('2d');
    zoom.imageSmoothingEnabled = false;
    const ascii = panels[3].canvas;
    zoom.drawImage(ascii, 470, 238, detail.width / 5, detail.height / 5, 0, 0, detail.width, detail.height);
  }

  async function show(url, name) {
    const ticket = ++request;
    status.textContent = 'Rendering image…';
    try {
      const img = await loadImage(url);
      if (ticket !== request) return;
      fillPanels(img);
      status.textContent = `${name} · ${img.naturalWidth} × ${img.naturalHeight}`;
      exportButton.disabled = false;
      textButton.disabled = false;
    } catch {
      if (ticket === request) status.textContent = 'Could not render this file. Try a PNG, JPEG, or WebP.';
    }
  }

  function makeComparison() {
    const margin = 52;
    const gap = 24;
    const rowTop = 158;
    const labelHeight = 43;
    const rowStep = height + labelHeight + gap;
    const board = document.createElement('canvas');
    board.width = margin * 2 + width * 2 + gap;
    board.height = rowTop + rowStep + labelHeight + height + margin;
    const context = board.getContext('2d');
    context.fillStyle = '#101817';
    context.fillRect(0, 0, board.width, board.height);
    context.fillStyle = '#f3ecd9';
    context.font = '64px Georgia, serif';
    context.fillText('One image, three renderers', margin - 3, 90);
    context.fillStyle = '#adbcad';
    context.font = '22px system-ui, sans-serif';
    context.fillText('A shared 864 × 576 frame, processed with the game’s renderers', margin, 128);

    for (const [i, panel] of panels.entries()) {
      const x = margin + (i % 2) * (width + gap);
      const y = rowTop + Math.floor(i / 2) * rowStep;
      context.fillStyle = '#f3ecd9';
      context.font = '600 26px system-ui, sans-serif';
      context.textAlign = 'left';
      context.fillText(panel.name, x, y + 30);
      context.fillStyle = '#adbcad';
      context.font = '20px monospace';
      context.textAlign = 'right';
      context.fillText(panel.note, x + width, y + 29);
      context.drawImage(panel.canvas, x, y + labelHeight);
      context.strokeStyle = '#43524b';
      context.strokeRect(x - 0.5, y + labelHeight - 0.5, width + 1, height + 1);
    }
    return board;
  }

  function download(blob, name) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  document.querySelector('#open-image').addEventListener('click', () => file.click());
  file.addEventListener('change', async () => {
    const image = file.files[0];
    if (!image) return;
    const url = URL.createObjectURL(image);
    file.value = '';
    try {
      await show(url, image.name);
    } finally {
      URL.revokeObjectURL(url);
    }
  });
  exportButton.addEventListener('click', () => {
    makeComparison().toBlob(blob => {
      if (blob) download(blob, 'renderer-comparison.png');
    });
  });
  textButton.addEventListener('click', () => download(new Blob([`${asciiText}\n`], { type: 'text/plain' }), 'clay-ascii.txt'));

  show(window.SURVEY_ROBOT, 'Survey robot');
})();
