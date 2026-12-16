<!-- Copied from EDGEweb's docs/wiki/edgemap/add-to-project.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/add-to-project.html (reviewed 2026-12-14) -->

# Add to Project and the game

**Add to Project** turns the map into the game's own files, inside a mod project. People also call this the **bake**. After it, you pack the project and deploy the mod as you would any other.

| On this page | |
|---|---|
| [Before you press it](https://edgemodders.ai/wiki/edgemap/add-to-project.html#before-you-press-it) | What it needs |
| [Pressing it](https://edgemodders.ai/wiki/edgemap/add-to-project.html#pressing-it) | What it asks, how long it takes, what it says |
| [What it writes](https://edgemodders.ai/wiki/edgemap/add-to-project.html#what-it-writes) | Every file, in plain words |
| [Pack and deploy](https://edgemodders.ai/wiki/edgemap/add-to-project.html#pack-and-deploy) | |
| [In the game](https://edgemodders.ai/wiki/edgemap/add-to-project.html#in-the-game) | What a player sees |
| [A place V can stand](https://edgemodders.ai/wiki/edgemap/add-to-project.html#a-place-v-can-stand) | Fast travel to your city |
| [Limits](https://edgemodders.ai/wiki/edgemap/add-to-project.html#limits) | One map mod, six districts and the rest |

## Before you press it

| It needs | Why |
|---|---|
| The map saved | Its files are named after the map, and the project is looked for round it |
| Cyberpunk 2077 installed | The bake reads the game's own map screen, map entity and menu list from your game and changes copies of them. EDGEmap itself ships no game file |
| [REDbridge](https://edgemodders.ai/wiki/redbridge/) | It reads and writes the game's file formats. [REDcode](https://edgemodders.ai/wiki/redcode/), [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/) or REDnode's Mod Manager fetch it, and EDGEmap uses the newest copy it finds |

The game does not need to be running, and it is better closed.

## Pressing it

The button is in three places: the editor's toolbar, the map's own sheet in Properties, and the command palette (**EDGEmap: Add to Project**).

| It may ask | Answer |
|---|---|
| To save the map first | **Save**, then press Add to Project again |
| For the game's folder, once, when it is not in a usual Steam or GOG place | **Choose the Folder**, and pick the folder that holds `bin\x64\Cyberpunk2077.exe`. It is remembered |
| Which project, when the map is in none | **Make a Project Here** makes one in the map's folder. **Choose a Project...** picks one you have |
| Whether to move the map's file, when it lies outside the project | **Move It Into the Project** moves the file, and its icons' pictures, once the bake is done, and opens it from there. **Leave It Where It Is** bakes and leaves the map alone |

Then it works for about a minute. A note at the bottom right names each step: the models, each mesh, the icons, the map entity, the map screen, the menu entry, the scripts.

When it is done, a message says what was written, such as "Hong Kong is in the project: 9 mesh file(s), 935,390 triangles, 5 district(s)."

| Button on the message | What it does |
|---|---|
| **Show the Details** | Opens EDGEmap's output: each mesh with its kind, every file written, and a line for anything left out or to check |
| **Open the Project Folder** | Opens the project's `source` folder in File Explorer |

A yellow message means something was left out or needs a look. The usual causes:

| The details say | What to do |
|---|---|
| A model is left out: its file was not found | The GLB was moved or deleted. Load it again |
| Parts that are not triangles were left out | Triangulate the model on export |
| A district has no outline and is left out | Draw its outline, or remove it |
| A district is left out: the game's map takes at most 6 districts | See [At most six](https://edgemodders.ai/wiki/edgemap/markers-districts.html#at-most-six) |
| A marker lies outside the map's bounds | The game's cursor cannot reach it. Move it, or widen the map's ground corners in [its sheet](https://edgemodders.ai/wiki/edgemap/editor.html#the-maps-own-sheet) |
| The map has no models | Its screen would show an empty map. Load a model |

Press Add to Project again whenever the map changes. It writes every file again over the last set, and empties the map's own folder first, so a model you took off the map leaves no mesh behind.

## What it writes

All of it goes under the project's `source` folder. `<id>` is the map's id, made from its name when the map was made.

| File | What it is |
|---|---|
| `archive\mod\edgemap\<id>\<id>_<kind>_<n>.mesh` | Your models, by kind, with the game's own map materials |
| `archive\mod\edgemap\<id>\<id>_3dmap_view.ent` | The scene the map screen shows: your meshes, your districts' areas, and Night City's parts hidden |
| `archive\mod\edgemap\<id>\<id>_world_map.inkwidget` | A copy of the game's map screen that shows that scene |
| `archive\mod\edgemap\<id>\<id>_icons.xbm` and `.inkatlas` | Your district and gang icons on one sheet, when the map has any |
| `archive\base\gameplay\gui\fullscreen\menu.inkmenu` | The game's list of screens, with one more entry for your map. This is **a replaced game file**: see [Limits](https://edgemodders.ai/wiki/edgemap/add-to-project.html#limits) |
| `resources\r6\scripts\EDGEmap\EDGEmap.reds` | The script every EDGEmap map shares. It makes the MAPS list and runs a map's screen |
| `resources\r6\scripts\EDGEmap\EDGEmap.Map_<id>.reds` | Your map's own script: its name, place, markers, districts and gangs |
| `resources\r6\tweaks\EDGEmap\<id>.yaml` | The map screen's camera settings, with the cursor's edges round your map |
| `raw\mod\edgemap\<id>\` | The GLB files and the icon sheet the game files were made from. Not part of the mod |

The [Project view](https://edgemodders.ai/wiki/edgemap/editor.html#the-project-view) lists the same files, map by map.

Several maps can be baked into one project. Each adds its own entry to the project's menu list, and they share the one script.

## Pack and deploy

EDGEmap stops at the project. Packing and deploying are the same as for any mod:

1. **Pack** the project: REDcode's **Pack** button, or WolvenKit. See [Pack and install](https://edgemodders.ai/wiki/redcode/pack-install.html).
2. **Deploy** the mod with [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/), with the game closed.
3. Start the game.

The game needs redscript, Codeware and TweakXL: see [What each feature needs](https://edgemodders.ai/wiki/edgemap/install.html#what-each-feature-needs). A change to a map means all three steps again, and a restart of the game, because scripts are read only when the game starts.

## In the game

| Where | What a player sees |
|---|---|
| The hub | The map cell reads **MAPS**. Pointing at it shows a panel with **NIGHT CITY** and one button for each installed map |
| **NIGHT CITY** | The game's own map, as always |
| Your map's button | The game's map screen on your city, in the game map's look, with the game's own panning, zoom and filters |
| Markers | Yours only, as real map pins with the game's icons. Pointing at one shows its name and description |
| Districts | The outline under the cursor lights up. The bar names the district, shows its icon and lists its gangs with theirs |
| The edges | The cursor stops at the map's ground corners |
| V's marker | Not shown, unless V can stand in the map's place and is there |

(Screenshot on the wiki, "MAPS in the hub": The game's hub menu with the map cell reading MAPS and its panel open: a NIGHT CITY button and a HONG KONG button.)

(Screenshot on the wiki, "A baked map on the game's map screen": The game's map screen showing the Hong Kong map: pink buildings, teal roads and dark water, a few of the map's own pins, the cursor over a district with its outline lit, and the bar naming the district with its icon and gang rows.)

## A place V can stand

A map can be only a map: something to look at. Or the city it shows can be a place in the game's world that V travels to. Three fields in [the map's own sheet](https://edgemodders.ai/wiki/edgemap/editor.html#the-maps-own-sheet) set that up.

| Field | What it does |
|---|---|
| **Place in the world** | Where the map's own 0, 0, 0 sits in the game's world, in metres. Everything on the map is moved by it at the bake, so the map and the world agree. The Hong Kong map's is -12000, 0, 30: twelve kilometres west of Night City |
| **V can stand in this place** | On: V's marker shows on your map while V is there, your map opens on V, and a click on one of your **Fast travel point** markers takes V to it. From there, a click on one of Night City's fast travel pins takes V back |
| **The ground is spawned by a mod** | On, for ground that a mod puts into the world while the game runs: a fast travel marker then takes V in only once that ground is there, and shows a message otherwise |

**EDGEmap makes the map, not the ground.** A fast travel marker sends V to the marker's place in the world. If nothing is there to stand on, V falls, and the game puts V back where V was. Something else has to put ground and a city there:

| The ground comes from | Set |
|---|---|
| Sectors baked into the world by a mod, there from the game's start | **V can stand in this place** on |
| A mod that spawns it while the game runs, such as a [REDnode](https://edgemodders.ai/wiki/rednode/) app | **The ground is spawned by a mod** on as well. The mod tags its ground entity `edgemap_<id>_ground` through Codeware's dynamic entity system, and the marker waits for that tag |
| Nothing yet | Leave **V can stand in this place** off |

The [Hong Kong mod](https://edgemodders.ai/wiki/edgemap/starter.html#the-hong-kong-mod) is the worked example of the second row: its own REDnode app places the ground and the city after each load.

Places far from Night City work, within the game's world: positions reach about 16 kilometres from its centre.

## Limits

| Limit | Why, and what to do |
|---|---|
| **One map mod installed at a time** | Every baked map replaces the game's `menu.inkmenu` to add its screen, and carries the same shared script. Two map mods clash: only one's screen opens. Several maps in **one** project are fine. A shared framework mod that lifts this is planned |
| **Another mod that replaces `menu.inkmenu`** | Clashes the same way. EDGEdeck's [conflicts](https://edgemodders.ai/wiki/edgedeck/) list shows the file |
| **At most six districts** | The engine's fixed list: see [At most six](https://edgemodders.ai/wiki/edgemap/markers-districts.html#at-most-six) |
| **A district's colour** | Shows in the editor only. The game draws its own outline colour |
| **Marker icons in the editor** | EDGEmap's own drawings. The game shows its real icons |
| **GLB only** | A `.gltf` with separate files is not read |
| **No road pathing** | The game's route line follows Night City's roads, so it is hidden on your map's screen |
