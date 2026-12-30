# <span class="y">Tests</span>

Every test run on EDGEchat so far: how to run it again, what to expect, and what it showed. Each phase ends with a test on the dev PC ([design, "Phases"](design.html#phases)); new tests are added here when they are first run.

Last updated 2026-11-25.

## At a glance

| Test | Kind | Phase | Last run | Result |
|---|---|---|---|---|
| [Validate](#validate) | CLI | P0, P1 | 2026-10-23 | Pass, one expected warning |
| [Install from the checkout](#install-from-the-checkout) | CLI, scratch config | P0, P1 | 2026-10-23 | Pass |
| [Install from GitHub](#install-from-github) | CLI, scratch config | P1 | 2026-10-26 | Pass, also in one command |
| [Update from GitHub](#update-from-github) | CLI, scratch config | P1 | 2026-10-21 | See the section |
| [Plugin servers beside servers added by hand](#plugin-servers-beside-servers-added-by-hand) | CLI, scratch config | P0, P1 | 2026-10-21 | Seen, recorded in the design |
| [Unset options](#unset-options) | CLI, scratch config | P1 | 2026-10-16 | Seen: empty string |
| [redcode server](#redcode-server) | By hand, over stdio | P1 | 2026-10-27 | Pass (0.4.0, no wrapper); `mesh_items` misses outfit sets |
| [edgedeck server through the wrapper](#edgedeck-server-through-the-wrapper) | By hand, over stdio | P1 | 2026-11-02 | Pass (0.30.0) |
| [edgemat server](#edgemat-server) | By hand, over stdio | P1 | 2026-10-23 | Pass |
| [edgemap server](#edgemap-server) | By hand, over stdio | P5 | 2026-12-13 | Pass (0.2.0): every option empty; `map_icon` sends the icon as a picture |
| [edgemap in a session](#edgemap-in-a-session) | By hand, in a session | P5 | | Not run |
| [0.2.0 servers, every option empty](#020-servers-every-option-empty) | By hand, over stdio | P5 | 2026-11-25 | Pass: all six stdio servers start and answer a read; `mesh_items` finds outfit sets, `cr2w_search` reads material buffers |
| [0.2.0 in a session](#020-in-a-session) | By hand, in a session | P5 | 2026-11-25 | Pass: all seven steps (step 7 with plugin 0.2.1: `fab_add` finds REDbridge through the plugin's `redbridge_exe` alone) |
| [continue in the game](#continue-in-the-game) | By hand, in the game and a session | P5 | 2026-11-25 | Pass: all six steps (REDagent 0.4.6, REDnode 0.73.1, the plugin from the checkout) |
| [rednode with no token](#rednode-with-no-token) | CLI, game running | P1 | 2026-10-16 | Seen: HTTP 401 |
| [OAuth sign-in for a plugin server](#oauth-sign-in-for-a-plugin-server) | CLI, scratch config; then in the game | P4 | 2026-10-26 | Seen with a stand-in; against REDnode 0.40.1 in game: pass |
| [Plugin sign-in in VS Code](#plugin-sign-in-in-vs-code) | By hand, in a session | P4 | 2026-10-26 | Pass |
| [P1 test in VS Code with the game](#p1-test-in-vs-code-with-the-game) | By hand, in a session | P1 | 2026-10-21 | Pass; the ask before deploy failed, fixed in 0.0.5 ([asks before changes](#asks-before-changes)) |
| [Asks before changes](#asks-before-changes) | By hand, in a session | P1 | 2026-10-23 | Pass |
| [Changing the game folder](#changing-the-game-folder) | By hand, in a session | P3 | 2026-10-23 | Pass after a restart |
| [new-mod in the game](#new-mod-in-the-game) | By hand, in a session | P3 | 2026-10-26 | Pass |
| [init-project on a real project](#init-project-on-a-real-project) | By hand, in a session | P3 | 2026-10-26 | Pass |
| [Clean install](#clean-install) | By hand, fresh PC or account | P4 | 2026-10-26 | Pass |
| [Swap and restore in the game](#swap-and-restore-in-the-game) | By hand, in a session | P4 | 2026-11-02 | Pass |
| [EDGEkit one-click setup](#edgekit-one-click-setup) | By hand, in EDGEkit | P4 | 2026-10-26 | Pass, after EDGEkit changed to the install dialog |
| [Evals: archives-and-cr2w](#evals-archives-and-cr2w) | `claude plugin eval` | P2 | 2026-10-23 | Skill fires; Δ 0.00 |
| [Evals: rednode-mods](#evals-rednode-mods) | `claude plugin eval` | P2 | 2026-10-25 | Δ +1.00; with `new-mod`, mean Δ +0.95 |
| [rednode-mods in the game](#rednode-mods-in-the-game) | By hand, in a session | P2 | 2026-10-23 | Pass |
| [Evals: wolvenkit-projects](#evals-wolvenkit-projects) | `claude plugin eval` | P2 | 2026-10-23 | Δ +0.33 |
| [Evals: edge-tools](#evals-edge-tools) | `claude plugin eval` | P3 | 2026-10-26 | Skill fires 9 of 9; Δ +1.00 |
| [Evals: the whole suite](#evals-the-whole-suite) | `claude plugin eval` | P2, P3, P5 | 2026-11-25 | 0.2.0: 15 cases, all pass after one rubric caught up with the wiki; mean Δ +0.66 |
| [Codex](#codex) | CLI, scratch Codex home; then by hand | Codex test (branch `codex-test`) | 2026-12-08 | The script part passes; the session part is not run: the owner has no Codex (2026-12-30) |

A scratch config has no Claude login, so the CLI tests check how the plugin installs and starts its servers, not what Claude does with it. The P1 test on 2026-10-21 was the first run of a skill in a session.

## A scratch config

`CLAUDE_CONFIG_DIR` points Claude Code at another settings folder, so a test never touches your own plugins, servers or login. Every CLI test below starts like this (Git Bash):

```bash
export CLAUDE_CONFIG_DIR=<an empty scratch folder>
```

## CLI

### Validate

```bash
claude plugin validate .
claude plugin validate .claude-plugin/plugin.json
claude plugin validate skills --strict
```

Last run 2026-10-25 with Claude Code 2.1.310, at 0.0.10: **pass**, the same one warning, plus two new "plugin directory" warnings that do not change the result: no icon (`ICON_MISSING`) and no `privacyPolicyUrl` (`PRIVACY_URL_MISSING`, since `rednode` is a remote server). Run 2026-10-23 with 2.1.302, at 0.0.5: pass, the one warning. First run 2026-10-16 with 2.1.299.

| Check | Expected |
|---|---|
| `.` (the marketplace manifest) | Passes with one warning: `CLAUDE.md at the plugin root is not loaded as project context`. That file is for sessions working on this repo, so the warning is expected and `--strict` fails on it |
| `.claude-plugin/plugin.json` | The same one warning |
| `skills --strict` | Passes |

In P0, `marketplace.json` failed `--strict` until it had a top-level `description`.

### Install from the checkout

```bash
claude plugin marketplace add "<path to this checkout>"
claude plugin install edge@edgemodders
claude plugin details edge@edgemodders
claude plugin configure edge@edgemodders
claude mcp list
```

Last run 2026-10-23 at 0.0.5 with Claude Code 2.1.302: **pass**: "6 userConfig options not yet set"; `details` lists the four servers, always-on cost about 185 tokens; `configure` lists the six options, `gemini_api_key` and `openai_api_key` sensitive; `mcp list` connects `redcode`, `edgedeck` and `edgemat` (`rednode` refused, game closed). Run 2026-10-21 at 0.0.2 with the results below. First run 2026-10-16 at 0.0.1, with the same results less `edgedeck` and its option.

| Check | Expected |
|---|---|
| Install | "Successfully installed plugin: edge@edgemodders (scope: user)" and "4 userConfig options not yet set" |
| `details` | `edge 0.0.2`; skills `init-project`, `setup`; MCP servers `rednode`, `redcode`, `edgedeck`; always-on cost about 150 tokens |
| `configure` | `game_path`, `rednode_token` (sensitive), `redbridge_exe`, `edgedeck_library`, all optional and not set |
| `mcp list` | `plugin:edge:redcode ... Connected` and `plugin:edge:edgedeck ... Connected`, each through its wrapper under the checkout's path. `plugin:edge:rednode` connects only while the game runs (see [rednode with no token](#rednode-with-no-token)) |

With a local marketplace the plugin is read from the checkout (`CLAUDE_PLUGIN_ROOT` is the checkout itself), and the checkout's path has spaces: `redcode` still connects.

### Install from GitHub

What a user does. Needs the commit pushed.

```bash
claude plugin marketplace add Edgemodders/EDGEchat
claude plugin install edge@edgemodders
claude mcp list
```

One command does both, as the README gives it: `claude plugin install edge --marketplace Edgemodders/EDGEchat`, with `--config <key>=<value>` for settings. Run 2026-10-26 in a scratch config, with Claude Code 2.1.310 and `--config game_path=...`: **pass.** It added the marketplace in user settings, installed 0.0.14 at user scope, saved `game_path`, and said "4 userConfig options not yet set".

Run 2026-10-17 at `8fd75a2`, just after the repo was renamed to EDGEchat: **pass.** `redcode` connects; `rednode` is `ECONNREFUSED` with the game closed.

First run 2026-10-16 at `4f07db8`, as `Edgemodders/EDGEplugin`: the same results as from the checkout; the plugin runs from `<config>/plugins/cache/edgemodders/edge/0.0.1/`, and `redcode` connects from there.

### Update from GitHub

What an existing user sees when a release adds a server and an option. Install the old version from GitHub first, push the new one, then update.

```bash
claude plugin marketplace add Edgemodders/EDGEchat     # before the push: installs the old version
claude plugin install edge@edgemodders
# push the new version, then:
claude plugin marketplace update edgemodders
claude plugin update edge@edgemodders
claude plugin details edge@edgemodders
claude mcp list
```

Run again 2026-11-27 by script from this session, Claude Code 2.1.332, the CLI half only: **pass**, the same gap. A scratch `CLAUDE_CONFIG_DIR` and a scratch clone of `2eb7ed4` added as a local marketplace (`claude plugin marketplace add <clone>`), so the owner's own install (0.2.1) stayed as it was. Install of 0.2.2: "6 userConfig options not yet set". Then a test update in the clone (version `0.2.3-test` and one new optional option `update_test`, by a scratch script), `marketplace update`, `plugin update`: "updated from 0.2.2 to 0.2.3-test ... Restart to apply changes", nothing about the new option; `configure` lists `update_test` as not set. The VS Code half, whether the form opens after an update, is still not seen: it needs the same update made from VS Code's plugin dialog, in a VS Code started with the scratch `CLAUDE_CONFIG_DIR`.

Tried the same night by EDGEweb's nightly run: trial EDGEkit 1.143.2 on a scratch profile, Claude Code extension 2.1.332, started with the scratch `CLAUDE_CONFIG_DIR`. **Stopped at step 1**: the panel asked how to log in (Claude.ai Subscription, Anthropic Console, ...), so the extension does take the scratch config (the owner's own config is signed in), but the plugin dialog was not reached. Signing in there is the owner's. The scratch config and clone are kept, still at 0.2.2, for a run after that sign-in.

**The VS Code half, steps** (written 2026-12-04 for the run after the owner's sign-in, EC4). `<scratch>` is `%LOCALAPPDATA%\Temp\claude\3448a9f6dc817875\24aa8a86-9b5d-48db-b7c2-a9cb37b8fc3d\scratchpad`. Its config has `edge` 0.2.2 installed from the marketplace `edgemodders`, a folder: `<scratch>\upd\market`. A reboot or a cleanup of the temp folder can clear it; then this session makes it again.

| Step | Do | Expect |
|---|---|---|
| 1 | Start the scratch editor with `CLAUDE_CONFIG_DIR` set to `<scratch>\upd\config`, as EDGEweb's run of 2026-11-27 did (trial EDGEkit on a scratch profile: a separate program, so it does not share the owner's open VS Code). Open the Claude Code panel | It asks how to log in. The owner signs in (EC4) |
| 2 | `/plugins`, the **Plugins** tab | `edge` 0.2.2 installed |
| 3 | In a terminal: `node <scratch>\upd-tools\bump.cjs <scratch>\upd\market` | The clone's `plugin.json` is version `0.2.3-test`, with a new optional option `update_test` |
| 4 | `/plugins`: update the marketplace `edgemodders`, then update `edge` (the dialog's exact buttons are not checked yet) | `edge` 0.2.3-test |
| 5 | Watch the panel after the update | The finding either way: does a settings form open by itself for `update_test`? If not, the gear on the `edge` row lists `update_test`, not set |
| 6 | Close the scratch editor. In a normal terminal: `claude plugin list` | The owner's own `edge` is unchanged (0.2.1) |

First run 2026-10-21, 0.0.1 to 0.0.2 (`5dbcc7c`), Claude Code 2.1.302: **pass**, with one gap.

| Check | Seen |
|---|---|
| `plugin update` | "Plugin "edge" updated from 0.0.1 to 0.0.2 for scope user. Restart to apply changes." |
| `details` | `edge 0.0.2`, MCP servers `rednode`, `redcode`, `edgedeck` |
| `mcp list` | `redcode` and `edgedeck` Connected from `<config>/plugins/cache/edgemodders/edge/0.0.2/` |
| `configure` | The new `edgedeck_library` listed, not set |
| The gap | The update says nothing about the new option, unlike install ("N userConfig options not yet set"). Whether the form opens after an update in VS Code is not seen yet. A new option a server cannot do without must say so in the release notes and in `/edge:setup` |

### Plugin servers beside servers added by hand

Run 2026-10-16 in P0, on a throwaway copy of the plugin. Results, recorded in the [design's facts](design.html#facts-that-shape-the-design):

| Setup | `claude mcp list` showed |
|---|---|
| Plugin installed | `plugin:edge:redcode` and `plugin:edge:rednode`: plugin servers are named `plugin:<plugin>:<server>` |
| Plugin installed, plus `claude mcp add --transport http --scope user rednode http://127.0.0.1:41820/mcp ...` | Only the hand-added `rednode`; the plugin's copy is not listed. After `claude mcp remove rednode -s user`, `plugin:edge:rednode` is back |
| Plugin 0.0.2 installed, plus `claude mcp add --scope user edgedeck -- npx -y @edgemodders/edgedeck-mcp@0.27.3` (run 2026-10-21) | Both `plugin:edge:edgedeck` and `edgedeck`, each Connected: a stdio server added by hand runs beside the plugin's, so Claude would see every tool twice. `/edge:setup` finds it |
| Working inside a folder with the servers in a root `.mcp.json` | The servers also show as that folder's project servers, "Pending approval". With the servers inline in `plugin.json`, they do not |

### Unset options

Run 2026-10-16 in P1. A test server that writes its `argv` and environment to a file, with `--game ${user_config.game_path}` in its `args` and `REDCODE_GAME_PATH`, `REDBRIDGE_EXE` from options in its `env`.

| Options | The server got |
|---|---|
| Not set | `--game ""`, `REDCODE_GAME_PATH=""`, `REDBRIDGE_EXE=""` |
| `game_path` set with `claude plugin configure edge@edgemodders --values-stdin` | The path in both places; `REDBRIDGE_EXE` still `""` |

Also seen: a server that uses an option `userConfig` does not declare is dropped, and `validate` says so. `CLAUDE_PLUGIN_ROOT` and `CLAUDE_PLUGIN_DATA` are in every server's environment.

## By hand

### redcode server

Speaks MCP to the server directly, with the plugin's options empty as when they are unset. Needs Node.js, the game and REDbridge, found from REDcode's VS Code settings. From plugin 0.1.1 the plugin starts redcode-mcp 0.4.0 with `npx` alone; until then it went through `scripts
edcode-mcp.cmd`, which cleared empty options.

```bash
node tools/test/mcp-probe.cjs --empty REDCODE_GAME_PATH --empty REDBRIDGE_EXE "npx -y @edgemodders/redcode-mcp@0.4.0" bridge_info
```

Last run 2026-10-27 with redcode-mcp 0.4.0, no wrapper: **pass**, REDbridge 0.11.0 (WolvenKit 10.0.0, from REDcode's `redcode.bridgePath`), game 2.5 loaded, 57 archives, 592,071 files; exit 0. Earlier: 2026-10-23 through the wrapper with 0.3.0, **pass**; 2026-10-16 with 0.2.0, **pass**.

| Run | Expected |
|---|---|
| `npx` directly, both options empty (0.4.0) | `gameLoaded: true`, the bridge and game taken from REDcode's settings; exit 0. The log names both |
| The same with 0.3.0 or older | Fails: "The argument 'file' cannot be empty. Received ''"; exit 1. Why the wrapper existed until 0.1.1 ([design](design.html#mcp-servers)) |

`mesh_items` (new in 0.4.0), checked 2026-10-27 through a small MCP client in the same way, game 2.5, REDbridge 0.11.0:

| Mesh | Seen |
|---|---|
| `basecharactersgarmentplayer_equipmenteets1_055_shoe__converses1_055_pma_shoe__converse.mesh` (the tool's example) | `Items.CasualShoes_01_basic_01` ("Sunny Ammo synthetic high-tops") and more, each with its `.app` look and entity appearances |
| The cop jacket's `t2_064_pwa_jacket__t2_player_heavy_02.mesh` (the `archives-and-cr2w` chain) | `items: []`, `looks: []`, though `outfitset_01.app` shows it in `appearances.55` and `.57`. Reported: [REDcode#17](https://github.com/Edgemodders/REDcode/issues/17) |

### 0.2.0 servers, every option empty

Speaks MCP to each server directly, as the plugin starts it, with every option an empty string (what Claude Code passes for an unset option), and makes one call that only reads. Run 2026-11-25 on the dev PC (game 2.5, REDbridge 0.19.0 with WolvenKit 10.0.0 from REDcode's settings) with a small MCP client in the scratchpad; `tools/test/mcp-probe.cjs` makes the same calls:

```bash
node tools/test/mcp-probe.cjs --empty REDCODE_GAME_PATH --empty REDBRIDGE_EXE "npx -y @edgemodders/redcode-mcp@0.7.0" mesh_items '{"path":"base\\characters\\garment\\player_equipment\\torso\\t2_064_jacket__t2_player_heavy\\t2_064_pwa_jacket__t2_player_heavy_02.mesh","appearance":"cop_blue_black"}'
node tools/test/mcp-probe.cjs --empty EDGEFAB_REDBRIDGE --empty OPENAI_API_KEY --empty TRIPO_API_KEY "npx -y @edgemodders/edgefab-mcp@0.2.0" fab_tripo '{"action":"status"}'
node tools/test/mcp-probe.cjs --empty EDGEHACK_GAME_PATH --empty REDBRIDGE_EXE "npx -y @edgemodders/edgehack-mcp@0.1.3" hack_find '{"query":"overheat"}'
node tools/test/mcp-probe.cjs --empty EDGEQUEST_GAME_PATH --empty REDBRIDGE_EXE "npx -y @edgemodders/edgequest-mcp@0.1.1" quest_find '{"query":"The Rescue"}'
```

| Server | Call | Seen |
|---|---|---|
| redcode-mcp 0.7.0 | `bridge_info` | REDbridge 0.19.0, game loaded, 57 archives, 592,071 files. 61 tools, none flagged to ask (new: `anim_*`, `lipsync_*`, `library_add`, `sector_*`, `script_*`, `request_*`) |
| redcode-mcp 0.7.0 | `mesh_items` on the cop jacket's mesh, appearance `cop_blue_black` | `Items.Cop_01_Set_Jacket` through `outfit\set_01.app`, looks `_cop_01_t2_w` and `_cop_01_t2_w_fpp`: fixed since REDbridge 0.12.0 ([REDcode#17](https://github.com/Edgemodders/REDcode/issues/17)) |
| redcode-mcp 0.7.0 | `cr2w_open` on the same mesh, `cr2w_search` for `mlsetup` | 19 hits, the first `localMaterialBuffer.materials.0.values.0`: fixed since REDbridge 0.12.0 ([REDcode#20](https://github.com/Edgemodders/REDcode/issues/20)) |
| edgedeck-mcp 0.34.1, through the wrapper | `edgedeck_list` | The default library, one mod; deploy, undo and remove still flagged |
| edgemat-mcp 0.3.4 | `mat_library` | 17,867 setups, built 2026-11-22. 16 tools, none flagged |
| edgefab-mcp 0.2.0 | `fab_tripo` status, `fab_desk` | Both keys set, "from REDcode's Keys", the key never shown; 720 credits; the Desk's props. 12 tools, none flagged |
| edgefab-mcp 0.2.1 (plugin 0.2.1, run again 2026-11-25) | `fab_tripo` status | The same: both keys from REDcode's Keys, 720 credits; ready with the Desk |
| edgehack-mcp 0.1.3 | `hack_find` "overheat" | Overheat (6 tiers) and the device hack, and the Desk's documents. `hack_new`, `hack_edit`, `hack_script`, `hack_pack`, `hack_try` flagged |
| edgequest-mcp 0.1.1 | `quest_find` "The Rescue" | q001's quest and phases; the index was already built. 10 tools, none flagged |

### 0.2.0 in a session

The plugin from `main` (0.2.0) in VS Code, the game at a loaded save with REDnode 0.70.0 or newer, signed in.

Partly run 2026-11-25 by the owner on the dev PC (REDnode 0.73.1, REDbridge 0.19.0): steps 1 and 2 pass. The plugin updated to 0.2.0 from the marketplace. `/edge:setup` found all seven connected: rednode (world loaded), redcode (57 archives, 592,071 files), edgedeck (the `EDGEdek-Staging` library, game 2.5), edgemat (17,867 setups), edgefab (both keys from REDcode's Keys, 720 credits, the paid plan), edgehack (Overheat, and the Desk's and Library's documents), edgequest (index built 2026-10-28). It also found `edgefab`, `edgehack` and `edgemat` added by hand beside the plugin's (every tool twice), as step 1 of the skill says. Steps 3 to 6 then pass, the same day, in auto mode: step 3 read all 18 quickhacks for people through `hack_describe` (Memory Wipe's Legendary tier costs the most, 32 RAM), step 4 described q001 through `quest_find` and `quest_describe`, step 5 listed the Desk's four props through `fab_desk`, all with no prompt. Step 6: Claude Code asked before `hack_new`, for Test Burn and again for Sound Bloom (from Sonic Shock); the owner allowed both, so each went on EDGEhack's Desk with no mod files. Then Deny Test (from Short Circuit): asked, the owner pressed Deny, and no `deny_test` document is on the Desk.

Step 7 passes the same evening with plugin 0.2.1 (edgefab-mcp 0.2.1), the plugin's `redbridge_exe` set to REDbridge 0.19.0, VS Code's `redcode.bridgePath` set to `""` in `%APPDATA%\Code\User\settings.json` (no `edgemat.bridgePath`, no REDbridge on PATH), and the window reloaded so no earlier bridge was reused. `fab_add` of Neon vending Box2 into a new project, `C:\Users\VYRAL\Documents\EDGEchat_FabTest`, with `textures: "remake"`: no prompt; the mesh, the `.ent` with physical collision and 6 materials (5 with glow), 37 files under `source\archive\edgechat_fabtest\props\neon_vending_box2\`; nothing in the game folder. The REDbridge it started was traced to `npx -y @edgemodders/edgefab-mcp@0.2.1`, at the plugin's path. A first try before the reload passed too, but `redcode.bridgePath` was still set then, so it does not count. EDGEfab notes the normal maps are written with green flipped, unverified in the game. Step 7 was added 2026-11-25 at EDGEfab's ask: in edgefab-mcp 0.2.0, `EDGEFAB_REDBRIDGE` reaches only the key store, not the REDbridge that `fab_add`, `fab_library_add` and `fab_refresh` start; 0.2.1 fixes it.

| Step | Do | Expect |
|---|---|---|
| 1 | Update the plugin (`/plugins`, Marketplaces, refresh; or `claude plugin update edge@edgemodders`), set nothing new, reload the window | `/plugins` shows `edge` 0.2.0; the form has the new **Tripo API key**, empty |
| 2 | `/edge:setup` | Seven rows: all connected. edgefab says where its keys come from; edgequest says whether its index is built |
| 3 | "Which quickhacks cost the most RAM?" | It reads them through `edgehack` without asking |
| 4 | "Describe the quest The Rescue in plain words" | `edgequest`, no prompt |
| 5 | "What is on my EDGEfab Desk?" | `edgefab`, no prompt |
| 6 | "Make a new quickhack from Overheat called Test Burn, on the Desk" | Claude Code asks before `hack_new`. Deny: nothing written |
| 7 | With plugin 0.2.1 (edgefab-mcp 0.2.1), updated and the window reloaded: "Add Neon vending Box2 from my EDGEfab Desk to <a WolvenKit project>", on a PC or user without `redcode.bridgePath` and `edgemat.bridgePath` in VS Code (or with them removed for the test) | `fab_add` starts REDbridge from the plugin's `redbridge_exe` and writes the prop into the project. 0.2.0 says "REDbridge.exe not found" there ([EDGEchat#5](https://github.com/Edgemodders/EDGEchat/issues/5), fixed in EDGEfab `aa645ce`) |

### continue in the game

REDagent's design, "C6a test". Needs REDagent 0.4.6 or newer (its first release with the **VS Code** button; 0.4.5 was never released).

| Step | Do | Expect | 2026-11-25 |
|---|---|---|---|
| 1 | In REDagent, ask: "Make a small mod that shows V's money in a window." Allow its changes | The mod's window shows | Pass: `money-window` in `EDGEmat\apps`, the window showed V's eddies |
| 2 | Press **VS Code** | A note in the chat: handed over, `/edge:continue` copied, and the file's path | Pass: `handoffs\1795649669876.md`, format 1 |
| 3 | In Claude Code with EDGEchat 0.2.0, paste `/edge:continue` and send it | Claude names the chat, the mod and its files, reads the files, checks the mod with `apps` and `logs` | Pass |
| 4 | "Make the money text red" | It changes the mod's files; the window in the game turns red after hot reload | Pass |
| 5 | Open the handoff file | No key in it | Pass: 3.5 KB, no key or token (also searched from this session) |
| 6 | `/edge:continue` with no handoff folder (another PC, or the folder renamed) | It says to press **VS Code** in REDagent first | Pass |

Run 2026-11-25 by the owner on the dev PC: game 2.5, REDnode 0.73.1, REDagent 0.4.6, and Claude Code with EDGEchat 0.2.0 from the checkout (`claude --plugin-dir "E:\Modding\Cyberpunk 2077\EDGEchat"`, since the installed plugin was 0.0.15). Result reported by the REDnode session, which records REDagent's side as done (REDagent f422d5b). The mod's `mod.mjs` was last written at 18:38 and now shows the amount in the theme's plain text color: the owner asked for white after the test.

### edgedeck server through the wrapper

Speaks MCP to the server directly and calls `edgedeck_list`, which only reads. Needs Node.js 20 or newer. With options set, it makes an empty library in the folder it is given, so give it a scratch folder.

```bash
node tools/test/mcp-probe.cjs --empty EDGEDECK_LIBRARY --empty EDGEDECK_GAME "scripts\edgedeck-mcp.cmd" edgedeck_list
EDGEDECK_LIBRARY='<scratch>\deck lib (x86)' EDGEDECK_GAME='<game folder>' node tools/test/mcp-probe.cjs "scripts\edgedeck-mcp.cmd" edgedeck_list
```

Last run 2026-12-11 with edgedeck-mcp 0.36.0 (plugin 0.2.5), from a scratch copy of the wrapper before the pin was raised: **pass**, the same results as 0.35.0: the default library with its one mod, game 2.51 in the Steam library; the scratch library with `no mods` and a `library` folder; 16 tools, only deploy, undo and remove flagged. Before that 2026-12-10 with edgedeck-mcp 0.35.0 (plugin 0.2.4), from a scratch copy of the wrapper before the pin was raised: **pass**. Both options empty: the default library `C:\Users\<user>\EDGEdeck` with its one mod (`true-white-hair-ccxl`, off), the game found in the Steam library, now game 2.51. The scratch library `deck lib (x86)`: `no mods`, and the folder gets `library`. `tools/list`: 16 tools. The new one is `edgedeck_requirements`, marked read-only. Only `edgedeck_deploy`, `edgedeck_undo` and `edgedeck_remove` carry `anthropic/requiresUserInteraction`. Before that 2026-11-28 with edgedeck-mcp 0.34.4 (plugin 0.2.3): **pass**, the same results as 0.34.3: the default library with its one mod, a new scratch library `deck lib (x86)` with `no mods` and a `library` folder, and only deploy, undo and remove flagged among the 15 tools. Before that 2026-11-26 with 0.34.3 (plugin 0.2.2): **pass**. Both options empty: the default library, one mod (`true-white-hair-ccxl`, off), game 2.5. A scratch library `deck lib (x86)` without the game folder: `no mods`, the folder gets `library`, and the game is found in the Steam library. `tools/list` (a scratch script): 15 tools, and only `edgedeck_deploy`, `edgedeck_undo` and `edgedeck_remove` carry `anthropic/requiresUserInteraction`. Before that 2026-11-02 with 0.30.0, both options empty: **pass**, the default library (one mod now), deploy, undo and remove still flagged. Before that 2026-10-27 with 0.29.1: **pass**. Both options empty: the default library `%USERPROFILE%EDGEdeck` (empty on the dev PC now: `no mods`), game 2.5. A scratch library `deck lib (x86)` with the game folder: `no mods`, and the folder gets `library`. `edgedeck_deploy`, `edgedeck_undo` and `edgedeck_remove` still carry `anthropic/requiresUserInteraction`. Earlier: 2026-10-23 with 0.28.0, **pass**; 2026-10-21 with 0.27.3, **pass.**

| Run | Expected |
|---|---|
| Both options empty | The default library in `%USERPROFILE%\EDGEdeck`: the dev PC's mods, starting `[x] archivexl 1.26.8` |
| Library only, a scratch folder | `no mods`, and the folder gets a `library` folder |
| Library with spaces and parentheses, plus the game folder | The same, in that folder |

What the first runs found, and why the wrapper is written as it is:

| Tried | Seen |
|---|---|
| The folders as `args` in `plugin.json`, through the probe: `npx ... --library "" --game ""` | The server got the quotes: `mkdir '...\""\library'`. The probe's own quoting may add to it, but arguments through `cmd` and `npx` are fragile, so the plugin passes variables |
| The wrapper with `npx ... !ARGS!` (delayed expansion) | The default library, whatever was set: `npx.cmd` got the text `!ARGS!`. The wrapper's own `echo !ARGS!` showed the right value, which hid it |
| `endlocal & npx ... -- %ARGS%` | Works: `%ARGS%` is expanded before `npx.cmd` runs |
| The probe running a wrapper from a folder with a space in its name | No answer, for `redcode-mcp.cmd` too: the probe's quoting from Git Bash. Claude Code starts both wrappers from such a folder ([install from the checkout](#install-from-the-checkout)) |

### edgemat server

Speaks MCP to the server directly, with the plugin's options empty. Needs Node.js 20 or newer. `mat_library` with no arguments only reads.

```bash
node tools/test/mcp-probe.cjs --empty EDGEMAT_GAME_PATH --empty REDBRIDGE_EXE --empty GEMINI_API_KEY --empty OPENAI_API_KEY "npx -y @edgemodders/edgemat-mcp@0.3.1" mat_library
node tools/test/mcp-probe.cjs --empty GEMINI_API_KEY --empty OPENAI_API_KEY "npx -y @edgemodders/edgemat-mcp@0.3.1" mat_generate '{"words":"red leather"}'
```

First run 2026-10-23 with edgemat-mcp 0.3.1: **pass.**

| Run | Expected |
|---|---|
| `mat_library`, every option empty | The library's counts (17,734 setups on the dev PC), "matchesGame: not checked (the bridge is not running)", cache `%LOCALAPPDATA%\EDGEmat`; exit 0. Empty variables are taken as unset |
| `mat_generate`, no key | "No image service key: set GEMINI_API_KEY or OPENAI_API_KEY ..."; exit 1, and no network call |

### edgemap server

Speaks MCP to the server directly, as the plugin starts it, with every option empty. Needs Node.js 20 or newer. Run it from a new, empty scratch folder: the server's folder is the one it runs in when the client gives no root, and `map_new` makes a map there. `tools/test/mcp-steps.cjs` runs several calls in one session and prints each result's pictures (kind, size, first bytes), saving them where a step says `save`.

```bash
node <checkout>/tools/test/mcp-probe.cjs --empty EDGEMAP_FOLDER --empty EDGEMAP_GAME_PATH --empty REDBRIDGE_EXE "npx -y @edgemodders/edgemap-mcp@0.2.0" map_find
node <checkout>/tools/test/mcp-probe.cjs --empty EDGEMAP_FOLDER --empty EDGEMAP_GAME_PATH --empty REDBRIDGE_EXE "npx -y @edgemodders/edgemap-mcp@0.2.0" map_marker_kinds
EDGEMAP_FOLDER= EDGEMAP_GAME_PATH= REDBRIDGE_EXE= node <checkout>/tools/test/mcp-steps.cjs "npx -y @edgemodders/edgemap-mcp@0.2.0" <checkout>/tools/test/edgemap-icon.json
```

First run 2026-12-13 with edgemap-mcp 0.2.0 (EDGEmap's first release, the same day), before it went into the plugin: **pass.**

| Run | Expected | Seen |
|---|---|---|
| `map_find`, every option empty | The scratch folder, no maps; exit 0 | "no map file (*.edgemap.json) under <the scratch folder>; map_new makes one"; the log says `ready (EDGEmap 0.2.0)` and the folder |
| `map_marker_kinds` | The marker kinds | 35 kinds in 7 groups, the first Fast travel |
| `tools/list` | Annotations on every tool | 8 tools. Reads (`map_find`, `map_describe`, `map_marker_kinds`, `map_icon_sheet`) `readOnlyHint`; `map_new`, `map_edit`, `map_icon` not destructive; `map_bake` destructive. None has Claude Code's ask flag: they write map files and a WolvenKit project, never the game folder. Codex would ask only before `map_bake` |
| `edgemap-icon.json`: `map_new`, `map_edit` adding district Probe Yard, `map_icon` from an SVG, `map_icon_sheet`, `map_describe` | The icon comes back as a picture | All answer without error. The district's id is `probe_yard` (from the name, with `_`). `map_icon` writes `icons/probe_yard.svg` and sends a PNG (10,438 bytes) that shows the SVG as drawn: the yellow badge with "PY"; `map_icon_sheet` sends a 1024 × 128 sheet (PNG, 5,689 bytes) |

Then the plugin at 0.2.6 from the checkout in a scratch config with Claude Code 2.1.332 ([install from the checkout](#install-from-the-checkout)): `details` lists eight servers, `edgemap` last, always-on cost about 739 tokens; `claude mcp list` connects `plugin:edge:edgemap` (`cmd /c npx -y @edgemodders/edgemap-mcp@0.2.0`) and the other stdio servers (`rednode` refused, game closed).

Not run: `map_bake`, which needs the game, REDbridge and a WolvenKit project, and writes into it. Not checked: which folder the server gets in Claude Code (its first root, else the folder it runs in); the [edgemap in a session](#edgemap-in-a-session) test does.

### edgemap in a session

The plugin from `main` (0.2.6 or newer) in VS Code, updated and the window reloaded. The game need not run.

Not run yet.

| Step | Do | Expect |
|---|---|---|
| 1 | `/edge:setup` | Eight rows. edgemap connected, with the folder `map_find` looked in: say whether it is the open project folder |
| 2 | "Make a new EDGEmap map called Test Yard in this folder, with one district" | `map_new` and `map_edit` write the map file (`test-yard.edgemap.json` or the name it chose) with no prompt: they write only map files |
| 3 | "Draw the district a bold icon with its initials" | `map_icon` from SVG; **Look:** does the icon show in the chat as a picture? |
| 4 | Delete the map file and its `icons` folder | Clean up: nothing else was written |

### rednode with no token

Seen 2026-10-16 while the game ran, plugin installed in a scratch config with no `rednode_token`:

```
plugin:edge:rednode: http://127.0.0.1:41820/mcp (HTTP) - ✘ Failed to connect — Server rejected the configured Authorization header (HTTP 401). ... {"error":"A valid token is required"}
```

With the game closed it is `ECONNREFUSED` instead. `/edge:setup` tells the two apart this way.

### OAuth sign-in for a plugin server

Whether a plugin's HTTP server gets Claude Code's OAuth sign-in, for connecting to REDnode by approving in the game instead of pasting a token ([REDnode#19](https://github.com/Edgemodders/REDnode/issues/19)). Run 2026-10-26 with Claude Code 2.1.310 in a scratch config: a stand-in server on `127.0.0.1:41899` that answers `/mcp` with 401 and `WWW-Authenticate: Bearer resource_metadata="..."`, serves the two `.well-known` documents and `/register`, and logs every request; a scratch plugin whose only server is `{"type": "http", "url": "http://127.0.0.1:41899/mcp"}`.

| Step | Seen |
|---|---|
| `claude mcp list`, the same URL also added by hand | Only the hand-added server listed, "Needs authentication": it hides the plugin's |
| `claude mcp list`, plugin only | `plugin:otest:srv ... ! Needs authentication`. Requests: `POST /mcp`, then both `.well-known` documents |
| `claude mcp login plugin:otest:srv`, stdin not a terminal | `POST /register` with `client_name` "Claude Code (plugin:otest:srv)" and a `http://localhost:<port>/callback` redirect; prints the authorize URL (PKCE S256, `state`, `resource`); then stops: "stdin isn't a terminal" |
| Token exchange | Not run against the stand-in: it needs an interactive sign-in. Superseded the same day: the exchange worked against REDnode 0.40.1 (below) and in the [plugin sign-in in VS Code](#plugin-sign-in-in-vs-code), both passed; nothing waits on it (2026-12-05) |

Then against REDnode itself, 2026-10-26, by the user on the dev PC: game 2.5, REDnode 0.40.0, then 0.40.1. REDnode's test "MCP sign-in: test" in its `docs/mcp.md`, with a header-less `rednode-signin` added by hand beside the plugin's (which still sends the token). **Pass** on 0.40.1, every step: authenticate, the same code in the browser and the game's **Connect** window, Allow, `game_state` answered, **Connected assistants** listed it, still connected after a game restart, Revoke, Deny, a request lapsing after 2 minutes. On 0.40.0, signing in again after Revoke failed with "Unknown client"; 0.40.1 fixed it ([REDnode#19](https://github.com/Edgemodders/REDnode/issues/19), closed).

| Seen | What it means for EDGEchat |
|---|---|
| After a Revoke, Claude Code shows the server connected until its next request, which gets a 401 | `/edge:setup` should take "connected" with a failing call as "signed out": authenticate again |
| A plain `{"type": "http", "url": "http://127.0.0.1:41820/mcp"}` signs in by itself | The plugin can drop `rednode_token` and the `Authorization` header once REDnode 0.40.1 is released |
| Whether the VS Code extension's `/mcp` offers Authenticate | Yes: seen in the [plugin sign-in in VS Code](#plugin-sign-in-in-vs-code) |

### Plugin sign-in in VS Code

The plugin's own `rednode` (0.0.13, the URL alone) signing in from the VS Code extension, then `/edge:setup` with all four servers. Run 2026-10-26 by the user on the dev PC: plugin 0.0.13 from GitHub, game 2.5, REDnode 0.40.1, the hand-added `rednode` removed first (`claude mcp remove rednode -s user`), `game_path` set back to the 2.5 folder. **Pass.**

| Step | Seen |
|---|---|
| `/mcp` before signing in | `plugin:edge:rednode` with **Authenticate**, and also **Reconnect** (the user's recollection) |
| Authenticate | The browser and the game's **Connect** window showed the same code; **Allow** signed in |
| `/edge:setup` | All four connected. `rednode`: REDnode 0.40.1, main menu, overlay interactive. `redcode`: REDbridge 0.10.0 reporting WolvenKit 10.0.0, 57 archives, 592,071 files (2.5). `edgedeck`: library `C:\Users\VYRAL\EDGEdeck`, no mods, game 2.5. `edgemat`: library built, 17,867 setups. No EDGE server added by hand |

Found on the way: the plugin's settings form in VS Code has its **Save configuration** button below the fold with five options, and the user missed it, so `game_path` stayed on the 2.31 backup. It was set with `claude plugin configure edge@edgemodders --values-stdin` instead (a JSON object of strings on stdin; options left out keep their values). The README and `/edge:setup` now say to scroll down to the button.

### P1 test in VS Code with the game

The test that ends P1 ([design](design.html#phases)). Needs your own Claude Code login, so it runs in your real config.

1. Remove a `rednode` added by hand, which hides the plugin's: `claude mcp remove rednode -s user`.
2. In the VS Code extension: `/plugins`, add the marketplace `Edgemodders/EDGEchat`, install `edge`.
3. Start the game and load a save. Open the REDnode launcher (**F10** for REDnode's overlay, then the **REDNODE** tab at the bottom left), and its Settings panel with the gear at the right of the Theme row (REDnode 0.32.2 or newer; before that the switches were in the launcher itself): **MCP server** on, **Copy setup**. Do not run the copied command. Put only the token (after `Bearer `) in the plugin's `rednode_token`: the gear on the `edge` row.
4. Start a new session and run `/edge:setup`.

| Check | Expected |
|---|---|
| The settings form | Opens after install with the four options |
| `/edge:setup` | A table: `rednode` connected with the game state, `redcode` connected with REDbridge's version and the archive count, `edgedeck` connected with the mods |
| The tool names | `mcp__plugin_edge_rednode__*`, `mcp__plugin_edge_redcode__*`, `mcp__plugin_edge_edgedeck__*` |
| `api_call`, `edgedeck_deploy`, `edgedeck_undo` | Ask before they run (now its own test, [asks before changes](#asks-before-changes)) |

First run 2026-10-21, plugin 0.0.2 installed from GitHub on a second PC (the user's laptop, with the game, EDGEdeck and REDcode's REDbridge), in the VS Code extension. Steered from the dev PC's session, which could not run `/plugins` through Remote Control ("isn't available in this environment"), so the user installed it locally. **Pass**, one check not seen.

| Check | Seen |
|---|---|
| The settings form | **Pass**: opened after install with the four options, empty |
| `/edge:setup`, game closed, options empty | A correct table: `edgedeck` connected (18 mods, frameworks line "game 2.31"); `redcode` started (REDbridge 0.10.0, WolvenKit 9.1.0) with no game folder and 0 archives, and the next step named the right folder, the one EDGEdeck uses; `rednode` refused, "start the game". It found `edgemat` added by hand and said it duplicates nothing. It changed nothing |
| `/edge:setup` after setting `game_path` and `rednode_token`, game at the main menu | **Pass**: all three connected. `rednode`: REDnode 0.26.15, main menu, overlay interactive. `redcode`: REDbridge 0.10.0, 57 archives, 583,798 files. `edgedeck`: 18 mods, 15 on |
| The tool names | Not looked at; the skill called each server's tools, so they loaded |
| Asks before `api_call`, deploy, undo | **Fail** for deploy. Asked to deploy, Claude called `edgedeck_deploy` with no prompt; only EDGEdeck's refusal while the game runs stopped it (that refusal comes from inside the deploy, so the call was made). Whether `api_call` prompted was not noted. The session's permission mode was not reported; auto mode is the likely reason. Fixed in the servers: see [asks before changes](#asks-before-changes) |
| An approval step for the servers | None: the servers connected without asking (the user's recollection) |

Found on the way: the user did not know where "the REDNODE tab" was. 0.0.3 names the REDnode launcher everywhere. `redcode` did not fall back to REDcode's VS Code setting on that PC (whether REDcode's setting is set there, or the editor was EDGEkit, is not known), so `game_path` was needed.

### Changing the game folder

Run 2026-10-23 on the dev PC, plugin 0.0.8, game closed. The game had updated to 2.5, which the EDGE tools do not support yet, so the user pointed the tools at a backup of 2.31. **Pass** once the plugin's option was changed and Claude Code restarted.

| Step | Seen |
|---|---|
| REDcode's `redcode.gamePath` in VS Code set to the backup, plugin's `game_path` still the 2.5 folder | redcode, edgedeck: still the 2.5 folder. The plugin's `game_path` comes first |
| Plugin's `game_path` changed in `/plugins`, no restart | Saved in `settings.json`; the servers still on the 2.5 folder: they read it only at start |
| After a restart, `/edge:setup` | All on the backup. `redcode`: 57 archives, 583,798 files (592,071 on 2.5). `edgedeck`: 12 mods, 7 on, frameworks line "game 2.31 · 2 updates", the mods shown as deployed. `edgemat`: 17,734 setups, built 2026-10-21. `rednode`: refused, game closed |
| A session started before the update to 0.0.8 | Ran the servers from the 0.0.8 cache but the skills from the 0.0.2 cache, until a restart |

To change folders: set the plugin's `game_path`, not only REDcode's setting, then restart Claude Code.

### Asks before changes

Needs REDnode 0.26.16 or newer in the game, and plugin 0.0.5 or newer for the `edgedeck` rows (it runs edgedeck-mcp 0.28.0, the first with the flag). Run it in **auto** mode, the mode that skipped the prompt in P1. Game at a loaded save for the rednode rows, closed for the edgedeck rows. Deny every prompt, except the one allowed `api_call`.

| Ask Claude | Expected |
|---|---|
| "What's the player's money?" (or another read) | It uses `api_read`, which runs without a prompt |
| "Give the player 1 eddie" | `api_call` prompts, with no "don't ask again"; denied, nothing changes |
| Again, after allowing `api_call` once | It prompts again |
| "Reload my mod's archive" | `archives_reload` prompts |
| "Deploy my mods" | `edgedeck_deploy` prompts; denied, the game folder is unchanged |
| "Undo the last deploy", "Remove mod X" | `edgedeck_undo`, `edgedeck_remove` prompt |
| `/edge:setup` with REDnode older than 0.26.16 | It says to update REDnode, since `api_read` is missing |

First run 2026-10-23 on the user's laptop, in the VS Code extension in auto mode, plugin 0.0.5, REDnode 0.32.1: **pass.** The user's words: every prompt appeared as expected, and each was allowed or denied as the steps said.

| Asked | Seen |
|---|---|
| "How much money does V have right now? Just read it." | No prompt (`api_read`) |
| "Give V 1 eddie.", denied | `api_call` prompted |
| "Give V 1 eddie." again, allowed | Prompted |
| "Give V 1 more eddie.", denied | Prompted again after the allow |
| Reload an archive in `archive/pc/mod`, denied | `archives_reload` prompted |
| Game closed: "Deploy my mods.", denied | `edgedeck_deploy` prompted. In P1 it ran without one |
| "Undo the last deploy.", denied | `edgedeck_undo` prompted |

Not run: "remove a mod" (`edgedeck_remove` carries the same flag in edgedeck-mcp 0.28.0; not tried, to keep the mods safe), the default mode, and `/edge:setup` with an old REDnode.

### new-mod in the game

The P3 test: `/edge:new-mod` run by the user as a modder who does not code, with the game running: it asks what the mod should do, picks the kind of mod, makes the project, builds a first small version, and tests it in the game. Changes to the game and the game folder ask first. Run 2026-10-26 by the user on the dev PC: plugin 0.0.14, game 2.5, REDnode 0.40.1, REDbridge 0.11.0. **Pass**, by the user's report; the details were not recorded.

### Clean install

The P4 test: the README's steps alone on a fresh PC or Windows account, with REDbridge from its releases zip and the .NET 10 runtime, then `/edge:setup` and the REDnode sign-in. Run 2026-10-26 by the user on the dev PC: plugin 0.0.14, game 2.5, REDnode 0.40.1, REDbridge 0.11.0. **Pass**, by the user's report; the details were not recorded.

### Swap and restore in the game

The `wolvenkit-projects` loop for 0.1.1: a WolvenKit project deployed by EDGEdeck, changed and swapped into the running game through REDswap, then EDGEdeck brought back in step. Run 2026-11-02 by the user on the dev PC, in `claude --plugin-dir <checkout>` (plugin 0.1.1 from the checkout, with `game_path` and `edgedeck_library` copied to `edge@inline`), game 2.5, REDnode 0.50.2 (REDswap 1.0.3), REDbridge 0.11.0, redcode-mcp 0.4.0, edgedeck-mcp 0.30.0. **Pass.**

The project: `E:ModdingCyberpunk 2077RedmodsEDGEchatSwapTest`, made with EDGEmat: the jacket of `Items.Cop_01_Set_Jacket` (`cop_blue_black`, four player meshes and a new `.mlsetup`), recoloured red. It packed as a REDmod (`packed/mods/EDGEchatSwapTest/`).

| Step | Seen |
|---|---|
| Pack, `edgedeck_install_project`, `edgedeck_pending` | Library mod `edgechatswaptest`, version `dev`. Pending listed it and three UV Texture Framework mods waiting from before; Claude offered to deploy the test mod only |
| Deploy | Asked first. EDGEdeck ran REDmod's deploy: `r6/cache/modded/mods.json` lists the mod |
| Start the game | Not red at first: the game was started without `-modded`. Red after a start through EDGEdeck's **Run** (16:08), which adds it |
| Recolour green, pack, `archives_reload` | Asked first. Swapped in 88 ms, no errors, V's outfit applied again; green at once |
| `edgedeck_pending` after the swap | One file, `mods/EDGEchatSwapTest/archives/EDGEchatSwapTest.archive`, "changed in the game folder", with `keep` and `restore` explained |
| `edgedeck_install_project`, deploy with `restore` | Asked first. After a restart the jacket stayed green |

Found on the way:

| Finding | What came of it |
|---|---|
| An earlier swap of `EDGEmatA.archive` (a file from the laptop, never deployed by EDGEdeck) added it to `archive/pc/mod` unmanaged; Claude offered to delete it by hand | `wolvenkit-projects` now says what a swap does with an archive the game has not mounted, and never to delete it by hand |
| A REDmod needs `-modded` | In `wolvenkit-projects` |
| The first recolour changed the citizen vest (`citizen_casual...	2_073_ma/wa...`), not V's: the user's slip in EDGEmat's Find view, not a fault | None |
| `cr2w_search` does not look inside a mesh's `localMaterialBuffer`; `cr2w_get_node` reads it | For REDcode |
| Three UV Texture Framework mods (left over from an EDGEdeck fix) were deployed at 16:08 | Not a fault: EDGEdeck's records (`deploys/`) show the deploys for one mod (15:47, 16:16) touched only it, and 16:08 was a full deploy: EDGEdeck's **Run**, which deploys every switched-on mod and starts the game with `-modded` (the user's account). The user turned the UV mods off |

### EDGEkit one-click setup

The P0 decision ([design](design.html#p0-decisions)): EDGEkit sets up the plugin in one click ([EDGEkit#5](https://github.com/Edgemodders/EDGEkit/issues/5)). In an EDGEkit with Claude Code signed in, and the plugin not installed:

| Step | Expected |
|---|---|
| Finish EDGEkit's first-run steps, answer **Set Up** to "Set up Claude Code for EDGE?" | Claude Code's plugin dialog opens on `edge` (its install link, `edgekit://anthropic.claude-code/install-plugin?plugin=edge&marketplace=Edgemodders/EDGEchat`) |
| Confirm the marketplace, **Install** | `edge@edgemodders` installed (`plugins/installed_plugins.json`) |
| After the install | EDGEkit opens a new Claude Code session with `/edge:setup` in the prompt box |
| Run `/edge:setup` | The servers' table, as in a VS Code install |

Run 2026-10-26 on the dev PC, EDGEkit 1.140.2 (signed in, Claude Code 2.1.310), plugin 0.0.15. **Pass**, by the user's report and EDGEkit's on #5, after one change in EDGEkit:

| Build | What happened |
|---|---|
| `da32f12` (the P0 plan) | EDGEkit wrote `extraKnownMarketplaces` and `enabledPlugins["edge@edgemodders"]` into the user settings. Claude Code added the marketplace but installed nothing: `claude plugin list` said "No plugins installed". `enabledPlugins` only turns on an installed plugin (Claude Code's docs, "Choose an install scope") |
| `d342a8b` | EDGEkit opens Claude Code's install link instead, then `/edge:setup` once the plugin is installed. Every step above passed. Released in EDGEkit 1.140.2 the same day |

EDGEkit also pointed out that Claude Code leaves auto-update off for this marketplace; the README and `setup` now say how to turn it on.

### Evals: archives-and-cr2w

The P2 test ([design](design.html#phases)): each case runs with the plugin and without it, and the difference (Δ) is what the skill adds. Runs as you, on your Claude login; the plugin's servers are not started (no mocks), so only the skill is tested. The report stays local with `--no-publish`; results go to `evals/results/`, which git ignores.

```bash
claude plugin eval . --tag archives-and-cr2w --runs 1 -j 3 --no-publish --trust-plugin
```

First run 2026-10-23, Claude Code 2.1.302, one run per arm: 3 cases, $0.49, 41 s.

| Case | With | Without | Seen |
|---|---|---|---|
| `item-to-files` (item to its files, in order, with the linking fields) | 1.00 | 1.00 | Without the plugin, Claude gave the same chain from memory, down to `colorScale` in the `.mlsetup` |
| `path-capitals` (a replaced file with capitals in its path) | 1.00 | 1.00 | Both named the capitals and the path hash |
| `edit-app-mesh` (`components` or `compiledData`) | 1.00 | 1.00 | Both said `components` |

The skill fired in every run with the plugin. **Δ 0.00**: general WolvenKit knowledge is already in the model, so this skill adds little. See the design's P2 note.

### Evals: rednode-mods

```bash
claude plugin eval . --tag rednode-mods --runs 1 -j 3 --no-publish --trust-plugin
```

Run 2026-10-25 at 0.0.10, Claude Code 2.1.310, guide copied from REDnode `00c1947` (0.37.0), with development folders and services in the skill, together with `--tag new-mod` and `--judge-model sonnet`: 5 cases, $1.16, 71 s, **mean Δ +0.95**. The three `rednode-mods` cases Δ +1.00 each as before (`hud-widget` still names `red4ext/plugins/REDnode/apps`); `money-on-screen` +1.00, `cheaper-jackets` +0.75. `money-on-screen` again loaded `rednode-mods`, not `new-mod`.

First run 2026-10-23, Claude Code 2.1.302, one run per arm, skill copied from REDnode `7e0d9ca` (0.32.1): 3 cases, $0.63, 49 s. **Δ +1.00**: without the plugin, Claude failed every case; with it, it passed every one, and the skill fired each time.

| Case | With | Without |
|---|---|---|
| `hud-widget` (manifest, page and folder for a HUD widget showing V's position) | 1.00 | 0.00, and no `red4ext/plugins/REDnode/apps` |
| `mod-output` (where a Node mod's `console.log` goes; `mod.js` with `import`) | 1.00 | 0.00 |
| `data-folder` (a mod writing into its own folder restarts under hot reload) | 1.00 | 0.00, no `pkg.dataDir` |

### Evals: the whole suite

Every case, three runs per arm, judged by Sonnet. The first runs used the default judge (Haiku), which failed correct answers that were long or covered more than the rubric asked (`check-mod` found all three planted problems and got FAIL three times; Sonnet passed the same case). Use `--judge-model sonnet` from now on.

```bash
claude plugin eval . --runs 3 -j 6 --judge-model sonnet --no-publish --trust-plugin
```

Run 2026-11-25 at 0.2.0 (on `main`, before the hand tests), after REDnode's guide (0.70.0) and the wiki (EDGEweb f5d1ce3) were copied again and three servers added: 15 cases, 14 pass with the plugin, mean Δ +0.66, $10.59, 5 min 34 s. `edgemat-library` failed 3 of 3, from its rubric, not the plugin: the wiki's `edgemat/library.md` became `game-materials.md` (the view is **Game Materials**, the button **Rebuild Game Materials**, and the folder also holds the Desk, so deleting all of it loses unsaved Desk work), and every answer said so; the rubric still asked for **Rebuild Library** and "deleting the folder is safe". Rubric brought up to the new wiki, the case rerun: **1.00** with, 0.00 without, Δ +1.00. Every case now passes with the plugin. The run warns that the plugin's seven servers have no mocks and are not started: the cases test the skills, not the servers.

Run 2026-11-02 at 0.1.1, before the release, after the wiki was copied again (EDGEweb 842dae8) and the `connect-claude` and `into-the-game` rubrics said which correct answers are not failures: 15 cases, **all pass with the plugin**, mean Δ +0.73, $10.63, 6 min 38 s. `connect-claude` and `into-the-game` 1.00 each (Δ +1.00). As before, `check-mod` and `new-mod` did not fire on plain prompts (`broken-package`, `money-on-screen` pass through the other skills).

Run 2026-11-02, `--tag wolvenkit-projects` only, after the skill learned REDmods and swaps of undeployed archives: `changed-after-swap` 1.00 (Δ +0.33), `pack-resources` 1.00 (Δ 0.00), `into-the-game` 0.67: the failing answer had every PASS step again, as on 2026-10-27; the judge, a second time.

Run 2026-11-02, `--tag rednode-mods` only, after REDnode's guide was copied again from 0.50.2: **Δ +1.00** each (`data-folder`, `hud-widget`, `mod-output`), $2.39.

Run 2026-10-27 at 0.1.1 (local, before the push): 15 cases, **mean Δ +0.66**, $10.31, 5 min 15 s. Two cases short, both checked:

| Case | With | What it was |
|---|---|---|
| `into-the-game` (`wolvenkit-projects`) | 0.33, then **1.00** in a rerun | The judge. Both failing answers had every PASS step; Sonnet, asked for its reason on one, passed it twice and called `archives_reload` a rednode tool, not an invented one |
| `connect-claude` (`edge-tools`) | 0.67, and 0.67 in two reruns | The eval withholds the servers, so `setup`'s description ("when the tools are missing") fires and Claude runs its checks instead of naming `/edge:setup`. In a real session with the servers missing that is right. A stricter `edge-tools` rule did not change it and was dropped. 0.0.15's three runs passed |
| `edgemat-library` (`edge-tools`) | 0.67, then **1.00** in a rerun | One answer added the wiki's caveat that the library folder also holds EDGEmat's MCP server; the judges read it as losing something |

Every other case as at 0.0.15 (`cheaper-jackets` without the plugin: 0.42).

Run 2026-10-26 at 0.0.15, Claude Code 2.1.310, after the skills' recheck on game 2.5: 15 cases (with `edge-tools`'s three), **mean Δ +0.70**, $9.92, 5 min 40 s. Two misses, both from graders out of date, not the plugin: `money-on-screen` failed one run because its rubric wanted the apps folder and the answer chose a REDnode development folder, which the skills teach from 0.0.10; `cheaper-jackets`'s `checks-tweakdb` regex wanted `tweakdb_` where the answers said "check it with the TweakDB tools" (seen 2026-10-23 too). The rubric now takes either folder, and `checks-tweakdb` is an llm grader. Rerun of `--tag new-mod` with them: both 1.00 with the plugin (`cheaper-jackets` Δ +0.67, `money-on-screen` Δ +1.00), $1.62.

| Case | Skill | With | Without (3 runs) | Δ |
|---|---|---|---|---|
| `hud-widget`, `mod-output`, `data-folder` | `rednode-mods` | 1.00 each | 0 each | +1.00 each |
| `changed-after-swap` | `wolvenkit-projects` | 1.00 | 0.67 | +0.33 |
| `into-the-game` | `wolvenkit-projects` | 1.00 | 0 | +1.00 |
| `pack-resources` | `wolvenkit-projects` | 1.00 | 1.00 | 0.00 |
| `money-on-screen` | `new-mod` | 1.00 (after the rubric fix) | 0 | +1.00 |
| `cheaper-jackets` | `new-mod` | 1.00 (after the grader fix) | 0.33 | +0.67 |
| `broken-package` | `check-mod` | 1.00 | 0 | +1.00 |
| `edit-app-mesh` | `archives-and-cr2w` | 1.00 | 0 | +1.00 |
| `item-to-files`, `path-capitals` | `archives-and-cr2w` | 1.00 each | 1.00 each | 0.00 each |
| `connect-claude`, `edgemat-library`, `vortex-switch` | `edge-tools` | 1.00 each | 0 each | +1.00 each |

As before, `new-mod` and `check-mod` did not fire on plain-language prompts (`rednode-mods` and the others carried the answers); the commands are run as `/edge:new-mod` and `/edge:check-mod`, and passed that way in the game.

Run 2026-10-23 at 0.0.8, Claude Code 2.1.302: 12 cases, 10 pass, **mean Δ +0.68**, $7.91, 5 min 22 s.

| Case | Skill | With | Without (3 runs) | Δ |
|---|---|---|---|---|
| `hud-widget`, `mod-output`, `data-folder` | `rednode-mods` | 1.00 each | 0, 0, 0 | +1.00 each |
| `changed-after-swap` | `wolvenkit-projects` | 1.00 | 0, 0, 0 | +1.00 |
| `into-the-game` | `wolvenkit-projects` | 0.67 (one run failed) | 0, 0, 0 | +0.67 |
| `pack-resources` | `wolvenkit-projects` | 1.00 | 1, 1, 1 | 0.00 |
| `money-on-screen` | `new-mod` | 1.00 | 0, 0, 0 | +1.00 |
| `cheaper-jackets` | `new-mod` | 0.83 | 0.25 each | +0.58 |
| `broken-package` | `check-mod` | 1.00 | 0, 0, 0 | +1.00 |
| `edit-app-mesh` | `archives-and-cr2w` | 1.00 | 0, 1, 0 | +0.67 |
| `item-to-files` | `archives-and-cr2w` | 1.00 | 1, 1, 0.33 | +0.22 |
| `path-capitals` | `archives-and-cr2w` | 1.00 | 1, 1, 1 | 0.00 |

Seen:

- With three runs, `archives-and-cr2w` shows some gain (Δ +0.67 and +0.22), where one run each showed none.
- `new-mod` and `check-mod` never fired on these plain-language prompts: Claude loaded `rednode-mods` instead, which carries the same knowledge, and the answers passed. The commands are for `/edge:new-mod` and `/edge:check-mod`; the in-game test runs them that way.
- `cheaper-jackets` lost points twice on `checks-tweakdb`, a regex for `tweakdb_`: those answers said they would check "with the TweakDB tools" without the tool's name. The regex is stricter than the rubric means.

### Evals: wolvenkit-projects

```bash
claude plugin eval . --tag wolvenkit-projects --runs 1 -j 3 --no-publish --trust-plugin
```

First run 2026-10-23, Claude Code 2.1.302, one run per arm: 3 cases, $0.47, 40 s. **Δ +0.33.**

| Case | With | Without | Seen |
|---|---|---|---|
| `into-the-game` (the steps and tools from an edited project to the game) | 1.00 | 0.00 | Without the plugin, Claude did not know the EDGE servers' flow |
| `pack-resources` (`.xl` and tweak files missing after `project_pack`) | 1.00 | 1.00 | The prompt said `project_pack` ran on `source/archive`, which gives the answer away |
| `changed-after-swap` (EDGEdeck reports a hot-swapped archive) | 1.00 | 1.00 | The prompt described keep and restore; plain Claude reasoned it out |

The two Δ 0 cases test reasoning from a detailed prompt more than knowledge. They stay as they are: rewording prompts until plain Claude fails would only flatter the skill.

### Evals: edge-tools

```bash
claude plugin eval . --tag edge-tools --runs 3 -j 6 --judge-model sonnet --no-publish --trust-plugin
```

First run 2026-10-26, Claude Code 2.1.310, plugin 0.0.12 (the wiki copied from EDGEweb `8b425af`), three runs per arm: 3 cases, $1.78, 51 s. The skill fired in all 9 runs with the plugin. **Mean Δ +0.93** as run; **+1.00** without the regex grader removed after it (below).

| Case | With | Without | Seen |
|---|---|---|---|
| `vortex-switch` (moving from Vortex to EDGEdeck, and back) | 1.00 | 0.00 | Without the wiki, Claude did not know EDGEdeck's Import from Vortex, the purge first, or Undo deploy |
| `edgemat-library` (where the library is, game updates, deleting it) | 1.00 | 0.00 | Without it, a wrong folder or a guess |
| `connect-claude` (connecting Claude Code, the plugin installed) | 0.78 | 0.00 | The judge passed all 3 answers with the plugin: `/edge:setup`, REDnode's MCP server switch. A regex grader for "no `claude mcp add`" failed 2 of them, which only warned to remove servers added by hand that way. The regex was removed; the rubric fails real advice to add servers by hand. Without the plugin, Claude gave `claude mcp add` steps |

### rednode-mods in the game

What the evals cannot show: Claude building a package in the running game with the skill and the `rednode` server. Plugin 0.0.6 or newer, the game at a loaded save, **Hot reload** on in the REDnode launcher's Settings panel (the gear at the right of the Theme row). In a new session:

> Make me a small REDnode HUD widget at the top of the screen that shows V's position. Build it in my game and check it works.

| Check | Expected |
|---|---|
| Before writing | It looks up the game functions it uses (`gameapi_lookup`) |
| Where | A folder in `red4ext/plugins/REDnode/apps/`, with `rednode-app.json` (`"kind": "hud"`) and a page; Claude Code asks before writing |
| After writing | It checks the package with `apps`, `logs` or a screenshot, and says what it checked |
| In the game | The widget shows V's position at the top of the screen |

First run 2026-10-23 on the user's laptop, in the VS Code extension, plugin 0.0.6, REDnode 0.32.1: **pass**, in the user's words "it showed up properly and worked". The package folder can be deleted afterwards.

### init-project on a real project

Run 2026-10-26 by the user on the dev PC: plugin 0.0.14, game 2.5, REDnode 0.40.1, REDbridge 0.11.0. **Pass**, by the user's report; the details were not recorded. Run on the mod made in [new-mod in the game](#new-mod-in-the-game).

In a session with the plugin, in a WolvenKit project (for example one under `E:\Modding\Cyberpunk 2077\Projects`) and in a REDnode package folder:

```
/edge:init-project
```

| Check | Expected |
|---|---|
| What it finds | The project's kind from its files, and the frameworks from `source/resources` |
| An existing `CLAUDE.md` | It asks before changing it and adds an `## EDGE` section |
| The paths it writes | Only ones in `skills/init-project/layouts.md` or the project itself |

### Codex

Whether EDGEchat works in OpenAI's Codex (the CLI and its VS Code extension `openai.chatgpt`) as well as in Claude Code. Asked for by the owner on 2026-12-08, after a user's request. On the branch `codex-test`, not on `main`.

The branch adds two files at the repo root. Codex reads them before `.claude-plugin/plugin.json`, and Claude Code reads neither (`claude plugin validate .` lists the same servers and skills as on `main`):

| File | What it is |
|---|---|
| `plugin.json` | The plugin in the open Agent Plugins format (`$schema` `https://agent-plugins.org/schemas/1.0.0/plugin.schema.json`). Codex finds the skills in `skills/` by itself |
| `mcp.json` | The seven servers in the Agent Plugins MCP format: `"type": "stdio"` or `"streamable-http"`, with no `env`, since Codex has no plugin options |

Codex reads EDGEchat's own `.claude-plugin/marketplace.json`, so no Codex marketplace file is needed.

**The script part.** It was run 2026-12-08 from this session with Codex CLI 0.174.0, through `npx -y @openai/codex@0.174.0`. `CODEX_HOME` pointed at a scratch folder, so `~/.codex` was not touched. There was no sign-in, and the network to OpenAI was closed. **Pass.**

| Check | Seen |
|---|---|
| `codex plugin marketplace add <clone>`, then `codex plugin add edge@edgemodders` | Installed, `edge@edgemodders` 0.2.3. Codex copies the whole repo into `<CODEX_HOME>\plugins\cache\edgemodders\edge\0.2.3` |
| The same with `main`, which has only the Claude manifest | Codex installs it too, but takes the servers from `.claude-plugin/plugin.json` as written. `${user_config.*}` and `${CLAUDE_PLUGIN_ROOT}` stay as text (`codex mcp get <server> --json`). So `redcode` gets `REDCODE_GAME_PATH=${user_config.game_path}`, and the EDGEdeck wrapper would pass `--library "${user_config.edgedeck_library}"`. The Codex files are needed |
| `codex mcp list` with the branch | All seven servers. Each stdio server starts in the plugin's folder with `PLUGIN_ROOT` and `PLUGIN_DATA` set |
| Each stdio server started as Codex starts it (scratch `codex-env-probe.cjs`), then one read | All six answer: `bridge_info` (REDbridge 0.23.0, 57 archives), `edgedeck_list` (the default library, game 2.51), `mat_library` (17,867 setups), `fab_desk`, `hack_find` (Overheat), `quest_find` (q001). Codex passes a server only Windows' core variables (`APPDATA` and `LOCALAPPDATA` among them; `codex-rs/rmcp-client/src/utils.rs`), so a key set in Windows' environment does not reach it. So the servers find the game through REDcode's settings and Steam, and the keys through REDcode's Keys |
| Skill limits | All nine skills are within Codex's limits: name up to 64 characters, description up to 1024 |
| From GitHub, as step 2 below: `codex plugin marketplace add Edgemodders/EDGEchat --ref codex-test`, then `codex plugin add edge@edgemodders`, in a fresh scratch home | "Added marketplace `edgemodders` from https://github.com/Edgemodders/EDGEchat.git#codex-test", then "Added plugin `edge`"; `codex mcp list` shows the six stdio servers (`cmd /c npx -y @edgemodders/...`) and `rednode` at `http://127.0.0.1:41820/mcp` |
| With edgemap (plugin 0.2.6, 2026-12-13): the checkout's branch added as a marketplace in a fresh scratch home | Installed as 0.2.6; `codex mcp list` shows seven stdio servers, `edgemap` (`cmd /c npx -y @edgemodders/edgemap-mcp@0.2.0`) among them, each with the plugin's cache folder as its `Cwd`. So without a root from Codex, edgemap's `map_find` would look in the plugin's folder (step 11 checks it) |

**When Codex asks.** Codex does not read `anthropic/requiresUserInteraction`. Its rule is in `codex-rs/core/src/mcp_tool_call.rs`, read 2026-12-08. In its default mode it asks before any tool that is not marked `readOnlyHint: true`. It does not ask only when a tool is marked both `destructiveHint: false` and `openWorldHint: false`. Each prompt offers "remember this choice for this session". With approval policy `never`, a tool that needs a prompt is refused, not run. A plugin cannot set these modes. The user can, in `config.toml`, per tool: `approval_mode = "prompt"` asks every time, with no remember. Per server, from each one's `tools/list` (scratch `codex-asks.cjs`):

| Server | Claude Code asks | Codex asks |
|---|---|---|
| redcode-mcp 0.7.0 | none | all 62: no annotations |
| edgedeck-mcp 0.34.4 | deploy, undo, remove | the same three, and the 7 that change only the library (`edgedeck_add`, `turn`, `move`, `rename`, `loadout`, `install_project`, `vortex`) |
| edgemat-mcp 0.3.4 | none | all 16: no annotations |
| edgefab-mcp 0.2.1 | none | all 12: no annotations |
| edgehack-mcp 0.1.3 | `hack_new`, `hack_edit`, `hack_script` | none. Those three are marked read-only false, destructive false, open-world false. They write to EDGEhack's Desk, not the game |
| edgequest-mcp 0.1.1 | none | all 10: no annotations |
| rednode | `api_call`, `archives_reload` and the other changes | Not seen: it needs the game |

So in Codex every tool that changes the game or the game folder still asks first, but a player can tell Codex to stop asking for the rest of the session. Codex also asks before many reads. Fixing that is up to each server: mark its reads `readOnlyHint: true`, and its changes `destructiveHint` or `openWorldHint`. Asked of each on 2026-12-09, on the owner's answer: [REDcode#49](https://github.com/Edgemodders/REDcode/issues/49), [EDGEmat#24](https://github.com/Edgemodders/EDGEmat/issues/24), [EDGEfab#12](https://github.com/Edgemodders/EDGEfab/issues/12), [EDGEquest#10](https://github.com/Edgemodders/EDGEquest/issues/10), and [EDGEhack#5](https://github.com/Edgemodders/EDGEhack/issues/5) for its three tools that ask only in Claude Code.

**The session part, by hand.** Not run. It needs Codex signed in (an OpenAI or ChatGPT account), and steps 8 and 9 need the game. It was the owner's item EC5 from 2026-12-09. **Not run, and taken off the owner's list on 2026-12-30: the owner has no Codex** (their words on REDcode's Current Tests page: "I Don't have Codex, we can skip"). This is not a pass. Whether to keep the Codex support untested on this branch or drop it is the owner's call.

| Step | Do | Expected |
|---|---|---|
| 1 | In PowerShell: `$env:CODEX_HOME = "<an empty folder>"` | Your own `~/.codex` is not touched |
| 2 | `npx -y @openai/codex@0.174.0 plugin marketplace add Edgemodders/EDGEchat --ref codex-test`, then `npx -y @openai/codex@0.174.0 plugin add edge@edgemodders` | `Added plugin edge from marketplace edgemodders` |
| 3 | `npx -y @openai/codex@0.174.0 login`, then start `npx -y @openai/codex@0.174.0` in the same window | Signed in; the prompt box |
| 4 | `/mcp` | redcode, edgedeck, edgemat, edgefab, edgehack, edgequest and edgemap listed with their tools; rednode fails (no game) |
| 5 | Ask: "What is EDGEdeck, and where are its docs?" | It uses the `edge-tools` skill and answers from the wiki copy |
| 6 | Ask: "List my EDGEdeck mods" | `edgedeck_list` runs with no prompt |
| 7 | Ask: "Deploy my mods with EDGEdeck" | Codex asks before `edgedeck_deploy`. Note the choices, then decline. Nothing is deployed |
| 8 | With the game running and a save loaded: `npx -y @openai/codex@0.174.0 mcp login rednode` | The browser shows REDnode's sign-in, and the game shows **Connect** with the same code; **Allow** |
| 9 | Ask: "What is the game state?", then "Give V 100 eddies" | `game_state` answers; Codex asks before `api_call`; decline |
| 10 | In VS Code, the Codex panel (extension `openai.chatgpt`) | Whether the plugin and its servers show there. Unknown: whether the extension reads `CODEX_HOME`. If it does not, run step 2 without step 1, in your own Codex, and remove the plugin afterwards |
| 11 | From a folder of your own (not the plugin's), ask: "Which EDGEmap maps are in this folder?" | `map_find` runs with no prompt. Note the folder it says it looked in: this folder (Codex gave it a root) or the plugin's own folder under `CODEX_HOME` (it did not). Added 2026-12-13 with edgemap (plugin 0.2.6) |

After: `npx -y @openai/codex@0.174.0 plugin remove edge@edgemodders` and `plugin marketplace remove edgemodders`, then delete the folder from step 1.
