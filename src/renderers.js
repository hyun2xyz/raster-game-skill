(() => {
  'use strict';

  const BAYER = [
     0, 32,  8, 40,  2, 34, 10, 42,
    48, 16, 56, 24, 50, 18, 58, 26,
    12, 44,  4, 36, 14, 46,  6, 38,
    60, 28, 52, 20, 62, 30, 54, 22,
     3, 35, 11, 43,  1, 33,  9, 41,
    51, 19, 59, 27, 49, 17, 57, 25,
    15, 47,  7, 39, 13, 45,  5, 37,
    63, 31, 55, 23, 61, 29, 53, 21,
  ];
  const INKS = ['#142020', '#ede4bb'];
  const PIXEL_PALETTE = [
    '#0d1618', '#162326', '#1f3032', '#293d3e', '#354c4b',
    '#415e5b', '#536f6b', '#67847b', '#7f9789', '#97ab93',
    '#b1bfa2', '#ced2b2', '#e4e2c5', '#f9f1d4', '#302a25',
    '#443930', '#644d38', '#866641', '#b28446', '#daa252',
    '#f4c573', '#ffe1a1',
  ];
  const CLAY_COLORS = ['#160f15', '#3d2830', '#795048', '#ba846e', '#f8d5a7'];

  // Original 3 × 5 glyphs in 4 × 6 cells. The last column and row give the strokes breathing room.
  const GLYPHS = [
    [' ', '00000'], ['.', '00002'], [',', '00024'], ["'", '22000'],
    [':', '02020'], ['-', '00700'], ['_', '00007'], [';', '02024'],
    ['^', '25000'], ['~', '00360'], ['!', '22202'], ['/', '11244'],
    ['|', '22222'], ['(', '24442'], [')', '21112'], ['+', '02720'],
    ['=', '07070'], ['*', '02520'], ['r', '03644'], ['i', '20627'],
    ['v', '00552'], ['x', '05250'], ['c', '03443'], ['s', '03416'],
    ['o', '02552'], ['u', '05553'], ['z', '07247'], ['n', '06555'],
    ['e', '02643'], ['t', '27223'], ['k', '45655'], ['L', '44447'],
    ['C', '34443'], ['T', '72222'], ['J', '11152'], ['l', '62223'],
    ['j', '10152'], ['f', '32322'], ['O', '25552'], ['X', '55255'],
    ['S', '34616'], ['a', '03135'], ['U', '55557'], ['F', '74644'],
    ['V', '55552'], ['P', '65644'], ['D', '65556'], ['A', '25755'],
    ['H', '55755'], ['N', '57775'], ['E', '74647'], ['B', '65656'],
    ['G', '34553'], ['R', '65655'], ['p', '06564'], ['M', '57555'],
    ['#', '57575'], ['%', '51245'], ['&', '25257'], ['8', '25252'],
    ['Q', '25563'], ['W', '55575'], ['@', '25743'], ['$', '37676'],
  ];

  function rgb(hex) {
    const value = Number.parseInt(hex.slice(1), 16);
    return [value >> 16, (value >> 8) & 255, value & 255];
  }

  function luminance(pixels, i) {
    return (0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2]) / 255;
  }

  function writeRGB(data, i, color) {
    data[i] = color[0];
    data[i + 1] = color[1];
    data[i + 2] = color[2];
    data[i + 3] = 255;
  }

  function gridForWidth(output, requestedWidth) {
    const w = Math.max(1, Math.min(output.width, Math.round(requestedWidth)));
    const h = Math.max(1, Math.round(w * output.height / output.width));
    return [w, h];
  }

  function surface(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  }

  function sample(context, source, matte) {
    const { width, height } = context.canvas;
    context.fillStyle = matte;
    context.fillRect(0, 0, width, height);
    context.imageSmoothingQuality = 'high';
    context.drawImage(source, 0, 0, width, height);
    return context.getImageData(0, 0, width, height);
  }

  function ditherRenderer(output, { width = 432, inks = INKS, exposure = 0 }, matte) {
    const [w, h] = gridForWidth(output, width);
    const paper = surface(w, h);
    const colors = inks.map(rgb);
    return (source, destination) => {
      const frame = sample(paper, source, matte);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const limit = (BAYER[(y % 8) * 8 + x % 8] + 0.5) / 64;
          const color = colors[Number(luminance(frame.data, i) + exposure >= limit)];
          writeRGB(frame.data, i, color);
        }
      }
      paper.putImageData(frame, 0, 0);
      destination.drawImage(paper.canvas, 0, 0, output.width, output.height);
    };
  }

  function pixelRenderer(output, { width = 144, palette = PIXEL_PALETTE }, matte) {
    const [w, h] = gridForWidth(output, width);
    const grid = surface(w, h);
    const colors = palette.map(rgb);
    return (source, destination) => {
      const frame = sample(grid, source, matte);
      for (let i = 0; i < frame.data.length; i += 4) {
        let choice = colors[0];
        let best = Infinity;
        for (const color of colors) {
          const dr = frame.data[i] - color[0];
          const dg = frame.data[i + 1] - color[1];
          const db = frame.data[i + 2] - color[2];
          const distance = dr * dr * 2 + dg * dg * 3 + db * db;
          if (distance < best) {
            best = distance;
            choice = color;
          }
        }
        writeRGB(frame.data, i, choice);
      }
      grid.putImageData(frame, 0, 0);
      destination.drawImage(grid.canvas, 0, 0, output.width, output.height);
    };
  }

  function glyphAtlas(scale) {
    return GLYPHS.map(([char, pattern]) => {
      const rows = [];
      let ink = 0;
      for (const digit of `${pattern}0`) {
        const bits = Number.parseInt(digit, 8);
        const row = new Uint8Array(4 * scale);
        for (let x = 0; x < 3; x++) {
          if ((bits & (4 >> x)) === 0) continue;
          row.fill(1, x * scale, (x + 1) * scale);
          ink++;
        }
        for (let repeat = 0; repeat < scale; repeat++) rows.push(row);
      }
      return { char, rows, ink };
    }).sort((a, b) => a.ink - b.ink);
  }

  function colorRamp(palette) {
    const colors = palette.map(rgb);
    return Array.from({ length: 256 }, (_, i) => {
      const position = i / 255 * (colors.length - 1);
      const from = Math.floor(position);
      const to = Math.min(from + 1, colors.length - 1);
      const mix = position - from;
      return colors[from].map((value, c) => Math.round(value + (colors[to][c] - value) * mix));
    });
  }

  function interpolationByPixel(length, step, cells) {
    const indexes = new Uint16Array(length);
    const fractions = new Float32Array(length);
    for (let i = 0; i < length; i++) {
      const position = Math.max(0, Math.min(cells - 1, (i + 0.5) / step - 0.5));
      indexes[i] = Math.floor(position);
      fractions[i] = position - indexes[i];
    }
    return { indexes, fractions };
  }

  function grainAt(x, y) {
    let seed = Math.imul(x + 101, 0x9e3779b1) ^ Math.imul(y + 313, 0x85ebca6b);
    seed = Math.imul(seed ^ (seed >>> 15), 0xc2b2ae35);
    return ((seed ^ (seed >>> 16)) >>> 0) / 4294967296;
  }

  function asciiRenderer(output, { scale = 1, palette = CLAY_COLORS, relief = 1 }, matte) {
    if (!Number.isInteger(scale) || scale < 1) throw new RangeError('ASCII scale must be a positive integer.');
    const cellW = 4 * scale;
    const cellH = 6 * scale;
    const cols = Math.ceil(output.width / cellW);
    const rows = Math.ceil(output.height / cellH);
    const w = cols * cellW;
    const h = rows * cellH;
    const cellSamples = surface(cols, rows);
    const clay = surface(w, h);
    const frame = clay.createImageData(w, h);
    const heights = new Uint8Array(w * h);
    const tones = new Float32Array(cols * rows);
    const atlas = glyphAtlas(scale);
    const ramp = colorRamp(palette);
    const ix = interpolationByPixel(w, cellW, cols);
    const iy = interpolationByPixel(h, cellH, rows);

    return (source, destination, textRows) => {
      const { data } = sample(cellSamples, source, matte);
      for (let row = 0; row < rows; row++) {
        let line = '';
        for (let col = 0; col < cols; col++) {
          const cell = row * cols + col;
          const tone = Math.pow(luminance(data, cell * 4), 0.86);
          tones[cell] = tone;
          const grain = grainAt(col, row) - 0.5;
          const index = Math.round((tone + grain * 0.085) * (atlas.length - 1));
          const glyph = atlas[Math.max(0, Math.min(atlas.length - 1, index))];
          for (let dy = 0; dy < cellH; dy++) {
            const start = (row * cellH + dy) * w + col * cellW;
            heights.set(glyph.rows[dy], start);
          }
          if (textRows) line += glyph.char;
        }
        if (textRows) textRows.push(line);
      }

      // A continuous base tone holds the image together between raised glyphs.
      // Slopes catch upper-left light and the glyphs cast a short lower-right shadow.
      for (let y = 0; y < h; y++) {
        const topRow = iy.indexes[y] * cols;
        const bottomRow = Math.min(iy.indexes[y] + 1, rows - 1) * cols;
        const t = iy.fractions[y];
        const up = y > 0 ? -w : 0;
        const down = y + 1 < h ? w : 0;
        for (let x = 0; x < w; x++) {
          const leftCol = ix.indexes[x];
          const rightCol = Math.min(leftCol + 1, cols - 1);
          const u = ix.fractions[x];
          const top = tones[topRow + leftCol] * (1 - u) + tones[topRow + rightCol] * u;
          const bottom = tones[bottomRow + leftCol] * (1 - u) + tones[bottomRow + rightCol] * u;
          const tone = top * (1 - t) + bottom * t;
          const p = y * w + x;
          const raised = heights[p];
          const left = x > 0 ? -1 : 0;
          const right = x + 1 < w ? 1 : 0;
          const slopeX = heights[p + right] - heights[p + left];
          const slopeY = heights[p + down] - heights[p + up];
          const bevel = (slopeX * 0.045 + slopeY * 0.065) * (raised ? 1 : 0.35);
          const shadow = heights[p + up + left] * (1 - raised) * 0.075;
          const shade = 0.02 + tone * 0.79 + relief * (raised * (0.095 + tone * 0.085) + bevel - shadow);
          const color = ramp[Math.max(0, Math.min(255, Math.round(shade * 255)))];
          writeRGB(frame.data, p * 4, color);
        }
      }
      clay.putImageData(frame, 0, 0);
      destination.drawImage(clay.canvas, 0, 0, output.width, output.height, 0, 0, output.width, output.height);
    };
  }

  function createRenderer(output, options = {}) {
    if (!output.width || !output.height) throw new RangeError('Set the output Canvas dimensions before creating a renderer.');
    const destination = output.getContext('2d', { alpha: false });
    const matte = options.matte ?? '#142020';
    const modes = {
      dither: ditherRenderer(output, options.dither ?? {}, matte),
      pixel: pixelRenderer(output, options.pixel ?? {}, matte),
      ascii: asciiRenderer(output, options.ascii ?? {}, matte),
    };
    return (source, mode, { captureText = false } = {}) => {
      if (!Object.hasOwn(modes, mode)) throw new RangeError(`Unknown renderer: ${mode}`);
      const textRows = captureText && mode === 'ascii' ? [] : undefined;
      destination.imageSmoothingEnabled = false;
      modes[mode](source, destination, textRows);
      return textRows?.join('\n');
    };
  }

  window.RasterGame = Object.freeze({ createRenderer });
})();
