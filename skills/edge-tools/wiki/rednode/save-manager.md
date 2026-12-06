<!-- Copied from EDGEweb's docs/wiki/rednode/save-manager.md at c716dab 2026-12-05 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/rednode/save-manager.html (reviewed 2026-12-01) -->

# Save Manager

**Save Manager for REDnode** is an optional pack for players. Its one app, **Save Manager**, shows Cyberpunk 2077's saves the way Windows File Explorer shows files: folders you make and name, each save as the game's own picture of it, a details list you can sort, and **Save here** to save the game you are in, straight into a folder, with a name of your own.

Your saves never leave the game's save folder and are never changed. The folders, and the names you give saves, are Save Manager's own: one small library file.

| You want to | Use |
|---|---|
| See every save at a glance | [All saves](https://edgemodders.ai/wiki/rednode/save-manager.html#see-your-saves), as large pictures or a sortable list |
| Keep a playthrough's saves together | [Folders](https://edgemodders.ai/wiki/rednode/save-manager.html#folders) of your own, as deep as you like |
| Save the game you are in, with a name | [Save here](https://edgemodders.ai/wiki/rednode/save-manager.html#save-load-delete) |
| Load or delete a save | [Load and Delete](https://edgemodders.ai/wiki/rednode/save-manager.html#save-load-delete) |
| Back your folders up, or share them between PCs | [Library…](https://edgemodders.ai/wiki/rednode/save-manager.html#where-your-folders-are-kept) |

**Status:** released, version **0.1.2** (2026-12-01), for game 2.5, with REDnode 0.84.0. It passed its test in the game on Windows. It is a preview.

## Install

| You need | |
|---|---|
| Cyberpunk 2077 **game version 2.5** | |
| REDnode **0.84.0** or later | [Install REDnode](https://edgemodders.ai/wiki/rednode/install.html) first |
| The pack's zip, `Save-Manager-for-REDnode-0.1.2.zip` | From [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/39757) or [REDnode's releases](https://github.com/Edgemodders/REDnode/releases/tag/v0.84.0) |

1. With the game closed, add the zip to EDGEdeck or Vortex and deploy, or extract it into the game folder. The app lands in REDnode's apps folder as `save-manager`.
2. Start the game, press **F10** and open the [Mod Manager](https://edgemodders.ai/wiki/rednode/mod-manager.html).
3. Select **Save Manager**. Under **Permissions**, switch **Allowed** on for "loading, making and deleting saves".
4. Switch it on. Press **Pin to launcher** to keep it one click away.

> **Why the saves permission?** Save Manager loads saves (which leaves the game you are in), makes saves and deletes them. Without the permission it still shows your saves, but Save here, Load and Delete are refused.

To remove the pack, remove it in your mod manager or delete `red4ext/plugins/REDnode/apps/save-manager`. Your saves are untouched, and your folders stay in the library file until you delete it.

## See your saves

(Screenshot on the wiki, "All saves as large icons": Save Manager over the game on All saves: the tree on the left (All saves, Unfiled, Folders), and the saves as the game's pictures with their names and dates underneath.)

| In the tree | Shows |
|---|---|
| **All saves** | Every save the game has, newest first: manual saves, autosaves, quick saves |
| **Unfiled** | The saves in none of your folders |
| **Folders** | Your own folders, and the saves you put in each |

Pick **Large icons** or **Details** at the top right. Large icons shows each save as the game's own picture of it (the one the game took when it saved), with its name and date underneath. **Details** is a list with columns for name, date, location, quest, level, play time, type, size and the game's own name for the save; click a column to sort by it, again to reverse.

A save's name is the location the game gives it ("Little China", "Dogtown") until you give it one of your own. The search box filters the view you are in.

## Folders

| To | Do |
|---|---|
| Make a folder | Open **Folders** or one of your folders, press **New folder**, give it a name |
| Put saves in a folder | Select them (Ctrl+click, Shift+click), then drag them onto a folder in the tree, a folder's picture or a folder's row; or press **Move to…** and pick the folder |
| Take saves out | **Remove from folder**: they go back to Unfiled |
| Rename | **Rename** or F2: a folder's name, or a save's name in Save Manager |
| Delete a folder | Select it and press **Delete**: the folder goes, and its saves go back to Unfiled. No save is deleted |

A save is in at most one of your folders, like a file. Folders can hold folders. Renaming a save changes only the name Save Manager shows: the game's own name for it, such as `ManualSave-12`, and the save itself don't change.

## Save, load, delete

(Screenshot on the wiki, "Save here": Save Manager in a folder of its own, with the Save here dialog open and a name typed in.)

| Button | What it does |
|---|---|
| **Save here** | In a game, saves it as a new manual save in the folder you are in, and asks for a name. The game says no while you are in combat or a scene, as its own Save menu does, and Save Manager says why. The save's picture is the game's own, without Save Manager over it |
| **Load**, or a double-click | Loads the save. In a game it asks first, since what you have not saved is lost; at the main menu it loads at once. On the opening "press Space" screen, press Space first |
| **Delete**, or Del | Asks first, then the game deletes the save, as its own Load menu deletes one. **This cannot be undone.** |

Keys: Enter opens a folder or loads a save, F2 renames, Del deletes, Backspace goes up a folder, Alt+Left goes back, Ctrl+A selects everything in the view.

## Where your folders are kept

Your folders and names are one file, `Save Manager library.json`, in REDnode's data folder for Save Manager. **Library…** keeps it somewhere else: another drive, or a folder a sync app backs up, so your folders follow you between PCs.

The picker shows drives and folders only, never files. Use a drive button, **Documents**, or type a folder's path; **New folder** makes one; then press **Keep it in this folder** (it copies your library there and uses it). **Use the library there** switches to a library already in that folder; **Back to the default** returns to REDnode's data folder.

## Good to know

- Save Manager never moves, copies or changes a save. Delete is the only thing that removes one, and it asks first.
- Autosaves and quick saves show in All saves and Unfiled as the game makes them; drag them into a folder to keep them sorted.
- A save deleted in the game's own menu disappears from Save Manager at its next refresh.
- With many saves, a load can wait a moment before the game's loading screen: REDnode asks the game for its list first, to load exactly the save you picked.

## More

- [Save Manager guide](https://edgemodders.github.io/REDnode/save-manager.html) on REDnode's docs site
- Mods can do the same: `game.saves()`, `game.load()`, `game.save()` and `game.deleteSave()`, in [More APIs](https://edgemodders.ai/wiki/rednode/more-apis.html#saves)
- [Nexus Mods page](https://www.nexusmods.com/cyberpunk2077/mods/39757)
