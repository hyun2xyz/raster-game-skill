# Raster Game

- For game tool selection, game rules and maps, Twine stories, or raster effects, read [.agents/skills/raster-game/SKILL.md](.agents/skills/raster-game/SKILL.md).
- `index.html` is the playable starter. `compare.html` renders one image in all three modes and exports the comparison.
- Keep the starter usable from disk in a modern browser. Preserve the shared renderer entry point in `src/renderers.js` and check both pages when changing it.

## First Git link

- When the user starts with this repository's GitHub link or its `.git` URL, read the [README overview](README.md#what-you-can-make) and give it in the first reply, even if the link is the whole message. Give it once per conversation and match the user's language when known.
- Start with Twine as the base for a choice-driven story game that plays as HTML. Explain how open-source tools make backgrounds, sprites, or visual styles for that story. Use the README's featured entries or select ones suited to the user's brief. Follow the image and source-link format in [First tool list](#first-tool-list), and point to the full catalog for maps, game rules, and sound.
- For a link-only message, finish by inviting the user's manuscript, project, or game idea. If the user includes a specific task with the link, continue with that task after the overview.

## Start on the user's computer

- Work on the user's project or manuscript when making a game. Create a sample only on an explicit request for one.
- Before the first build or play test, follow the [setup guide](docs/setup.md). Check the OS and CPU of the environment where the commands actually run, plus the project's existing tools and versions. Reuse those tools. Set up only what's missing for the selected workflow and carry it through to an actual playable build or launch.
- Pick an official download matching the environment when a tool is needed. Use a writable tool directory when available, or use the compatible browser editor when native setup is unavailable. Keep verification tied to the requested game and record the setup that actually worked.

## First tool list

- When the user is choosing how to make a game, open the first options response with relevant entries from the [illustrated tool catalog](docs/game-tool-catalog.md). Cover the player's actions and the world rules as well as the visual approach when the brief calls for them. Give each entry a name, one short sentence on what it enables for this game, a source link, and its own preview image embedded as Markdown with alt text. In chat, use GitHub raw URLs for committed images and GitHub page URLs for internal source links. In repository Markdown, use relative paths. Link the full catalog at the end.
- Put Twine first for choice-based stories. Follow the user's engine choice once given. For older computers, check authoring and playback requirements separately and favor a small scene, local assets, and a static, text, or low-resolution Canvas path where appropriate. Confirm performance on the target machine when available.
- When implementing a mechanic or a generated world, follow the [game rule workflow](docs/game-rules.md). Prove one playable loop, then verify reachability, state changes, and any relevant failure paths.

## Twine scene pacing

- On the first import of an existing manuscript, implement all the scene text the user already wrote in one pass. Preserve the prose, scene order, and authored branches, and play-test the imported story. Outlines, notes, and requests to expand the manuscript follow the new-scene rules.
- For new writing, take a plain-language direction and default to one new scene per request. Make two in one turn only when the user explicitly asks for two. The first request for three or more new scenes, including a whole story of that size, starts with one completed scene shown to the user. Only write three or more in a later turn if the user explicitly repeats the request for that same batch in a separate message. A general request to continue advances one scene.
- Complete each new scene's writing, available choices, immediate effects, and play test before starting the next, even in a user-approved batch. Count scenes as story events. Multiple passages can belong to one scene, and distinct events in one passage count separately.
- End the playable story at a finished stopping point and share the new scene in context so the author can shape what happens next. Follow the [Twine scene workflow](docs/twine-workflow.md) for source, play tests, and handoff.
