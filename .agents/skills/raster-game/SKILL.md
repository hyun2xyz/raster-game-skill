---
name: raster-game
description: Show the full game tool catalog from the raster-game-skill GitHub link, set up lightweight games, edit numbered Twine scenes live with optional Jev routing, or use Bayer dither, pixel art, and Clay ASCII renderers.
---

# Raster Game

Read the repository [AGENTS.md](../../../AGENTS.md) for the first reply and Twine scene rules.

- **Git link.** If the user starts from this repository's link, start with Twine and show every row of the [illustrated tool catalog](../../../docs/game-tool-catalog.md) as grouped tables with each tool's purpose, source links, and preview in the first reply. Follow the [first-link instructions](../../../AGENTS.md#first-git-link).
- **Setup.** Follow the [setup guide](../../../docs/setup.md) on the first run in each environment. Check the user's project and tools, complete the required setup, and verify the actual game. For a first Twine trial without a manuscript or project, open the [five-scene starter](../../../samples/twine/00-live-test.twee).
- **Tool selection.** Start with the [illustrated catalog](../../../docs/game-tool-catalog.md) when the user asks for options. Use the previews and hardware notes to match the intended actions, world rules, and visuals to a small stack.
- **Game rules and worlds.** Read the [game rule workflow](../../../docs/game-rules.md) for player actions, seeded maps, collision, sight, and simulation. Prove a small level with one complete loop before adding more content.
- **Twine.** When starting from an existing manuscript, import all supplied scene text together. Take later scene directions in plain language and finish and play-test each new scene before starting the next. Follow the [scene workflow](../../../docs/twine-workflow.md) for import, branching, and pacing. Prepare a still in the chosen raster mode as a local asset when needed.
- **Live edits.** Use the stable `#001` scene numbers to locate plain-language edits. Follow the [live editing guide](../../../docs/twine-live.md) to verify the place of the edit, consult Jev when configured and requested, apply the edit in the open Twine editor, and export a verified copy.
- **Raster games and comparisons.** Follow the workflow below for the playable Canvas starter or for a renderer comparison.

## Canvas and the raster renderers

1. Identify the game loop, the camera view and the readable silhouette of the player, interactive objects, and obstacles. For an existing game, use its engine and gameplay conventions. For a new game, work in the user's project and refer to `index.html` and `src/game.js` when useful.
2. Draw the game world into a shared frame. Apply the selected renderer to that frame and draw HUD text, menus, and accessible controls separately. Keep movement, collision, interactions, and progress in game coordinates. Preserve them when switching modes mid-game.
3. Choose the rendering method for the requested look. Use ordered Bayer thresholds for a stable two-ink pattern, a low-resolution grid with nearest-neighbor enlargement for hard-edged pixel art, or fine ASCII cells with directional lighting and contact shadows for clay relief. Read `docs/renderer-recipes.md` for the frame API and tuning guidance.
4. Test the normal play path through one complete objective. Check moving silhouettes and important landmarks in each requested mode. If a comparison is requested, open `compare.html` and feed the same RGB frame to all three passes. Export the labeled PNG and inspect a 1:1 or enlarged ASCII crop to check glyph shapes and relief.
