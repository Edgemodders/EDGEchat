<!-- Copied from EDGEweb's docs/wiki/edgemap/troubleshooting.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/troubleshooting.html (reviewed 2026-12-14) -->

# Troubleshooting EDGEmap

Find what you see in the left column. If it isn't here, the [last section](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#anything-else) says where to look and where to ask.

| Where are you stuck? | |
|---|---|
| [Setting up](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#setting-up) | The icon, an empty side bar |
| [In the editor](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#in-the-editor) | Models, markers, districts, icons |
| [Add to Project](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#add-to-project) | It fails, or leaves things out |
| [In the game](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#in-the-game) | No MAPS, an empty map, missing pins |
| [Fast travel](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#fast-travel) | V isn't taken in, or falls |
| [The Hong Kong starter](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#the-hong-kong-starter) | |
| [Assistants](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#assistants) | Claude Code can't see EDGEmap |

## Setting up

| You see | Do this |
|---|---|
| No EDGEmap icon in the activity bar after installing | Press `Ctrl+Shift+P`, type `Developer: Reload Window` and press Enter. Still missing: right-click the activity bar and check that **EDGEmap** is ticked |
| The side bar opens but no map does | Expected with no saved map in the folder. Click **New Map**, or **Open a Map File** |
| The Markers and Districts views say "Open a map to see..." | No map's tab is in front. Click the map's tab, or open one from the Maps view |
| A `.edgemap.json` file opens as text | Right-click it in the Explorer, choose **Open With...** and **EDGEmap Map Editor** |
| The Project view says "No project is open" | Open a mod project's folder (one with a `.cpmodproj` file), or open the project in REDcode. The view is only about projects; the editor works without one |

## In the editor

| You see | Do this |
|---|---|
| A model is drawn as the wrong thing: roads as pink blocks, say | Its name didn't say what it is. Click it in the Maps view and set **Drawn as** in Properties: see [Kinds](https://edgemodders.ai/wiki/edgemap/editor.html#kinds) |
| A model is tiny, huge, or lying on its side | It was exported in other units or with another up axis. Set **Scale** and **Turned, degrees** in its sheet, or export it again in metres |
| A model loads far from the others | Its origin differs. Set **Position** in its sheet, or export all models from one scene with one origin |
| A `.gltf` model is left out at the bake | Add to Project reads GLB only. Export as GLB (one file) |
| The view is lost somewhere empty | Press **Fit** |
| A dragged marker jumped up or down | It took the height of the model under the pointer. Off every model it keeps its own: see [Markers](https://edgemodders.ai/wiki/edgemap/markers-districts.html#markers) |
| A marker is missing from the map but in the list | Its group is unticked in the Markers view |
| A district won't close | Click exactly on the first corner. With fewer than three corners there is nothing to close |
| An icon or a model doesn't show after the map was moved | The map names its icons and models by path. Move the map's whole folder, with its `icons` folder and its models. To mend one: pick the icon again, or remove the model and load it again |
| The map editor shows a fault instead of the map | The file was changed as text and no longer reads. The message names the fault. Fix it in the text editor (**Open With...**, **Text Editor**), or undo there |

## Add to Project

| You see | Do this |
|---|---|
| "REDbridge was not found" | Install [REDcode](https://edgemodders.ai/wiki/redcode/install.html) or [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/) and let it fetch REDbridge, or name a `REDbridge.exe` in the setting `edgemap.redbridge` |
| "EDGEmap needs the game's folder" | **Choose the Folder**, and pick the one that holds `bin\x64\Cyberpunk2077.exe` |
| "That folder does not hold the game" | You picked a folder above or below the game's. Pick the one that holds `bin` |
| "Save the map first" | **Save**, then press Add to Project again |
| "The map's file has a fault" | See the last row of the table above |
| "A map is being added to its project already" | A bake is still running. Wait for its message |
| "Add to Project failed: ..." | **Show the Log** has the cause. The usual ones: the game's files could not be read (check `edgemap.gameDir`, and that the game is not mid-update), or REDbridge is too old (update REDcode or EDGEdeck, which fetch the newest) |
| A yellow message: things were left out or need a look | **Show the Details** names each. The list is on [Pressing it](https://edgemodders.ai/wiki/edgemap/add-to-project.html#pressing-it) |
| "The map's file was not moved into the project" | The bake itself worked. The file is open elsewhere or the place is read-only: move it by hand |
| The bake seems to write everything again each time | It does, over the last set. The project holds one set of files |
| The Project view shows a warning on two maps | They have the same id and would overwrite each other's game files: see [The Project view](https://edgemodders.ai/wiki/edgemap/editor.html#the-project-view) |

## In the game

First check the basics: the project was **packed** after the last Add to Project, the mod was **deployed** with the game closed, and the game was **restarted**.

| You see | Do this |
|---|---|
| The hub's cell still reads MAP, with no list | The scripts didn't run. Check that redscript and Codeware are installed and deployed, in builds for your game version. `r6\logs\redscript_rCURRENT.log` in the game folder shows script errors. Check that the packed mod holds `r6\scripts\EDGEmap\` |
| The game stops at start with a script compile error | One script error stops every script in the game. Read `r6\logs\redscript_rCURRENT.log`: if the error is in an `EDGEmap` file, switch the mod off and report it with the log's lines |
| MAPS shows, but clicking your map does nothing | Another mod replaces the game's menu list and wins. Only one map mod works at a time, and any other mod that replaces `menu.inkmenu` clashes: switch it off, or move your mod above it in EDGEdeck |
| Two maps from two mods: only one opens | The same limit. Bake both maps into one project instead: see [Limits](https://edgemodders.ai/wiki/edgemap/add-to-project.html#limits) |
| The map screen opens on an empty map | The map had no models at the bake, or the archive was not packed again after it |
| Parts of the city are missing | Open **Show the Details** of the last bake: a model left out is named there |
| The map screen's camera or the cursor's edges are wrong | The map's camera settings come from a TweakXL file. Check that TweakXL is installed and that the packed mod holds `r6\tweaks\EDGEmap\`. TweakXL's log is `red4ext\plugins\TweakXL\TweakXL.log` in the game folder |
| No markers show | Check the game's own map filter on that screen. Then check the details of the last bake for a marker "the game may not know" |
| A marker can't be reached with the cursor | It lies outside the map's ground corners. Move it, or widen the corners in [the map's own sheet](https://edgemodders.ai/wiki/edgemap/editor.html#the-maps-own-sheet) |
| A district is missing | It had no outline, or it was the seventh: see [At most six](https://edgemodders.ai/wiki/edgemap/markers-districts.html#at-most-six) |
| A district's outline has the wrong colour | Expected: the game draws its own outline colour |
| Icons are missing | The icon sheet is part of the archive: pack again after the bake. Check `source\raw\mod\edgemap\<id>\<id>_icons.png` in the project: your icons should each be in a square of their own |
| My change doesn't show | Add to Project, pack, deploy, restart: all four |
| Night City's own map looks different | It should not: NIGHT CITY opens the game's own screen untouched. Switch the mod off to compare, and report it if it differs |

## Fast travel

| You see | Do this |
|---|---|
| A click on a fast travel marker does nothing | **V can stand in this place** is off in [the map's own sheet](https://edgemodders.ai/wiki/edgemap/editor.html#the-maps-own-sheet). Switch it on, then Add to Project, pack, deploy, restart |
| A message instead of travel | **The ground is spawned by a mod** is on and the ground isn't in the world yet. The mod that spawns it is missing, switched off, or still loading: wait a moment after a save loads and try again |
| V arrives, falls, and is put back where V was | Nothing is there to stand on. EDGEmap makes the map, not the ground: see [A place V can stand](https://edgemodders.ai/wiki/edgemap/add-to-project.html#a-place-v-can-stand) |
| V arrives somewhere unexpected | The marker's own position is where V goes, moved by **Place in the world**. Check both, and the marker's height |
| V's marker doesn't show on the map | It shows only on a map V can stand in, and only while V is in its place |
| No way back to Night City | Open the hub, **NIGHT CITY**, and click one of its fast travel pins |

## The Hong Kong starter

| You see | Do this |
|---|---|
| "... exists and is not empty" | Pick another place, or empty that `HongKong` folder first |
| "... holds a map already, so nothing was fetched" | Expected: your copy opens, with your changes. For a fresh copy, pick another place |
| The download fails | Check the connection and try again. Nothing is left in the folder you picked. The zip is also on the Hong Kong mod's [releases page](https://github.com/Edgemodders/HongKong/releases): download `HongKong-starter.zip` and name it in the setting `edgemap.starter` |
| The Project view is empty after opening the folder | Give it a few seconds, or press **Refresh** in its title bar |
| My build of the starter and the Hong Kong mod are both installed, and the map acts oddly | They are two map mods: switch one off |

## Assistants

| You see | Do this |
|---|---|
| Claude Code's `/mcp` doesn't list `edgemap` | Run the command on [Connect Claude Code](https://edgemodders.ai/wiki/edgemap/assistants.html#connect-claude-code), then start a **new** session. A session that was already running doesn't see it |
| The command fails at `npx` | Node 20 or later must be installed and on the PATH |
| The assistant finds no maps | The server looks in the folder Claude Code started in. Start it in your project's folder, or give the folder in your request |
| `map_bake` says the game or REDbridge was not found | Give them with `--game` and `--bridge`: see [the options](https://edgemodders.ai/wiki/edgemap/assistants.html#connect-claude-code) |
| I have EDGEchat, and it has no map tools | EDGEmap's server is not in EDGEchat yet. Connect it yourself |

## Anything else

EDGEmap writes what it does to its log: **View › Output**, then pick **EDGEmap** in the list. Every bake is there, with each file it wrote and anything it left out.

Ask on the community [Discord](https://discord.gg/63qP3Erw43), or open an [issue](https://github.com/Edgemodders/EDGEmap/issues). Include the log's last lines and say what you did before the problem.
