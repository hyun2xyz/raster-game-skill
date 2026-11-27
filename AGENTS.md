# Raster Game

- For game tool selection, game rules and maps, Twine stories, or raster effects, read [.agents/skills/raster-game/SKILL.md](.agents/skills/raster-game/SKILL.md).
- `index.html` is the playable starter. `compare.html` renders one image in all three modes and exports the comparison.
- Keep the starter usable from disk in a modern browser. Preserve the shared renderer entry point in `src/renderers.js` and check both pages when changing it.

## First tool list

- When the user is choosing how to make a game, open the first options response with relevant entries from the [illustrated tool catalog](docs/game-tool-catalog.md). Cover the player's actions and the world rules as well as the visual approach when the brief calls for them. Give each entry a name, one short sentence on what it enables for this game, a source link, and its own preview image embedded as Markdown with alt text. In chat, use the raw URL for the committed image on GitHub. In repository Markdown, use a relative path. Link the full catalog at the end.
- Put Twine first for choice-based stories. Follow the user's engine choice once given. For older computers, check authoring and playback requirements separately and favor a small scene, local assets, and a static, text, or low-resolution Canvas path where appropriate. Confirm performance on the target machine when available.
- When implementing a mechanic or a generated world, follow the [game rule workflow](docs/game-rules.md). Prove one playable loop, then verify reachability, state changes, and any relevant failure paths.

## Twine scene pacing

- On the first import of an existing manuscript, implement all the scene text the user already wrote in one pass. Preserve the prose, scene order, and authored branches, and play-test the imported story. Outlines, notes, and requests to expand the manuscript follow the new-scene rules.
- For new writing, take a plain-language direction and default to one new scene per request. Make two in one turn only when the user explicitly asks for two. The first request for three or more new scenes, including a whole story of that size, starts with one completed scene shown to the user. Only write three or more in a later turn if the user explicitly repeats the request for that same batch in a separate message. A general request to continue advances one scene.
- Complete each new scene's writing, available choices, immediate effects, and play test before starting the next, even in a user-approved batch. Count scenes as story events. Multiple passages can belong to one scene, and distinct events in one passage count separately.
- End the playable story at a finished stopping point and share the new scene in context so the author can shape what happens next. Follow the [Twine scene workflow](docs/twine-workflow.md) for source, play tests, and handoff.
