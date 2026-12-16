<!-- Copied from EDGEweb's docs/wiki/edgemap/assistants.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/assistants.html (reviewed 2026-12-14) -->

# Assistants

EDGEmap has a server for AI assistants, `@edgemodders/edgemap-mcp`. With it, an assistant such as Claude Code can find and read your maps, make a new one, change its models, markers, districts and gangs, draw their icons, and run Add to Project. It speaks **MCP**, the protocol assistants use to reach tools.

The server runs without VS Code. If the map is open in EDGEmap's editor, you see each change as soon as the assistant writes it.

| On this page | |
|---|---|
| [Connect Claude Code](https://edgemodders.ai/wiki/edgemap/assistants.html#connect-claude-code) | One command |
| [What to ask](https://edgemodders.ai/wiki/edgemap/assistants.html#what-to-ask) | |
| [The tools](https://edgemodders.ai/wiki/edgemap/assistants.html#the-tools) | All eight |
| [Icons](https://edgemodders.ai/wiki/edgemap/assistants.html#icons) | An assistant can draw them |
| [What is checked](https://edgemodders.ai/wiki/edgemap/assistants.html#what-is-checked) | |
| [Not connected yet](https://edgemodders.ai/wiki/edgemap/assistants.html#not-connected-yet) | EDGEchat, REDagent |

## Connect Claude Code

You need [Node](https://nodejs.org/) 20 or later, and Claude Code.

1. Open a terminal in the folder that holds your maps or your mod project.
2. Run:

```
claude mcp add --scope user edgemap -- npx -y @edgemodders/edgemap-mcp
```

3. Start a **new** Claude Code session in that folder. In it, `/mcp` should list `edgemap`.

The server works on the folder Claude Code was started in: relative paths start there, and that is where it looks for maps. Any other MCP client can run the same server over stdio.

| Option | Or the variable | What it sets |
|---|---|---|
| `--folder <folder>` | `EDGEMAP_FOLDER` | Where relative paths start and where maps are looked for |
| `--game <folder>` | `EDGEMAP_GAME_PATH` | The game's folder. Left out: EDGEmap's, REDcode's or EDGEdeck's setting in VS Code, then the usual Steam, GOG and Epic places |
| `--bridge <REDbridge.exe>` | `REDBRIDGE_EXE` | REDbridge. Left out: the newest copy REDcode, EDGEdeck or REDnode fetched |

Only the bake needs the game and [REDbridge](https://edgemodders.ai/wiki/redbridge/). Reading and changing maps, and icons, need neither.

## What to ask

Plain requests work. Some to start from:

| Ask | The assistant |
|---|---|
| "What maps are in this folder, and what is on the Hong Kong one?" | Lists the map files and describes one: its models, markers, districts, gangs and what a bake would warn about |
| "Add a ripperdoc marker called Doc Lau at x 420, y -310." | Adds the marker with the game's own kind for it |
| "Make a gang called the Harbour Rats, with a badge, and put it in Tsim Sha Tsui and Mong Kok." | Adds the gang, draws its icon and ticks it in both districts |
| "Give every district a badge in the same style." | Draws each one and shows you the sheet |
| "Rename the Central district to Admiralty and move the job marker 200 metres north." | Makes both changes in one go |
| "Bake it." | Runs Add to Project and reports what was written |

The assistant cannot see the 3D view. It works from the map's numbers, so for placing things by eye, use the editor and tell the assistant the coordinates from its bottom-left corner.

## The tools

| Tool | What it does | Changes files |
|---|---|---|
| `map_find` | Lists the map files (`*.edgemap.json`) under a folder | No |
| `map_describe` | Everything a map holds, the project it lies in, and what a bake would warn about | No |
| `map_marker_kinds` | The kinds of marker, in the groups of the game's map filter | No |
| `map_new` | A new, empty map file. Never over one that is there | The new file |
| `map_edit` | A list of changes, all or none: the map's settings, models, markers, districts, gangs | The map file |
| `map_icon` | A district's or gang's icon, from SVG the assistant writes or from a picture file. It answers with the icon as a picture | The map file and its `icons` folder |
| `map_icon_sheet` | Every icon of the map on one sheet, as a picture | No |
| `map_bake` | Add to Project: the map baked into its mod project | The project's `source` folder |

Coordinates are the game's, in metres: x east, y north, z up, in the map's own space.

Nothing here touches the game's folder. Packing and deploying stay with [REDcode](https://edgemodders.ai/wiki/redcode/) and [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/), whose own tools an assistant can use too: see [Connect Claude Code](https://edgemodders.ai/wiki/connect-claude-code.html).

## Icons

An assistant can make icons with no image service and no key. It writes each icon as SVG, `map_icon` saves it beside the map and shows it back, and the assistant can look and try again. A bold badge with strong contrast and a few letters reads best: the game draws an icon about 112 pixels wide on a dark map.

For painted art, make the picture with an image tool and give its file to `map_icon`. [EDGEmat](https://edgemodders.ai/wiki/edgemat/)'s `mat_generate` with `imageOnly` makes one with your own AI image key.

## What is checked

A change goes through the same functions the editor uses, and the file is read back through the editor's own reader before it is written. A change the editor would refuse is refused, and a list of changes with one fault leaves the file as it was. A map is one small text file, so keeping it under version control is an easy way to see and take back what an assistant changed.

## Not connected yet

| Where | State |
|---|---|
| [EDGEchat](https://edgemodders.ai/wiki/edgechat/), the EDGE plugin for Claude Code | EDGEmap's server is not in it yet. Connect it yourself with the command above |
| A **Connect an Assistant** command in the extension | Planned |
| [REDagent](https://edgemodders.ai/wiki/redagent/), the assistant inside the game | Planned |

The server passed its checks run by script as an MCP client. It has not yet been used by an assistant on a real map in a test, so tell us what you find: see [Troubleshooting](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#anything-else).
