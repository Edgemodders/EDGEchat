<!-- Copied from EDGEweb's docs/wiki/edgemap/first-map.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/first-map.html (reviewed 2026-12-14) -->

# Your first map

A walk-through, start to finish: a new map with a city, one marker, one district and one gang, then into the game. Allow about fifteen minutes for the map, and a few more for the game.

You need EDGEmap installed ([Install and set up](https://edgemodders.ai/wiki/edgemap/install.html)) and at least one GLB model of your city. With no model of your own, do the same steps on [the Hong Kong starter](https://edgemodders.ai/wiki/edgemap/starter.html), which is a finished map you can change.

| Part | |
|---|---|
| [1. Make the map](https://edgemodders.ai/wiki/edgemap/first-map.html#1-make-the-map) | |
| [2. Load your city](https://edgemodders.ai/wiki/edgemap/first-map.html#2-load-your-city) | |
| [3. Place a marker](https://edgemodders.ai/wiki/edgemap/first-map.html#3-place-a-marker) | |
| [4. Draw a district](https://edgemodders.ai/wiki/edgemap/first-map.html#4-draw-a-district) | |
| [5. Add a gang](https://edgemodders.ai/wiki/edgemap/first-map.html#5-add-a-gang) | |
| [6. Add it to a project](https://edgemodders.ai/wiki/edgemap/first-map.html#6-add-it-to-a-project) | Needs the game and REDbridge |
| [7. Into the game](https://edgemodders.ai/wiki/edgemap/first-map.html#7-into-the-game) | Needs the frameworks |

## 1. Make the map

1. Open a folder in VS Code to work in: **File › Open Folder...**. A mod project's folder is the best place. No project yet? Any folder will do, and EDGEmap can make the project later.
2. Click EDGEmap's icon in the activity bar.
3. In the **Maps** view, click **New Map**.
4. Type the map's name. This is the name the game will show on its button.
5. Choose where to keep the file, and save.

**You should see** the map editor open on an empty dark plane with a grid and a pink border.

## 2. Load your city

1. Press **Load model** in the editor's toolbar.
2. Pick your GLB files. You can pick several at once.

**You should see** the city appear, with the view framing it. Buildings are pink, roads teal, paths a darker teal, terrain and water dark: the game map's look. The files are listed under the map in the Maps view.

EDGEmap reads what each model is from its name: a file or part named `roads` is drawn as roads, `water` as water, and so on. If one is drawn as the wrong thing, click it in the Maps view and change **Drawn as** in Properties. See [Models](https://edgemodders.ai/wiki/edgemap/editor.html#models).

To look round: drag with the left button to move, turn the wheel to zoom, drag with the right button to tilt and turn. **Top-down** looks straight down with north up. **Fit** shows everything.

## 3. Place a marker

1. Press **Marker** in the toolbar.
2. Pick a kind from the list, such as **Fast travel point**.
3. Click the map where it goes.

**You should see** a pin there, selected, with its sheet in **Properties** and its row under **Fast travel** in the Markers view.

4. In Properties, type its name and a description. The game shows both when the player points at the marker.

On the map, a marker's name shows under its pin only while the marker is selected. The Markers view always lists it by name.

To move it, drag it.

## 4. Draw a district

1. Press **District** in the toolbar. The view goes top-down.
2. Click the corners of the area, one after another.
3. Click the first corner again to close the outline.

**You should see** a coloured outline with a name label, selected, with its sheet in Properties.

4. In Properties, type the district's name. Change its colour if you like, and press **Choose...** to give it an icon: any picture will do, and a square one with a clear shape reads best.

## 5. Add a gang

1. In the district's sheet, press **Add a gang...**.
2. Type the new gang's name and press Enter.

**You should see** the gang under the district in the Districts view, and in the Gangs view. Click it there to give it an icon in its own sheet.

Then save with `Ctrl+S`.

(Screenshot on the wiki, "The finished first map": The map editor with a small city loaded, one fast travel marker's pin, and one district outline with its name label and icon. In the side bar, the Districts view shows the district with one gang under it, the Markers view lists the marker by name, and Properties shows the district's sheet.)

## 6. Add it to a project

This step needs the game installed and REDbridge: see [What each feature needs](https://edgemodders.ai/wiki/edgemap/install.html#what-each-feature-needs).

1. Press **Add to Project** in the toolbar.
2. Answer what it asks. A map in no project yet: **Make a Project Here** or **Choose a Project...**. A map kept outside the project: **Move It Into the Project** is the better answer, since the project then holds the map as well as its game files. The first time, it may also ask for the game's folder.
3. Wait about a minute. A note at the bottom right names each step.

**You should see** a message such as "New Map is in the project: 3 mesh file(s), 120,000 triangles, 1 district(s). Pack and deploy the project to see it under Maps in the game." **Show the Details** lists every file written.

## 7. Into the game

This step needs redscript, Codeware and TweakXL in the game.

1. Pack the project. In REDcode: the **Pack** button. See [Pack and install](https://edgemodders.ai/wiki/redcode/pack-install.html).
2. Deploy the mod with [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/), with the game closed.
3. Start the game and load a save.
4. Open the hub. The map cell reads **MAPS**. Point at it: a panel shows **NIGHT CITY** and a button with your map's name.
5. Click your map.

**You should see** the game's map screen on your city, with your marker and no pin of Night City's. Point at the marker for its name and description. Move the cursor over your district: its outline lights up, and the bar names it and lists its gang.

If something is missing, see [Troubleshooting](https://edgemodders.ai/wiki/edgemap/troubleshooting.html#in-the-game).

## Where next

| To | Read |
|---|---|
| Learn every part of the editor | [The map editor](https://edgemodders.ai/wiki/edgemap/editor.html) |
| See every marker kind, and reshape a district | [Markers, districts and gangs](https://edgemodders.ai/wiki/edgemap/markers-districts.html) |
| Let V travel to your city | [A place V can stand](https://edgemodders.ai/wiki/edgemap/add-to-project.html#a-place-v-can-stand) |
| Have Claude Code do the clicking | [Assistants](https://edgemodders.ai/wiki/edgemap/assistants.html) |
