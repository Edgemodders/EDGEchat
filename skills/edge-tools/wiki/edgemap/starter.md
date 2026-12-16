<!-- Copied from EDGEweb's docs/wiki/edgemap/starter.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/starter.html (reviewed 2026-12-14) -->

# The Hong Kong starter

The starter is a finished map you can open, look round and change: a fictional Hong Kong with its city models, five districts with badges, three gangs and its markers. It is the project the [Hong Kong mod](https://edgemodders.ai/wiki/edgemap/starter.html#the-hong-kong-mod) is built from, so it also shows the whole way from a map in EDGEmap to a city in the game.

| On this page | |
|---|---|
| [Fetch it](https://edgemodders.ai/wiki/edgemap/starter.html#fetch-it) | |
| [What you get](https://edgemodders.ai/wiki/edgemap/starter.html#what-you-get) | |
| [Things to try](https://edgemodders.ai/wiki/edgemap/starter.html#things-to-try) | |
| [The licence of its models](https://edgemodders.ai/wiki/edgemap/starter.html#the-licence-of-its-models) | Read before you share anything made from them |
| [The Hong Kong mod](https://edgemodders.ai/wiki/edgemap/starter.html#the-hong-kong-mod) | The player mod it comes from |

## Fetch it

1. Click EDGEmap's icon in the activity bar.
2. In the **Maps** view, click **Open the Hong Kong Starter**. It is a link when no map is open, and always in the view's **`...`** menu. On a first run a message offers it too.
3. Pick an empty place to keep it. A `HongKong` folder is made there.

EDGEmap downloads the starter (about 35 MB) from the Hong Kong mod's newest release on GitHub, unpacks it and opens the map.

4. In the message that follows, click **Open the Project Folder**. The folder opens in VS Code, and the [Project view](https://edgemodders.ai/wiki/edgemap/editor.html#the-project-view) lists the map as "not added yet".

Run the command again on the same place and nothing is fetched: the map you have opens, with your changes.

## What you get

| In the folder | |
|---|---|
| `hongkong.edgemap.json` | The map |
| A `models` folder | Eight GLB models: the buildings in four files, and the roads, paths, terrain and water |
| An `icons` folder | The five district badges and the three gangs' icons |
| `hongkong.cpmodproj` and empty `source` and `packed` folders | So the folder is a mod project already |
| `LICENSE-MODELS.txt`, `README.txt` | The models' licence, and a short note |

| On the map | |
|---|---|
| Districts | Central, Tsim Sha Tsui, Mong Kok, Sham Shui Po, Kowloon Walled City |
| Gangs | Sun Yee On, 14K, Golden Lotus Triad |
| Markers | Eleven: nine fast travel points, the Star Ferry Pier among them, a clothes shop and a job |
| Place in the world | -12000, 0, 30, with **V can stand in this place** and **The ground is spawned by a mod** both on |

(Screenshot on the wiki, "The Hong Kong starter, opened": The map editor on the Hong Kong starter seen from above at a tilt: the city's pink buildings and teal roads on both sides of the dark harbour, the five district outlines with their badges and names, and the fast travel markers. The Districts view lists the five districts with their gangs.)

## Things to try

| Try | See |
|---|---|
| Click empty ground and read Properties | How a map with a place in the world is set up: [A place V can stand](https://edgemodders.ai/wiki/edgemap/add-to-project.html#a-place-v-can-stand) |
| Click a model in the Maps view | Its kind, read from its name: [Kinds](https://edgemodders.ai/wiki/edgemap/editor.html#kinds) |
| Untick a group in the Markers view | The filter |
| Drag a district's corner | [Reshape it](https://edgemodders.ai/wiki/edgemap/markers-districts.html#reshape-it) |
| Add a marker and a gang of your own | [Markers, districts and gangs](https://edgemodders.ai/wiki/edgemap/markers-districts.html) |
| Press **Add to Project**, then **Show the Details** | The bake on a real city: nine mesh files, about 935,000 triangles, in under a minute |

To see your changed map in the game, pack and deploy the project as on [Add to Project and the game](https://edgemodders.ai/wiki/edgemap/add-to-project.html#pack-and-deploy). Two things to know first:

- **Switch the Hong Kong mod off** if you have it installed. Your project and the mod both hold the Hong Kong map, and only one map mod works at a time.
- **The starter is the map only.** The ground and the walkable city come from the Hong Kong mod's own REDnode app, which the starter does not include. With **The ground is spawned by a mod** on, a fast travel marker on your build shows a message and leaves V where V is, so nothing breaks: the map screen is what you are testing.

## The licence of its models

The starter's models are made from [OpenStreetMap](https://www.openstreetmap.org/copyright) data and are under the **Open Database License** (ODbL 1.0). In short, and `LICENSE-MODELS.txt` in the folder is the full text:

| You may | You must |
|---|---|
| Use, change and share the models, in a mod of your own too | Credit "© OpenStreetMap contributors" |
| | Share models you make from them under the same licence |

The terrain is from NASA's SRTM data, which is in the public domain. The map file, the icons and everything else in the starter are under the MIT licence, as EDGEmap is.

## The Hong Kong mod

[Hong Kong](https://github.com/Edgemodders/HongKong) is the first map made with EDGEmap, released as a mod for players: version 0.0.1, on 2026-12-13, for game 2.51. It is **a modder's resource**, and says so:

| Part | State |
|---|---|
| The map screen | Finished: HONG KONG under MAPS, with its districts, gangs and markers |
| The walkable city | A preview, and incomplete: the map's plain models at full size on stepped ground, real streets only round the Star Ferry Pier, no people and no interiors |

A fast travel marker takes V from Night City to the Star Ferry Pier, and one of Night City's takes V back.

| It needs | |
|---|---|
| RED4ext, redscript, Codeware, TweakXL, ArchiveXL | In builds for game 2.51: RED4ext 1.32.0, Codeware 1.22.0, TweakXL 1.13.0 and ArchiveXL 1.29.0 or later, all released on 2026-12-14 |
| [REDnode](https://edgemodders.ai/wiki/rednode/) 0.97.0 or later, its first release for game 2.51 | For the walkable city: the mod's own REDnode app places the ground and the city after each load |

The downloads are on its [releases page](https://github.com/Edgemodders/HongKong/releases): the mod's zip, and `HongKong-starter.zip`, which is the starter this page is about. The mod was tested on earlier 2.51 builds of the frameworks and of REDnode. Its Nexus Mods page is not published yet.

The mod's repo also shows how a map mod is put together for release: a build script that packs the baked project, and the REDnode app that makes the place walkable.
