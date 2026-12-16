<!-- Copied from EDGEweb's docs/wiki/edgemap/editor.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/editor.html (reviewed 2026-12-14) -->

# The map editor

The editor shows one map. A new map is an empty plane the size of the game's map; your models, markers and districts go on it. This page covers the editor itself and the models. Markers, districts and gangs have [their own page](https://edgemodders.ai/wiki/edgemap/markers-districts.html).

| On this page | |
|---|---|
| [Maps and their files](https://edgemodders.ai/wiki/edgemap/editor.html#maps-and-their-files) | Making, opening, where a map is kept |
| [Moving round](https://edgemodders.ai/wiki/edgemap/editor.html#moving-round) | Mouse, Top-down, Fit |
| [The toolbar](https://edgemodders.ai/wiki/edgemap/editor.html#the-toolbar) | |
| [Models](https://edgemodders.ai/wiki/edgemap/editor.html#models) | Loading GLB files, kinds, placing a model |
| [Selecting, and Properties](https://edgemodders.ai/wiki/edgemap/editor.html#selecting-and-properties) | |
| [The map's own sheet](https://edgemodders.ai/wiki/edgemap/editor.html#the-maps-own-sheet) | Name, ground, place in the world |
| [The Project view](https://edgemodders.ai/wiki/edgemap/editor.html#the-project-view) | |
| [Saving, undo and the text behind a map](https://edgemodders.ai/wiki/edgemap/editor.html#saving-undo-and-the-text-behind-a-map) | |

## Maps and their files

A map is one file, `<name>.edgemap.json`. It holds the map's name, its markers, districts and gangs, and the paths to its models and icons. The models and icon pictures stay files of their own beside it.

| To | Do |
|---|---|
| Make a map | **New Map** in the Maps view's title bar. It asks for the name the game will show, then where to keep the file |
| Open a map in the open folder | Click it in the **Maps** view |
| Open a map anywhere | **Open a Map File** in the Maps view's title bar |
| Open the editor | Click EDGEmap's icon. With one saved map in the folder it opens; with none, nothing opens until you make one |

Keep a map inside its mod project where you can. The project then holds everything, and [Add to Project](https://edgemodders.ai/wiki/edgemap/add-to-project.html) offers to move a map in when it lies outside.

## Moving round

| Do | The view |
|---|---|
| Drag with the left button | Moves |
| Turn the wheel | Zooms toward the pointer |
| Drag with the right button | Tilts and turns |
| **Top-down** | Looks straight down, north up. Press it again to tilt back |
| **Fit** | Shows the whole map |

The X and Y of the place under the pointer show at the bottom left. Coordinates are the game's: x east, y north, z up, in metres.

Each map opens in the view you last left it in. The view is remembered on your PC, not in the map file, so looking round never marks the map as changed.

## The toolbar

| Button | What it does |
|---|---|
| **Marker** | Asks for a kind, then the next click on the map places it |
| **District** | Starts an outline: click its corners, and the first corner again to close it |
| **Load model** | Adds GLB files to the map |
| **Top-down**, **Fit** | As above |
| **Add to Project** | Bakes the map into its mod project: see [Add to Project and the game](https://edgemodders.ai/wiki/edgemap/add-to-project.html) |

(Screenshot on the wiki, "The editor on a loaded city": The map editor tilted over a loaded city in the game map's look: pink buildings, teal roads, darker paths, dark terrain and water. The toolbar along the top with Marker, District, Load model, Top-down, Fit and Add to Project, and the pointer's X and Y at the bottom left.)

## Models

A map's city is made of **GLB** files, the single-file form of glTF that Blender and most 3D programs export. Press **Load model** and pick one or several. The view frames what you loaded, and each file is listed under the map in the Maps view.

### Kinds

Every model is drawn as one of five kinds, each with the game map's own look:

| Kind | Looks like | Read from a name containing |
|---|---|---|
| Buildings | Pink blocks | Anything else |
| Roads | Flat teal | `road`, `street`, `highway`, `motorway` |
| Paths | Darker teal | `path`, `foot`, `rail`, `metro`, `track` |
| Terrain | Dark ground | `terrain`, `ground`, `land`, `cliff` |
| Water | Dark water | `water`, `sea`, `river`, `harbo` (harbour), `ocean`, `lake` |

EDGEmap looks at the file's name first, then at the names of the parts inside it. So the easy way is to export one GLB per kind and name each for what it is: `roads.glb`, `terrain.glb`, `buildings_north.glb`.

To set a kind by hand, click the model in the Maps view and change **Drawn as** in Properties. **By its name** goes back to reading the name.

### A model's sheet

| Field | What it is |
|---|---|
| **Drawn as** | The kind, or **By its name** |
| **Position** | Where the model's own 0, 0, 0 sits on the map, in metres |
| **Turned, degrees** | The model turned about its own origin |
| **Scale** | 1 is the model's own size |
| **Remove from the map** | Takes the model off the map. The file itself is not deleted |

Models made to the same origin and scale need none of these: load them and they line up.

### What a model should be

| Point | Why |
|---|---|
| GLB, not `.gltf` with separate files | Add to Project reads GLB only |
| In metres, with z up as the game has it, or exported with Blender's usual glTF settings | So the city has its real size on the map |
| Plain shapes, no textures needed | The game's map materials give every kind its look |
| Triangles | Parts that are not triangles are left out at the bake |
| Low detail | The Hong Kong map's whole city is about 935,000 triangles in eight files, and bakes in under a minute |

## Selecting, and Properties

Click a model, marker, district or gang, on the map or in its view, and **Properties** shows its sheet. Click empty ground and Properties shows the map's own sheet. A click on a marker or district in a view also centres the map on it.

| With something selected | |
|---|---|
| `Delete`, with the map focused | Removes it |
| The bin on its row in a view | Removes it |
| `Ctrl+Z` | Brings it back |

## The map's own sheet

Click empty ground to see it.

| Field | What it is |
|---|---|
| The name | As the game's Maps list will show it |
| **Ground, south-west corner** and **north-east corner** | The ground the map covers. The game's cursor stops at these edges, so a marker outside them cannot be reached. A new map takes the game map's own: x -5,500 to 6,050, y -7,300 to 5,000 |
| **Place in the world** | Where the map's own 0, 0, 0 sits in the game's world |
| **V can stand in this place** | On for a city V can travel to |
| **The ground is spawned by a mod** | Shown with the switch above on |
| **Add to Project** | The same as the toolbar's button |

The three under **In the game** are explained in [A place V can stand](https://edgemodders.ai/wiki/edgemap/add-to-project.html#a-place-v-can-stand). For a map that is only a map, leave them as they are.

## The Project view

The **Project** view, under Maps, lists what the open mod project holds for EDGEmap, and only that:

| Row | What it is |
|---|---|
| Each map | Its map file, and whether it is in the project yet ("not added yet" until its first Add to Project) |
| Under a map | The files Add to Project wrote for it |
| Shared | What every map in the project shares: the game's menu list and the framework's script |

A click opens a map or a script. Each row has **Reveal in File Explorer** and, on a right-click, **Copy Path**. **Refresh** in the title bar reads the project again.

The project is REDcode's open one when REDcode is installed, else the one round the open map or folder.

Two map files with the same id both show, each with a warning that names the other. Add to Project writes a map's game files by its id, so two maps with one id would overwrite each other: give one a new id by making it again under another name.

## Saving, undo and the text behind a map

The map editor is a VS Code editor like any other: `Ctrl+S` saves, `Ctrl+Z` and `Ctrl+Y` undo and redo, and a dot on the tab marks unsaved changes.

A map is plain text. To read or change it as text, right-click the file in VS Code's Explorer, choose **Open With...** and **Text Editor**. The map editor follows what you type there. The file's fields are listed in EDGEmap's [design](https://edgemodders.github.io/EDGEmap/design.html#the-map-file).

An icon picked from outside the map's folder is copied into an `icons` folder beside the map, and the map names it by a path relative to itself. So a map's folder, moved or zipped whole, keeps its icons. Models are named by where they are: keep them in or under the map's folder for the same reason.
