<!-- Copied from EDGEweb's docs/wiki/edgemap/index.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/ (reviewed 2026-12-14) -->

# EDGEmap

EDGEmap is a map making tool for Cyberpunk 2077. It runs inside VS Code. You make a **map**: a new city for the game's map screen, built from 3D models, with its own markers, districts and gangs. One button turns it into a mod. In the game, the hub's MAP cell then reads MAPS, with your map beside Night City's.

You don't write code for any of this.

**New here?** Read this page, then [Install and set up](https://edgemodders.ai/wiki/edgemap/install.html), then [Your first map](https://edgemodders.ai/wiki/edgemap/first-map.html) (about fifteen minutes). To look round a finished map first, fetch [the Hong Kong starter](https://edgemodders.ai/wiki/edgemap/starter.html). The other pages are for looking things up.

(Screenshot on the wiki, "EDGEmap's map editor": VS Code with EDGEmap's map editor open on the Hong Kong starter: pink buildings, teal roads, dark terrain and water, district outlines with their name labels and a few markers. The toolbar with Marker, District, Load model, Top-down, Fit and Add to Project. EDGEmap's side bar on the left with the Maps, Markers, Districts and Properties views.)

| On this page | |
|---|---|
| [What it's for](https://edgemodders.ai/wiki/edgemap/#what-its-for) | Why a new map is hard to make by hand |
| [What it can do](https://edgemodders.ai/wiki/edgemap/#what-it-can-do) | The features, each with its page |
| [Words you'll meet](https://edgemodders.ai/wiki/edgemap/#words-youll-meet) | Map, model, marker, district, bake and the rest |
| [Why you might want it](https://edgemodders.ai/wiki/edgemap/#why-you-might-want-it) | |
| [How it fits into EDGE](https://edgemodders.ai/wiki/edgemap/#how-it-fits-into-edge) | What it needs from the other tools |
| [Status](https://edgemodders.ai/wiki/edgemap/#status) | The current release, and what was tested how |
| [In this section](https://edgemodders.ai/wiki/edgemap/#in-this-section) | Every page |

## What it's for

The game's map screen is not a picture. It is a small 3D scene: meshes for buildings, roads, terrain and water, drawn with the game's own map materials, with areas for the districts and a screen file that shows it all. The markers on it are map pins that scripts register, and the list of screens the game can open is one more game file.

Adding a city by hand means making every one of those files, in the game's formats, and writing the scripts that fill them in.

EDGEmap keeps your map as one small file and shows it as it will look in the game. **Add to Project** then writes all of the game files for you, into your **project**, the folder your mod's files are kept in. [REDcode](https://edgemodders.ai/wiki/redcode/) or WolvenKit packs the project into a mod.

## What it can do

| You can | Where |
|---|---|
| **Make a map** on an empty plane the size of the game's map, or open one you saved | [The map editor](https://edgemodders.ai/wiki/edgemap/editor.html) |
| **Load GLB models as the city**, drawn in the game map's look: pink buildings, teal roads, dark terrain and water | [The map editor](https://edgemodders.ai/wiki/edgemap/editor.html#models) |
| **Place markers** of the game's own kinds, such as fast travel points, vendors and jobs, and filter them as the game's map does | [Markers, districts and gangs](https://edgemodders.ai/wiki/edgemap/markers-districts.html#markers) |
| **Draw districts** from above, then name them, colour them and give each an icon | [Markers, districts and gangs](https://edgemodders.ai/wiki/edgemap/markers-districts.html#districts) |
| **Add gangs and factions**, each with a name and an icon, listed in the districts they operate in | [Markers, districts and gangs](https://edgemodders.ai/wiki/edgemap/markers-districts.html#gangs-and-factions) |
| **Turn the map into a mod** with one button | [Add to Project and the game](https://edgemodders.ai/wiki/edgemap/add-to-project.html) |
| **Make the map a place V can stand**, with fast travel to it | [Add to Project and the game](https://edgemodders.ai/wiki/edgemap/add-to-project.html#a-place-v-can-stand) |
| **See what a project holds** for EDGEmap: each map, and the files written for it | [The map editor](https://edgemodders.ai/wiki/edgemap/editor.html#the-project-view) |
| **Start from a finished map**, the Hong Kong starter | [The Hong Kong starter](https://edgemodders.ai/wiki/edgemap/starter.html) |
| **Ask an assistant** to do any of this: Claude Code today | [Assistants](https://edgemodders.ai/wiki/edgemap/assistants.html) |

Laying roads and placing buildings inside the editor, and an in-game app, are planned and not built yet.

## Words you'll meet

| Word | Means |
|---|---|
| **Map** | A city for the game's map screen: models, markers, districts and gangs. In EDGEmap it is one file, `<name>.edgemap.json` |
| **Map screen** | The game's full-screen map, opened from the hub |
| **The hub** | The game's menu with the cells for the inventory, the journal, the map and the rest |
| **Model** | A 3D file in the GLB format, made in Blender or another 3D program. A map's city is one or more models |
| **Kind** | What a model is drawn as: buildings, roads, paths, terrain or water. For a marker, what it marks: a fast travel point, a ripperdoc and so on |
| **Marker** | A pin on the map with a name and a description. The game calls them map pins |
| **District** | An area of the map with a name, an outline and an icon. The game names the district under the cursor on a bar |
| **Gang or faction** | A name and an icon, listed in each district it operates in |
| **Place in the world** | Where the map's own 0, 0, 0 sits in the game's world. It matters when V can travel to the map's city |
| **Add to Project**, or **bake** | Turn the map file into the game's own files, inside a project |
| **Project** | Your mod project: a folder with a `.cpmodproj` file and a `source` folder. REDcode and WolvenKit use the same kind |
| **Pack** | Turn a project into the mod's files. REDcode or WolvenKit does it |
| **Framework** | A mod that other mods need in order to work. A baked map needs redscript, Codeware and TweakXL |
| **REDbridge** | The part of EDGE that reads and writes the game's file formats. Add to Project works through it |

More terms are in the wiki's [glossary](https://edgemodders.ai/wiki/glossary.html).

## Why you might want it

| If you... | EDGEmap gives you |
|---|---|
| Have a city as 3D models and want it on the game's map | Load the models, press Add to Project, pack and deploy |
| Want the map to feel like the game's | The game's own marker kinds, filter groups, district bar and gang rows, filled with your names and icons |
| Are building a place V can visit | A place in the world for the map, V's own marker on it, and fast travel in and out |
| Would rather read a map than a pile of game files | One plain text file per map, which you can keep under version control |
| Would rather ask than click | Claude Code can make and change maps with you: [Assistants](https://edgemodders.ai/wiki/edgemap/assistants.html) |

## How it fits into EDGE

| Part | Role for EDGEmap |
|---|---|
| [REDbridge](https://edgemodders.ai/wiki/redbridge/) | Needed for Add to Project. REDcode, EDGEdeck or REDnode's Mod Manager fetch it; EDGEmap finds their copy by itself |
| [REDcode](https://edgemodders.ai/wiki/redcode/) | Recommended. It makes and holds your project and packs it. With REDcode installed, EDGEmap works on REDcode's open project. WolvenKit can pack the project too |
| [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/) | Recommended. The mod manager: it fetches the frameworks and deploys your mod into the game |
| [REDnode](https://edgemodders.ai/wiki/rednode/) | Not needed for a map on the map screen. A walkable city that a mod places in the world, as the Hong Kong mod does, runs on it |
| Claude and other assistants | EDGEmap's MCP server lets an AI assistant work with maps: [Assistants](https://edgemodders.ai/wiki/edgemap/assistants.html) |

EDGEmap ships no game data. Add to Project reads the game's own map screen from your game each time it runs.

## Status

**A first release.** The latest is EDGEmap 0.2.0 (2026-12-13), tested on game 2.51, on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Edgemodders.edgemap), [Open VSX](https://open-vsx.org/extension/edgemodders/edgemap) and [GitHub](https://github.com/Edgemodders/EDGEmap/releases). Its MCP server is on npm as `@edgemodders/edgemap-mcp`. Windows only.

| | |
|---|---|
| **Works, and seen in the game** | A baked map under MAPS in the hub, with its models, markers, districts, gangs and icons; fast travel to the map's place and back. Seen with the [Hong Kong](https://edgemodders.ai/wiki/edgemap/starter.html#the-hong-kong-mod) map, which is made with EDGEmap |
| **Works, tested in VS Code** | The map editor, markers, districts and gangs, Add to Project, the Project view and the Hong Kong starter. The MCP server was run by script, not yet by an assistant on a real map |
| **Limits** | One map mod installed at a time. At most six districts on a baked map. A district's colour shows in the editor only. GLB models only |
| **Not there yet** | Roads and buildings laid in the editor. The in-game app. EDGEmap's tools inside EDGEchat and REDagent |

A baked map needs redscript, Codeware and TweakXL in builds for your game version. For game 2.51 those are RED4ext 1.32.0, Codeware 1.22.0 and TweakXL 1.13.0 or later, all released on 2026-12-14. EDGEmap's tests ran on earlier 2.51 builds of the same frameworks. Its Nexus Mods page is not published yet.

Each version's changes are in EDGEmap's [changelog](https://github.com/Edgemodders/EDGEmap/blob/main/CHANGELOG.md).

## In this section

| Page | What it covers |
|---|---|
| [Install and set up](https://edgemodders.ai/wiki/edgemap/install.html) | What you need, installing it, its views, updating and uninstalling |
| [Your first map](https://edgemodders.ai/wiki/edgemap/first-map.html) | A walk-through: a map with a model, a marker, a district and a gang, baked into a project |
| [The map editor](https://edgemodders.ai/wiki/edgemap/editor.html) | Moving round, models, the side bar's views, Properties, saving |
| [Markers, districts and gangs](https://edgemodders.ai/wiki/edgemap/markers-districts.html) | Every marker kind, drawing and reshaping districts, gangs, icons |
| [Add to Project and the game](https://edgemodders.ai/wiki/edgemap/add-to-project.html) | The bake, what it writes, packing and deploying, what you see in the game, a place V can stand |
| [The Hong Kong starter](https://edgemodders.ai/wiki/edgemap/starter.html) | A finished map to look round and change, and the Hong Kong mod |
| [Assistants](https://edgemodders.ai/wiki/edgemap/assistants.html) | Claude Code making and changing maps with you |
| [Settings and commands](https://edgemodders.ai/wiki/edgemap/settings.html) | Every setting, command and button, and where things are kept |
| [Troubleshooting](https://edgemodders.ai/wiki/edgemap/troubleshooting.html) | What you see, and what to do |

## Reference

- [EDGEmap's docs](https://edgemodders.github.io/EDGEmap/): the [design](https://edgemodders.github.io/EDGEmap/design.html), with what the bake writes and how, and the [tests](https://edgemodders.github.io/EDGEmap/testing.html)
- [Source and issues](https://github.com/Edgemodders/EDGEmap)
- [The Hong Kong mod](https://github.com/Edgemodders/HongKong): the first map made with EDGEmap

EDGEmap is not affiliated with CD PROJEKT RED. It reads and writes the game's files through [WolvenKit](https://github.com/WolvenKit/WolvenKit)'s engine, and its maps run on redscript by jekky and Codeware and TweakXL by psiberx.
