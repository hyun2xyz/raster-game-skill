---
name: raster-game
description: Build or adapt games with ordered dithering, limited-palette pixel art, or dense ASCII that looks like raised clay. Use for playable prototypes, in-game raster effects, and same-image comparisons of these three renderers.
---

# Raster Game

1. Identify the game loop, the camera view and the readable silhouette of the player, interactive objects, and obstacles. For an existing game, keep its engine and gameplay conventions. For a new browser prototype, start with `index.html` and `src/game.js`.
2. Draw the game world into a shared frame. Apply the selected renderer to that frame and draw HUD text, menus, and accessible controls separately. Keep movement, collision, interactions, and progress in game coordinates. Preserve them when switching modes mid-game.
3. Choose the rendering method for the requested look. Use ordered Bayer thresholds for a stable two-ink pattern, a low-resolution grid with nearest-neighbor enlargement for hard-edged pixel art, or fine ASCII cells with directional lighting and contact shadows for clay relief. Read `docs/renderer-recipes.md` for the frame API and tuning guidance.
4. Test the normal play path through one complete objective. Check moving silhouettes and important landmarks in each requested mode. If a comparison is requested, open `compare.html` and feed the same RGB frame to all three passes. Export the labeled PNG and inspect a 1:1 or enlarged ASCII crop to check glyph shapes and relief.
