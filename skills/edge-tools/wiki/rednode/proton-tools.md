<!-- Copied from EDGEweb's docs/wiki/rednode/proton-tools.md at cbedb6a 2026-12-01 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/rednode/proton-tools.html (reviewed 2026-11-30) -->

# Proton Tools

**Proton Tools for REDnode** is an optional pack for players and modders who run Cyberpunk 2077 on Linux, through Steam's **Proton**. Proton is the layer that lets Steam run a Windows game on Linux; it keeps a small Windows folder for each game, called its **prefix**.

REDnode's ordinary Windows download runs under Proton as it is, overlay and all. This page gives the setup, then the pack's one app, **Proton Tools**, which checks that setup from inside the game.

| Tab | What it does |
|---|---|
| [Check](https://edgemodders.ai/wiki/rednode/proton-tools.html#check) | Your setup as the game sees it, one row each, with a report to copy |
| [Paths](https://edgemodders.ai/wiki/rednode/proton-tools.html#paths) | Every folder you look for, in its Windows form and its Linux form, and a converter between the two |
| [Logs](https://edgemodders.ai/wiki/rednode/proton-tools.html#logs) | The newest RED4ext, redscript and REDnode logs, read in the game |
| [Modding from Linux](https://edgemodders.ai/wiki/rednode/proton-tools.html#modding-from-linux) | The Linux fixes and commands, with your own paths filled in |

**Proton Tools only reads.** It changes nothing in your game, your prefix or your system.

**Status:** released, version **0.1.0** (2026-11-30), for game 2.5. It passed its test in the game on one Linux PC: Pop!_OS 22.04, Steam installed as a Flatpak, Proton Experimental 11.0. Other distributions and Steam installs should work the same way, but are untested. The Steam Deck is untested.

## Set up REDnode under Proton

Do this once, in this order. Steps 2 and 4 are the two that differ from Windows.

| Step | Do | Why |
|---|---|---|
| 1. Run the game once, unmodded | In Steam: Cyberpunk 2077, **Properties**, **Compatibility**, choose **Proton Experimental** (or a recent Proton). Start the game to the main menu, then quit | This makes the game's prefix, in Steam's `steamapps/compatdata/1091500/pfx` |
| 2. Visual C++ 2022 in the prefix | With the game closed: `protontricks 1091500 -q vcrun2022`. For the Flatpak protontricks: `flatpak run com.github.Matoking.protontricks 1091500 -q vcrun2022`. Without protontricks, run Microsoft's `vc_redist.x64.exe` with Proton's own wine: the [Modding from Linux](https://edgemodders.ai/wiki/rednode/proton-tools.html#modding-from-linux) tab shows the command with your paths | The prefix comes with an old Visual C++ runtime. RED4ext needs a newer one, and without it the game shows **RED4ext (error 998)** and RED4ext's log stays empty |
| 3. The frameworks and REDnode | Extract into the game folder as on Windows: [RED4ext](https://www.nexusmods.com/cyberpunk2077/mods/2380) 1.31 or later, [redscript 0.5.32](https://github.com/jac3km4/redscript/releases/tag/v0.5.32), [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) if a package you want needs it, [REDnode](https://edgemodders.ai/wiki/rednode/install.html), and this pack | **redscript 0.5.32, not 1.0.x for now.** redscript 1.0.2 stops on Codeware's scripts, and then no script mod runs |
| 4. Steam's launch option | In Steam: Cyberpunk 2077, **Properties**, **General**, **Launch Options**: `WINEDLLOVERRIDES="winmm,version=n,b" %command%` | Proton then loads RED4ext's `winmm.dll` from the game folder instead of its own |
| 5. Start the game, press F10 | REDnode's tab shows at the lower left. Switch on **Proton Tools** in the [Mod Manager](https://edgemodders.ai/wiki/rednode/mod-manager.html) and open it | Its Check tab should show green rows |

A big Proton update can rebuild the prefix and bring the old Visual C++ runtime back. If error 998 comes back after one, do step 2 again.

You don't need Wine, .NET or anything else installed on Linux: Proton is the Wine REDnode needs, and Steam installs it.

## Install

| You need | |
|---|---|
| Cyberpunk 2077 **game version 2.5**, under Proton on Linux | Set up as above |
| REDnode 0.75.0 or later | [Install REDnode](https://edgemodders.ai/wiki/rednode/install.html). 0.81.0 or later is better under Proton: see [What REDnode 0.81.0 changes](https://edgemodders.ai/wiki/rednode/proton-tools.html#what-rednode-0810-changes-under-proton) |
| The pack's zip, `Proton-Tools-for-REDnode-0.1.0.zip` | From [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40102) or [REDnode's releases](https://github.com/Edgemodders/REDnode/releases/tag/v0.81.0) |

1. With the game closed, extract the zip into the game folder, so that `red4ext/plugins/REDnode/apps/proton-tools` sits beside REDnode's other apps. A mod manager that deploys into the game folder works too: the zip is laid out like it.
2. Start the game, press **F10** and open the [Mod Manager](https://edgemodders.ai/wiki/rednode/mod-manager.html).
3. Switch **Proton Tools** on. It needs no permission. Press **Pin to launcher** to keep it one click away.

To remove the pack, delete `red4ext/plugins/REDnode/apps/proton-tools`. REDnode stays.

On Windows the pack installs and runs too, but has little to say: Check shows that the game is not under Proton, and Paths and Logs still work.

## Check

One window with four tabs, resizable. It opens on **Check**: your setup as the game sees it, one row each, green, yellow or red.

(Screenshot on the wiki, "Proton Tools: Check": The Proton Tools window over the game on Linux, on its Check tab: green rows for Wine and the kernel, Proton, Visual C++, RED4ext, redscript, Codeware, REDnode and REDbridge, and the Copy report button.)

| Row | Shows |
|---|---|
| Where the game runs | Wine and the Linux kernel, and the Proton version that made the prefix |
| Visual C++ | The prefix's Visual C++ runtime, and whether it is new enough for RED4ext |
| RED4ext | Its version and the plugins it loaded |
| redscript | 0.5 or 1.0, whether the last compile passed, and the redscript 1.0 and Codeware clash by name |
| Codeware | Its version |
| REDnode | Its version, and how its overlay draws (the fast GPU path or the slower one) |
| REDbridge | Whether it is installed, and whether it carries its own .NET, which it needs to under Proton |

**Copy report** puts every row on the clipboard, for a bug report or a support thread.

A row that needs a fix has **How to fix**, which opens the [Modding from Linux](https://edgemodders.ai/wiki/rednode/proton-tools.html#modding-from-linux) tab at the right section. That button is untested: the test PC had no row to fix.

## Paths

Every place you look for, each in the game's Windows form and your desktop's Linux form, with **Copy**:

- the game folder, REDnode and its apps folder, REDnode's settings and data;
- RED4ext's and redscript's logs, the mod archives folder, the [shared keys](https://edgemodders.ai/wiki/rednode/settings.html#shared-keys).

Then the prefix's drives: **C:** is the prefix itself, **S:** your Steam library, **Z:** the whole Linux file system. Under them, a **converter**: paste a path in either form and get the other, through Wine's own `winepath`. Useful when a guide or a log names a Windows path such as `C:\users\steamuser\AppData\Roaming\@rednode\overlay` and you want to open it in your file manager.

(Screenshot on the wiki, "Proton Tools: Paths": The Paths tab: rows of folders each with a Windows path, a Linux path and Copy, the prefix's drives C:, S: and Z:, and the converter at the bottom with a path converted.)

## Logs

The newest logs, read in the game with **Reload** and **Copy**, so there's no hunting through the prefix:

| Log | From |
|---|---|
| RED4ext | RED4ext's newest log |
| redscript | The last script compile |
| REDnode plugin, overlay host, mods, REDswap | REDnode's own logs in `red4ext/logs` |

Each shows its last 400 lines. [Troubleshooting](https://edgemodders.ai/wiki/rednode/troubleshooting.html#the-logs) says what to look for in REDnode's.

## Modding from Linux

The fixes from [the setup](https://edgemodders.ai/wiki/rednode/proton-tools.html#set-up-rednode-under-proton) and the commands modders need, each with this PC's paths filled in and a **Copy** button:

| Section | For |
|---|---|
| Visual C++ in the prefix | Step 2 of the setup, with protontricks or with Microsoft's installer through Proton's wine |
| The launch option | Step 4 |
| redscript 0.5.32 | Replacing redscript 1.0.x |
| REDbridge from a Linux terminal | Running [REDbridge](https://edgemodders.ai/wiki/redbridge/) through Proton's own wine, for tools that call it from Linux |

With Steam installed as a Flatpak, the commands come in their `flatpak run` forms.

## What REDnode 0.81.0 changes under Proton

Two changes in REDnode 0.81.0 are for Proton. Both passed their tests on Linux.

| Change | What it means for you |
|---|---|
| **Far fewer processes.** Under Proton each of REDnode's overlay processes costs about 600 MB, against about 80 MB on Windows. 0.81.0 lets the app pages share one, runs the network part inside the overlay host, and puts Node mods in one shared process | In the developer's test, REDnode's overlay took **2.6 GB in 4 processes instead of 8.7 GB in 16**. It is on by itself under Proton, and off on Windows. See [Advanced: settings.json](https://edgemodders.ai/wiki/rednode/settings.html#advanced-settingsjson) and [Shared process](https://edgemodders.ai/wiki/rednode/mod-manager.html#node-mods-restart-and-shared-process) |
| **Get REDbridge works.** The Mod Manager's [Get REDbridge](https://edgemodders.ai/wiki/rednode/mod-manager.html#get-redbridge) fetches REDbridge's build with .NET inside, since a prefix can't install .NET | Packages that read the game's files work under Proton. It needs REDbridge 0.22.0 or later, the first with that build. An older REDnode can't install REDbridge inside a prefix, and Check then shows it as not installed |

## Questions

| Question | Answer |
|---|---|
| The game says "RED4ext (error 998)" | The prefix's Visual C++ runtime is too old: step 2 of [the setup](https://edgemodders.ai/wiki/rednode/proton-tools.html#set-up-rednode-under-proton). It can come back after a big Proton update |
| The game says "REDscript compilation has failed" and names `Codeware.Global.reds` | redscript 1.0.x and Codeware disagree. Install redscript 0.5.32 over it. Check names this case once REDnode runs |
| Does the overlay work under Proton? | Yes: the launcher, the windows, F10, the mouse and the HUD samples all worked in the test, on the fast GPU path |
| Does REDbridge work under Proton? | Yes, from REDnode 0.81.0 with REDbridge 0.22.0 or later, through **Get REDbridge** |
| The Steam Deck? | Untested. The steps are the same; the Deck's screen and its controller-only input are their own question |

## More

- REDnode's own [Proton Tools guide](https://edgemodders.github.io/REDnode/proton-tools.html), and its [Linux and Proton](https://edgemodders.github.io/REDnode/linux.html) page with the memory measurements.
- [Install REDnode](https://edgemodders.ai/wiki/rednode/install.html) and [Troubleshooting](https://edgemodders.ai/wiki/rednode/troubleshooting.html).
