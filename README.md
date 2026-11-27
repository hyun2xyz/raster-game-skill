# Raster Game Skill

Build a lightweight game with open-source tools. The [illustrated game tool catalog](docs/game-tool-catalog.md) covers Twine, procedural worlds, movement and collision, retro first-person engines, and our Bayer dither, pixel art, and Clay ASCII renderers.

![The same survey robot rendered as RGB, Bayer dither, pixel art, and clay ASCII](samples/renderer-comparison.png)

## Start from the Git URL

```sh
git clone https://github.com/hyun2xyz/raster-game-skill.git
cd raster-game-skill
```

Open the cloned folder in Codex or Claude Code. In a terminal, start `codex` or `claude` from the repository root, then use one of these entry points.

| Agent | Invoke |
| --- | --- |
| Codex | `$raster-game Turn Night Survey into a game where the rover lights signal beacons. Keep the three render modes.` |
| Claude Code | `/raster-game Turn Night Survey into a game where the rover lights signal beacons. Keep the three render modes.` |

Both clients use project-local skill files. The playable starter works in a modern desktop or mobile browser. Open `index.html` directly from the cloned folder. Canvas and the bundled files handle the rendering offline.

## Make a Twine story

Use `$raster-game` in Codex or `/raster-game` in Claude Code. If you already have written scenes, paste or attach them and say “Turn this manuscript into a playable Twine story.” The first import can include every scene you wrote.

To start from scratch or continue the imported story, describe one scene in your own words. For example, “Next, the station keeper checks the ticket. Let my character wait if they have none.” The [Twine scene workflow](docs/twine-workflow.md) covers the import and the play test for each new scene.

The [playable example](samples/twine/README.md) shows an imported three-scene manuscript and the same story after one plain-language request.

## Play Night Survey

Collect six cores and return to the marked landing pad. Use arrow keys, WASD, or the on-screen direction buttons. Switch among Dither, Pixel, and Clay ASCII with `1`, `2`, and `3`, or the renderer buttons. Press `R` to restart.

## Compare an image

Open `compare.html`, then choose **Open image** to render a local file. All three passes use the same fitted 864 × 576 frame. **Download PNG** exports the source and the three renders in a single sheet. **Download ASCII text** saves the actual 216 × 96 glyph grid.

- **Dither** uses a locked 8 × 8 Bayer pattern and two inks.
- **Pixel** quantizes a 144 × 96 frame to a small palette, then enlarges the blocks with nearest-neighbor sampling.
- **Clay ASCII** stamps more than 20,000 character cells and shades the glyph height field with bevel light and short shadows. [5× detail](samples/ascii-detail.png) · [Glyph grid](samples/clay-ascii.txt)

The example uses one [generated survey robot photo](assets/survey-robot.jpg). Its [source prompt](assets/source-prompt.md) is included.

## Make a game

Start with one playable loop. The [game rule workflow](docs/game-rules.md) shows how to test actions, routes, and state before growing the world.

Change the world and objectives in `src/game.js`. For a separate project, take `src/renderers.js` and feed it your existing game frame. See the [renderer recipes](docs/renderer-recipes.md) for the API and controls for palette, grid size, and ASCII relief.

## License

[MIT](LICENSE)
