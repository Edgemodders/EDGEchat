<!-- Copied from EDGEweb's docs/wiki/edgemap/settings.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/settings.html (reviewed 2026-12-14) -->

# Settings and commands

Everything EDGEmap offers, in one place. You don't need to learn it: each button is explained on the page where you use it.

| On this page | |
|---|---|
| [Settings](https://edgemodders.ai/wiki/edgemap/settings.html#settings) | Three, all found by themselves when left empty |
| [Command palette](https://edgemodders.ai/wiki/edgemap/settings.html#command-palette) | Commands you can run by name |
| [The editor's toolbar](https://edgemodders.ai/wiki/edgemap/settings.html#the-editors-toolbar) | |
| [In the views](https://edgemodders.ai/wiki/edgemap/settings.html#in-the-views) | Title-bar buttons and row actions |
| [Mouse and keys](https://edgemodders.ai/wiki/edgemap/settings.html#mouse-and-keys) | |
| [Where things are kept](https://edgemodders.ai/wiki/edgemap/settings.html#where-things-are-kept) | Files and folders |

## Settings

Open VS Code's settings (`Ctrl+,`) and search for `edgemap`. All three are kept per PC.

| Setting | Default | What it does |
|---|---|---|
| `edgemap.gameDir` | Empty | The Cyberpunk 2077 folder. Add to Project reads the game's own map screen from it. Empty: the usual Steam and GOG places are tried, and EDGEmap asks once when the game is not there |
| `edgemap.redbridge` | Empty | A `REDbridge.exe` to use. Empty: the newest one REDcode, EDGEdeck or REDnode fetched |
| `edgemap.starter` | Empty | Where **Open the Hong Kong Starter** takes the starter from: an `https` address of a zip, or a zip file on this PC. Empty: the Hong Kong mod's newest release on GitHub |

## Command palette

Press `Ctrl+Shift+P` and type `EDGEmap`.

| Command | What it does |
|---|---|
| **EDGEmap: Open the Map Editor** | Opens a saved map in the folder. With none, asks for a new map's name and place |
| **EDGEmap: New Map** | A new map: its name, then where to keep it |
| **EDGEmap: Open a Map File** | Opens a map from anywhere on the PC |
| **EDGEmap: Open the Hong Kong Starter** | Fetches the finished Hong Kong map's project: see [The Hong Kong starter](https://edgemodders.ai/wiki/edgemap/starter.html) |
| **EDGEmap: Open the Docs** | Opens EDGEmap's docs site |
| **EDGEmap: Refresh the Project View** | Reads the open project again |

Listed only while a map is open:

| Command | What it does |
|---|---|
| **EDGEmap: Load a Model as the Map** | Adds GLB files to the map |
| **EDGEmap: Add a Marker** | Asks for a kind; the next click on the map places it |
| **EDGEmap: Draw a District** | Starts a district's outline |
| **EDGEmap: Add a Gang or Faction** | A new gang on the map |
| **EDGEmap: Add to Project** | Bakes the map into its mod project |

EDGEmap sets no keyboard shortcuts. Add your own in VS Code's Keyboard Shortcuts (`Ctrl+K Ctrl+S`).

## The editor's toolbar

| Button | What it does | More |
|---|---|---|
| **Marker** | Pick a kind, then click the map | [Markers](https://edgemodders.ai/wiki/edgemap/markers-districts.html#markers) |
| **District** | Click the corners, then the first again | [Districts](https://edgemodders.ai/wiki/edgemap/markers-districts.html#districts) |
| **Load model** | Adds GLB files | [Models](https://edgemodders.ai/wiki/edgemap/editor.html#models) |
| **Top-down** | Looks straight down, north up | [Moving round](https://edgemodders.ai/wiki/edgemap/editor.html#moving-round) |
| **Fit** | Shows the whole map | |
| **Add to Project** | The bake | [Add to Project and the game](https://edgemodders.ai/wiki/edgemap/add-to-project.html) |

## In the views

**Maps**

| Where | Action | What it does |
|---|---|---|
| Title bar | **New Map**, **Open a Map File**, **Open the Docs** | As above |
| Title bar, with a map open | **Load a Model as the Map** | Adds GLB files |
| Title bar, **`...`** menu | **Open the Hong Kong Starter** | As above |
| A map file | Click | Opens it |
| The open map's row | **Load a Model as the Map** | Adds GLB files |
| A model | Click | Selects it: its sheet shows in Properties |
| A model | **Remove** (bin) | Takes it off the map. The file stays |
| A model, right-click | **Reveal in File Explorer** | Shows the GLB file |

**Project**

| Where | Action | What it does |
|---|---|---|
| Title bar | **Refresh the Project View** | Reads the project again |
| A map or a script | Click | Opens it |
| A map or file | **Reveal in File Explorer** | Shows it in its folder |
| A map or file, right-click | **Copy Path** | Its full path, on the clipboard |

**Markers**

| Where | Action | What it does |
|---|---|---|
| Title bar | **Add a Marker** | Asks for a kind |
| A group | The checkbox | Shows or hides that group's markers on the map |
| A group | **Add a Marker** (+) | A marker of that group |
| A marker | Click | Selects it and centres the map on it |
| A marker | **Remove** (bin) | |

**Districts**

| Where | Action | What it does |
|---|---|---|
| Title bar | **Draw a District** | Starts an outline |
| A district | Click | Selects it and centres the map on it |
| A district | **Add a Gang to This District** | Pick a gang, or type a new one's name and press Enter |
| A district | **Remove** (bin) | |
| A district, right-click | **Choose an Icon** | Picks its picture |
| A gang under a district | **Take Out of This District** (x) | The gang stays on the map |

**Gangs**

| Where | Action | What it does |
|---|---|---|
| Title bar | **Add a Gang or Faction** | Asks for its name |
| A gang | Click | Selects it: its sheet shows in Properties |
| A gang | **Remove** (bin) | Removes it from the map and from every district |
| A gang, right-click | **Choose an Icon** | Picks its picture |

**Properties** shows the sheet of whatever is selected. Its fields are listed with each thing: [the map](https://edgemodders.ai/wiki/edgemap/editor.html#the-maps-own-sheet), [a model](https://edgemodders.ai/wiki/edgemap/editor.html#a-models-sheet), [a marker](https://edgemodders.ai/wiki/edgemap/markers-districts.html#markers), [a district](https://edgemodders.ai/wiki/edgemap/markers-districts.html#its-sheet), [a gang](https://edgemodders.ai/wiki/edgemap/markers-districts.html#gangs-and-factions).

## Mouse and keys

| Do | Result |
|---|---|
| Drag with the left button on the ground | Moves the view |
| Turn the wheel | Zooms toward the pointer |
| Drag with the right button | Tilts and turns the view |
| Click a marker, model or district | Selects it |
| Click empty ground | Selects the map itself |
| Drag a marker | Moves it |
| Drag a district's corner, or a round handle between corners | Moves the corner, or makes a new one |
| Right-click a district's corner | Removes the corner |
| `Delete`, with the map focused | Removes what is selected |
| `Ctrl+Z`, `Ctrl+Y` | Undo, redo |
| `Ctrl+S` | Save |

## Where things are kept

| What | Where |
|---|---|
| A map | `<name>.edgemap.json`, where you saved it |
| Its icons | The `icons` folder beside the map |
| Its models | Where they were when you loaded them. The map names each by its path |
| The view each map was left in | VS Code's own storage on this PC, for the last 50 maps. Not in the map file |
| A baked map's game files | The project's `source\archive\mod\edgemap\<id>\` |
| The game's menu list with your map's entry | The project's `source\archive\base\gameplay\gui\fullscreen\menu.inkmenu` |
| The scripts | The project's `source\resources\r6\scripts\EDGEmap\` |
| The camera settings | The project's `source\resources\r6\tweaks\EDGEmap\<id>.yaml` |
| What the game files were made from | The project's `source\raw\mod\edgemap\<id>\` |
| The log | **View › Output**, then **EDGEmap** in the list |

Nothing is kept in the game folder until you deploy a mod.
