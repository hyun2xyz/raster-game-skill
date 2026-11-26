# Renderer recipes

`src/renderers.js` is a classic browser script shared by Night Survey and the image comparison. Set the output Canvas dimensions, then create one renderer for that Canvas. Pass in a Canvas, a decoded image, or another drawable Canvas source with the same aspect ratio. `compare.html` shows how to fit a differently sized image onto a shared frame.

```html
<script src="src/renderers.js"></script>
<script>
  const render = RasterGame.createRenderer(outputCanvas, {
    dither: { width: 432, inks: ['#142020', '#ede4bb'], exposure: 0 },
    pixel: { width: 144 },
    ascii: { scale: 1, relief: 1 },
  });

  render(sceneCanvas, 'dither');
  render(sceneCanvas, 'pixel');
  const text = render(sceneCanvas, 'ascii', { captureText: true });
</script>
```

Each call paints the same destination. Create the renderer again when its output dimensions change. Width options select working grid widths. Use an integer divisor of the output width when every enlarged block needs the same size. The palette options accept six-digit RGB hex colors. Supply two `dither.inks`, use `pixel.palette` as a discrete set, and use `ascii.palette` as a ramp running from shadow to light.

| Mode | Default at 864 × 576 | Tuning |
| --- | --- | --- |
| Dither | 432 × 288 working grid, 8 × 8 Bayer threshold | Adjust `dither.width` for dot pitch. `exposure` shifts the sampled luminance before the threshold. Keep the grid anchored across frames so static areas stay stable. |
| Pixel | 144 × 96 working grid, 22 available colors, 6 px blocks | Use a compact palette with distinct player, obstacle and pickup values. Test silhouettes at the working resolution. Use nearest-neighbor enlargement for discrete colors. |
| Clay ASCII | 216 × 96 characters, each 4 × 6 px | The atlas ranks real ASCII glyphs by ink coverage. `ascii.scale` enlarges integer cell dimensions, and `ascii.relief` controls the bevel and contact shadows. Start at scale `1` for fine surface grain. |

The ASCII pass samples a luminance value per cell, chooses a glyph by coverage, and stamps the bitmap into a height field. A stable per-cell variation shifts the choice slightly. The colors come from a smooth luminance ramp with upper-left bevels and lower-right contact shadows applied from the height field. `captureText` returns the same chosen glyphs as rows of ASCII. Keep a letter-boxed full frame for comparisons and check moving bright edges in the game, where small changes in glyphs are easiest to see.

For a larger game, profile playback at the target viewport. Cache static layers and refresh the visual pass at a budget your device can sustain. The starter repaints while the rover moves and on game-state changes, with movement sampled separately from the 30 fps render cap.
