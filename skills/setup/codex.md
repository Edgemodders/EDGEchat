# The setup check in OpenAI's Codex

EDGEchat also installs in Codex (the Codex CLI and its VS Code extension). Codex runs the same servers and skills, but its commands, settings and prompts differ from Claude Code's. Where a step in [SKILL.md](SKILL.md) names `/mcp`, `/plugins`, `claude mcp ...` or the plugin's options, use this page instead. The rest (which tool to call, what its answer means) is the same.

Checked with Codex CLI 0.174.0 on 2026-12-08, without a signed-in session. A row marked "not checked" was not seen yet.

## Commands

| In Claude Code | In Codex |
|---|---|
| `/mcp`, `claude mcp list` | `codex mcp list` in a terminal lists each server and how it starts. `codex mcp get <server> --json` gives one server in full. `/mcp` inside Codex: not checked |
| `claude mcp add`, `claude mcp remove <server> -s <scope>` | `codex mcp add`, `codex mcp remove <server>` |
| REDnode's sign-in from `/mcp`, **Authenticate** | `codex mcp login rednode` in a terminal, with the game running and a save loaded. The browser and the game's **Connect** window should show the same code; then **F10** and **Allow**. Not checked in Codex yet |
| `/edge:setup` and the other `/edge:` commands | Ask in words: "check the EDGE setup", "continue my REDagent chat". How Codex names a plugin's skills: not checked |

A server added by hand with `codex mcp add` under the same name as one of the plugin's: whether Codex keeps both, or which one wins, is not checked. Suggest removing the hand-added copy, as in step 1 of SKILL.md.

## Settings

Codex has no settings form for plugins: `game_path`, `redbridge_exe`, `edgedeck_library` and the key options do not exist there. Codex also passes a server only Windows' core variables (`PATH`, `APPDATA`, `LOCALAPPDATA`, `USERPROFILE` and the like), so a key or a folder set as a Windows variable does not reach the servers either. Each server finds what it needs by itself:

| Server | Where it looks in Codex |
|---|---|
| `redcode`, `edgemat`, `edgehack`, `edgequest` | The game folder and REDbridge from VS Code's settings (`%APPDATA%\Code\User`): REDcode's `redcode.gamePath` and `redcode.bridgePath`, or the tool's own extension's, as SKILL.md says for each; then the usual install places. On 2026-12-08 all four found the game and REDbridge this way with nothing set |
| `edgedeck` | Always the default library, the `EDGEdeck` folder in the user's folder. A library elsewhere cannot be chosen from the plugin in Codex yet ([EDGEdeck#20](https://github.com/Edgemodders/EDGEdeck/issues/20) asks edgedeck-mcp to read EDGEdeck's **Library Path** setting). The game: the folder the library remembers, then Steam, GOG or Epic |
| `edgemap` | Nothing to set for reading and changing maps and drawing icons. Its folder is the first root Codex gives it, else the folder Codex starts it in, which is the plugin's own folder: whether Codex gives a root is not checked, so name the folder of the user's maps or project in each call (every tool takes a full path). For `map_bake`, the game and REDbridge as for redcode: EDGEmap's, REDcode's or EDGEdeck's VS Code settings, then the usual install places |
| `edgemat`, `edgefab` | Keys from REDcode's Keys (VS Code, REDcode's Keys view, **Set Key**), the store every EDGE tool shares |
| `rednode` | Nothing to set: the game's address, `http://127.0.0.1:41820/mcp` |

So in Codex, the fix for "no game folder", "no REDbridge" or "no key" is REDcode's settings or REDcode's Keys in VS Code. Never ask the user to paste a key into the chat.

## When Codex asks

Codex does not read the flag that makes Claude Code ask before every call (SKILL.md, Safety). It decides from each tool's MCP annotations. It runs a tool without asking when the tool is marked read-only, or marked both not destructive and not open-world. It asks before everything else, and each prompt offers to remember the answer for the rest of the session. With the plugin's servers as of 2026-12-08:

| Server | Codex asks before |
|---|---|
| `edgedeck` | `edgedeck_deploy`, `edgedeck_undo`, `edgedeck_remove`, and the tools that change only the library (`edgedeck_add`, `turn`, `move`, `rename`, `loadout`, `install_project`, `vortex`) |
| `edgehack` | `hack_pack` and `hack_try`. With edgehack-mcp 0.1.3, not `hack_new`, `hack_edit` or `hack_script`, which Claude Code asks before. EDGEhack's next release marks them so Codex asks too (EDGEhack#5, on its main) |
| `redcode` | Every tool, reads included, with redcode-mcp 0.7.0. Its next release asks only before `game_start`, `game_stop`, `anim_generate` and `script_run` (REDcode#49, on REDcode's main) |
| `edgefab` | Every tool, reads included, with edgefab-mcp 0.2.1. Its next release (0.2.2) asks only before the paid ones: `fab_picture` (OpenAI), `fab_make` and `fab_tripo` (Tripo) (EDGEfab#12, on EDGEfab's main) |
| `edgemat` | Every tool, reads included, with edgemat-mcp 0.3.4. Its next release (0.4.0) asks only before `mat_generate`, `mat_reshape` and `mat_restyle` (outside services) and `mat_desk` (its remove and clear delete Desk work) (EDGEmat#24, on EDGEmat's main) |
| `edgequest` | Every tool, reads included: its tools carry no annotations yet (EDGEquest#10) |
| `edgemap` | Only `map_bake`, which writes into a WolvenKit project (edgemap-mcp 0.2.0's annotations, read 2026-12-13). Its writes to map files (`map_new`, `map_edit`, `map_icon`) run without asking, as in Claude Code |
| `rednode` | Not checked |

- Before a tool that changes the game or the game folder (rednode's changing tools, EDGEdeck's deploy, undo and remove), tell the user not to choose the "remember for this session" answer: then Codex asks again next time.
- Prompts before reads are Codex being careful, not a fault in the setup. Say so once, so the user is not alarmed.
- The rules in SKILL.md's Safety section still hold: read the game with `api_read`, use the changing tools only for a change the user asked for, and say what a paid service will cost before its first call.

## Report

Use the same report table as SKILL.md. In the Next step column, give Codex's commands and settings from this page.
