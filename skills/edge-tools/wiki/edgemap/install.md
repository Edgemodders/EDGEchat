<!-- Copied from EDGEweb's docs/wiki/edgemap/install.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgemap/install.html (reviewed 2026-12-14) -->

# Install and set up EDGEmap

EDGEmap is an extension for VS Code, not a game mod. You install it in VS Code, and it makes game mods. Allow about five minutes.

| On this page | |
|---|---|
| [What you need](https://edgemodders.ai/wiki/edgemap/install.html#what-you-need) | To run EDGEmap |
| [What each feature needs](https://edgemodders.ai/wiki/edgemap/install.html#what-each-feature-needs) | REDbridge and the frameworks, in one table |
| [Install EDGEmap](https://edgemodders.ai/wiki/edgemap/install.html#install-edgemap) | |
| [Where it shows](https://edgemodders.ai/wiki/edgemap/install.html#where-it-shows) | Its icon and views |
| [Try it](https://edgemodders.ai/wiki/edgemap/install.html#try-it) | Open the map editor. Nothing is changed |
| [Updating](https://edgemodders.ai/wiki/edgemap/install.html#updating), [Uninstalling](https://edgemodders.ai/wiki/edgemap/install.html#uninstalling) | |

## What you need

| You need | Notes |
|---|---|
| Windows, and [VS Code](https://code.visualstudio.com/) 1.90 or later | Or an editor built on it that uses Open VSX, such as VSCodium or Cursor |
| Your city as GLB models | Made in Blender or another 3D program. No models yet? [The Hong Kong starter](https://edgemodders.ai/wiki/edgemap/starter.html) comes with its own |

That is all the map editor needs. You can make, edit and save maps with no game installed.

## What each feature needs

| To do this | You need |
|---|---|
| Make and edit maps | Nothing more |
| **Add to Project** | Cyberpunk 2077 installed, and [REDbridge](https://edgemodders.ai/wiki/redbridge/). REDbridge is fetched for you by [REDcode](https://edgemodders.ai/wiki/redcode/install.html), by [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/), or by [REDnode](https://edgemodders.ai/wiki/rednode/)'s Mod Manager: install any one of them and EDGEmap finds its copy |
| Pack the project into a mod | [REDcode](https://edgemodders.ai/wiki/redcode/pack-install.html), or WolvenKit |
| Put the mod into the game | [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/), or another mod manager |
| See a baked map in the game | The frameworks [redscript](https://www.nexusmods.com/cyberpunk2077/mods/1511), [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) and [TweakXL](https://www.nexusmods.com/cyberpunk2077/mods/4197), with [RED4ext](https://www.nexusmods.com/cyberpunk2077/mods/2380), which Codeware and TweakXL run on |
| Work with an assistant | Node 20 or later, and Claude Code or another MCP client: see [Assistants](https://edgemodders.ai/wiki/edgemap/assistants.html) |

**The quick way to get the frameworks:** in EDGEdeck, **Get the frameworks...** fetches them in one go. Then close the game and deploy. See [Getting the frameworks](https://edgemodders.ai/wiki/edgedeck/frameworks.html#getting-the-frameworks).

**Check the game version.** A framework must be a build for your game version. For game 2.51 that means RED4ext 1.32.0, Codeware 1.22.0 and TweakXL 1.13.0 or later, all released on 2026-12-14.

**Sharing your mod?** Whoever installs it needs the frameworks in the last-but-one row. They don't need EDGEmap, REDcode or VS Code.

## Install EDGEmap

1. In VS Code, open the Extensions view (`Ctrl+Shift+X`).
2. Search for **EDGEmap**.
3. Press **Install**.

It is on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Edgemodders.edgemap) and on [Open VSX](https://open-vsx.org/extension/edgemodders/edgemap), so the same steps work in VSCodium, Cursor and other editors built on VS Code. To install from a file instead, download `edgemap-<version>.vsix` from the [releases page](https://github.com/Edgemodders/EDGEmap/releases), then choose **Install from VSIX...** in the Extensions view's **`...`** menu.

Don't install it with Vortex or EDGEdeck. It is not a game mod.

**You should see** a new icon in the activity bar, the strip of icons down the left edge of VS Code. If it doesn't appear, run **Developer: Reload Window** from the command palette (`Ctrl+Shift+P`).

## Where it shows

Click EDGEmap's icon in the activity bar. Its side bar has six views:

| View | What it lists |
|---|---|
| **Maps** | The map files in the open folder, and under the open map its models |
| **Project** | What the open mod project holds for EDGEmap. Closed at first; click its title to open it |
| **Markers** | The open map's markers, in the game's filter groups, each group with a checkbox |
| **Districts** | The open map's districts, each with the gangs that operate in it |
| **Gangs** | The open map's gangs and factions. Closed at first |
| **Properties** | The sheet of whatever is selected: the map, a model, a marker, a district or a gang |

The map itself opens as an editor tab, like any file.

(Screenshot on the wiki, "EDGEmap's views": VS Code's activity bar with EDGEmap's icon selected, and EDGEmap's side bar with a map open: the Maps view with a map file and its models under it, the Markers view with its groups and checkboxes, the Districts view with a district and its gangs, and Properties showing a marker's sheet.)

## Try it

1. Click EDGEmap's icon in the activity bar.
2. With no map in the open folder, the Maps view says **No map is open**, with links. The first time, a message also offers **Open the Hong Kong Starter**.
3. Click **New Map**. Type a name, as the game will show it, and choose where to keep the file.

| What you should see | |
|---|---|
| A new editor tab | An empty dark plane with a grid and a pink border. The plane is the size of the game's map |
| A toolbar | **Marker**, **District**, **Load model**, **Top-down**, **Fit** and **Add to Project** |
| At the bottom left | The X and Y of the place under the pointer, in the game's metres |

Nothing is written to the game or to a project until you press **Add to Project**. The next page, [Your first map](https://edgemodders.ai/wiki/edgemap/first-map.html), goes on from here.

## Updating

VS Code updates extensions by itself. The version you have is on EDGEmap's entry in the Extensions view, and the current version is on the [Overview](https://edgemodders.ai/wiki/edgemap/index.html#status). An extension installed from a `.vsix` file does not update: install the new file over the old one. Your maps are not touched.

## Uninstalling

In the Extensions view, find **EDGEmap**, click the gear and choose **Uninstall**. What stays behind:

| What | Where | To remove it |
|---|---|---|
| Your maps and their icons | Where you saved them | They are yours |
| The game files Add to Project wrote | In each project's `source` folder | They are yours. A mod you already installed keeps working without EDGEmap |
| The connection to Claude Code, if you made one | Claude Code's settings | Run `claude mcp remove --scope user edgemap` in a terminal |
