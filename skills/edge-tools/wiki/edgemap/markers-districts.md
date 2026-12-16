<!-- Copied from EDGEweb's docs/wiki/edgemap/markers-districts.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/markers-districts.html (reviewed 2026-12-14) -->

# Markers, districts and gangs

What goes on top of the city: the pins a player can point at, the districts the map is divided into, and the gangs that run them.

| On this page | |
|---|---|
| [Markers](https://edgemodders.ai/wiki/edgemap/markers-districts.html#markers) | Placing, editing, moving, the filter |
| [Marker kinds](https://edgemodders.ai/wiki/edgemap/markers-districts.html#marker-kinds) | All 35, by group |
| [Districts](https://edgemodders.ai/wiki/edgemap/markers-districts.html#districts) | Drawing, reshaping, the limit of six |
| [Gangs and factions](https://edgemodders.ai/wiki/edgemap/markers-districts.html#gangs-and-factions) | |
| [Icons](https://edgemodders.ai/wiki/edgemap/markers-districts.html#icons) | For districts and gangs |

## Markers

A marker is a pin with a name and a description. In the game it becomes a real map pin of its kind, with the game's own icon, and its name and description are its tooltip. In the editor, the name shows under the pin only while the marker is selected.

| To | Do |
|---|---|
| Place one | Press **Marker** in the toolbar, or **+** on the Markers view or on one of its groups. Pick a kind, then click the map |
| Edit it | Click it. In Properties: its name, its kind, **Description** and **Position** |
| Move it | Drag it, or type a position |
| Find it | Click its row in the Markers view: the map centres on it |
| Remove it | The bin on its row, `Delete` with the map focused, or **Remove the marker** in its sheet |

**Height.** A marker dragged onto a model takes the model's height there. Dragged off every model, it keeps the height it had. The third number of **Position** is the height, if you want to set it yourself.

**The filter.** Each group in the Markers view has a checkbox. Untick it and that group's markers hide on the map, as the game's own map filter does. The filter changes only what you see in the editor: every marker is still baked.

**In the game**, your map's screen shows only your markers. Night City's pins are hidden there, and yours do not show on Night City's map.

## Marker kinds

The kinds are the game's own, in the groups of its map filter. In the editor each kind has a drawing of EDGEmap's own; the game shows its real icon.

| Group | Kinds |
|---|---|
| **Fast travel** | Fast travel point, Metro station |
| **Jobs** | Job, Job giver, Fixer, Gig |
| **Vendors** | Weapons, Clothes, Ripperdoc, Medpoint, Food, Bar, Netrunner, Junk shop, Cyberware, Black market, Wandering merchant |
| **Services** | Drop point, Melee trainer, Netrunning trainer, Joytoy, Glamdoc |
| **Apartments and vehicles** | Apartment, Apartment for sale, Stash, Vehicle, Car for sale |
| **Activities** | Assault in progress, Suspected organised crime, Cyberpsycho sighting, Hidden gem, Race |
| **Places** | Tarot card, Landmark, Custom marker |

A marker only marks a place. A Ripperdoc marker shows where a ripperdoc is; it does not put one there. The one kind that does something is the **Fast travel point**, on a map V can stand in: see [A place V can stand](https://edgemodders.ai/wiki/edgemap/add-to-project.html#a-place-v-can-stand).

## Districts

A district is an area with a name, an outline, a colour and an icon. In the game, the outline lights up under the cursor and the bar at the side names the district, shows its icon and lists its gangs.

### Draw one

1. Press **District** in the toolbar, or **+** on the Districts view. The view goes top-down.
2. Click the corners of the area in order.
3. Click the first corner again to close the outline.

The district is selected, with its sheet in Properties.

### Its sheet

| Field | What it is |
|---|---|
| The name | Shown on the label, and on the game's bar |
| **Outline colour** | The outline's colour in the editor. The game draws its own outline colour |
| The icon | **Choose...** picks a picture, **Change...** another, **Remove** takes it off. See [Icons](https://edgemodders.ai/wiki/edgemap/markers-districts.html#icons) |
| **Gangs and factions here** | A tick for each of the map's gangs that operates in the district |
| **Add a gang...** | A new gang, added to this district |
| **Remove the district** | |

### Reshape it

Select the district, then:

| Do | Result |
|---|---|
| Drag a corner | The corner moves |
| Drag one of the small round handles between two corners | A new corner appears there |
| Right-click a corner | The corner is removed |

(Screenshot on the wiki, "A district selected for reshaping": The map editor looking top-down at a selected district: its coloured outline with square corners and small round handles between them, its name label with an icon, and in the side bar the district's sheet in Properties with its name, Outline colour, icon and the Gangs and factions here ticks.)

### At most six

A baked map takes **six districts**. The game's engine has a fixed list of districts, so each of yours borrows one of Night City's six main districts for the hover test and the outline, and EDGEmap puts your name, icon and gangs in its place. A seventh district, and any after it, is left out at the bake with a warning. A district with no outline is left out too.
## Gangs and factions

A gang or faction is a name and an icon. It is kept once on the map, and each district lists the ones that operate in it, so one gang can run several districts with one name and one icon.

| To | Do |
|---|---|
| Add one to the map | **+** on the Gangs view |
| Add one to a district | The add-a-gang button on the district's row in the Districts view, or **Add a gang...** in its sheet. One box does both: pick a gang from the list, or type a new gang's name and press Enter |
| Put an existing gang in another district | Tick it under **Gangs and factions here** in that district's sheet |
| Take it out of a district | The **x** on its row under the district, or untick it |
| Give it an icon | Click it in the Gangs view, then **Choose...** in its sheet |
| Remove it from the map | The bin on its row in the Gangs view. It leaves every district. `Ctrl+Z` brings it back |

The Gangs view names the districts each gang is in. In the game, the gangs of the district under the cursor show as rows on the bar, with their icons, as Night City's do.

## Icons

Districts and gangs take a picture as an icon: PNG, JPG, WebP or SVG.

| Point | |
|---|---|
| Size | The game draws a district's icon about 112 pixels wide, so a 128 or 256 pixel square is plenty |
| Look | A bold shape with strong contrast reads best on the dark map. The game's own are badges |
| Where it is kept | A picture picked from outside the map's folder is copied into an `icons` folder beside the map |
| At the bake | Every icon is drawn onto one sheet and imported as a game texture. You can see the sheet afterwards: `source\raw\mod\edgemap\<id>\<id>_icons.png` in the project |

An assistant can draw icons for you with no image service: see [Assistants](https://edgemodders.ai/wiki/edgemap/assistants.html#icons).
