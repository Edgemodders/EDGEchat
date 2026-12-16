<!-- Copied from EDGEweb's docs/wiki/edgedirector/index.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgedirector/ (reviewed 2026-12-15) -->

# EDGEdirector

EDGEdirector is a director's tool for Cyberpunk 2077. You make a **scene**: a timeline that says what each person does, and when. You pick the game's own characters as **actors** and give them **animations** as clips. The point is to make them move in new ways, for the scene you have in mind: the clips can be animations you made yourself, in [REDcode's animation view](https://edgemodders.ai/wiki/redcode/animations.html) or with [EDGEanim](https://edgemodders.ai/wiki/redcode/edgeanim.html), and any of the game's own animations beside them. You join the clips so they move as one, and watch it all in a 3D view. Then you play the scene in the running game, on real people, where it belongs.

One limit for now: an animation you made plays in the 3D view, and **not yet in the game from EDGEdirector**, which leaves such a clip out there and says so. The game's own animations play in both. See [Actors and animations](https://edgemodders.ai/wiki/edgedirector/actors.html#animations-made-in-edgefab).

It has two halves that work on the same scene:

| | EDGEdirector, in VS Code | The game app, in the game |
|---|---|---|
| Is | The editor: the timeline, the clips, the 3D preview | A window in the game: the same scene, on real people, in its real place |
| Best at | Building a scene: choosing animations, timing, transitions | Seeing it, and putting things right where they stand |

You don't write code for any of this.

**EDGEdirector is not released yet.** It is built and its tests in VS Code have passed. In the game, only the first steps have run so far: the game app played a scene of two people through on 2026-11-20. This section describes what is built; where something is untested, it says so. To try it now you build it from its source: see [Install and set up](https://edgemodders.ai/wiki/edgedirector/install.html).

(Screenshot on the wiki, "EDGEdirector's scene editor": The scene editor: the 3D preview on top with two actors' bodies mid-animation, the transport and the toolbar under it, the timeline with one lane for each actor and their clips, and the inspector on the right.)

| On this page | |
|---|---|
| [What it's for](https://edgemodders.ai/wiki/edgedirector/#what-its-for) | Why a scene is hard to make by hand |
| [What it can do](https://edgemodders.ai/wiki/edgedirector/#what-it-can-do) | The features, each with its page |
| [Words you'll meet](https://edgemodders.ai/wiki/edgedirector/#words-youll-meet) | Scene, track, clip, actor, mark and the rest |
| [How it fits into EDGE](https://edgemodders.ai/wiki/edgedirector/#how-it-fits-into-edge) | What it needs from the other tools |
| [Status](https://edgemodders.ai/wiki/edgedirector/#status) | What is built, what was tested, what is not |
| [In this section](https://edgemodders.ai/wiki/edgedirector/#in-this-section) | Every page |

## What it's for

The game has about 6,600 characters and about 147,000 animations. Making a person stand somewhere and do three things in a row, in time with someone else, normally means writing game files by hand and restarting the game to see each try.

EDGEdirector reads the characters and animations from your own game and lets you lay them out on a timeline, as a video editor lays out film. The 3D preview shows the result at once, with no game running. When it looks right, EDGEdirector's app in the game plays it there: it spawns the people, starts each on their first animation, and moves each to their next one on time.

## What it can do

| You can | Where |
|---|---|
| **Make a scene** as a timeline with tracks and clips: move, trim, split, copy, undo | [The scene editor](https://edgemodders.ai/wiki/edgedirector/editor.html) |
| **Pick actors** from the game's characters, and V | [Actors and animations](https://edgemodders.ai/wiki/edgedirector/actors.html#actors) |
| **Find animations** by name among the game's, and put them on an actor's track | [Actors and animations](https://edgemodders.ai/wiki/edgedirector/actors.html#animations) |
| **Watch it in 3D**: each actor's body plays the clip under the playhead | [The 3D preview](https://edgemodders.ai/wiki/edgedirector/preview.html) |
| **Place the actors**: where each stands and which way they face | [The 3D preview](https://edgemodders.ai/wiki/edgedirector/preview.html#marks) |
| **Join clips** with a transition, so two animations view as one movement | [Transitions and sequences](https://edgemodders.ai/wiki/edgedirector/transitions.html) |
| **Reuse a run of clips** as a sequence, on any actor with the same skeleton | [Transitions and sequences](https://edgemodders.ai/wiki/edgedirector/transitions.html#sequences) |
| **Use a stage**: play a scene on an [EDGEbuilder](https://edgemodders.ai/wiki/edgebuilder/) scene, with its props and people | [Sets](https://edgemodders.ai/wiki/edgedirector/sets.html) |
| **Play it in the game**, from VS Code or from a window in the game | [Playing in the game](https://edgemodders.ai/wiki/edgedirector/director.html) |
| **Adjust it in the game**: move an actor to where V stands, nudge and turn them, fix the scene to a spot | [Adjusting and pins](https://edgemodders.ai/wiki/edgedirector/adjust.html) |
| **Name places** with pins, and have actors and the scene follow them | [Adjusting and pins](https://edgemodders.ai/wiki/edgedirector/adjust.html#pins) |
| **Change the weather** for part of a scene | [Weather](https://edgemodders.ai/wiki/edgedirector/weather.html) |
| **Add sound**: your own sound files, and the game's own sounds | [Sound](https://edgemodders.ai/wiki/edgedirector/sound.html) |

Not built yet: camera tracks, packing a scene into a mod other players install, and V acting in a scene in the game. The timeline already has tracks for them, which hold named blocks for now.

## Words you'll meet

| Word | Means |
|---|---|
| **Scene** | One timeline: who does what, and when. A file ending in `.edgedir` |
| **Track** | One lane of the timeline. An **actor track** is one person; there are also audio, camera, weather, script, video and AI tracks |
| **Clip** | A block on a track. On an actor's track a clip is one animation, played for as long as the block is |
| **Actor** | A character of the game chosen for a track, or V |
| **Animation** | One movement from the game's files, such as a wave or a walk |
| **Rig** | A character's skeleton. An animation is made for one rig, and plays only on actors with that rig |
| **Mark** | Where an actor stands in the scene and which way they face: metres right and forward of the scene's middle, and a turn in degrees |
| **Transition** | A short block over the join between two clips that blends one into the other |
| **Sequence** | A run of clips with their transitions, stored by itself and reused |
| **Set** | What a scene plays on, as on a film: an EDGEbuilder scene, with its props and people, once a scene of yours plays on it |
| **Pin** | A named place in the world, dropped where V stands. [REDnode](https://edgemodders.ai/wiki/rednode/)'s world pins |
| **The Desk** | Where EDGEdirector keeps the scenes you are working on, on this PC |
| **The game app** | EDGEdirector's app in the game: a REDnode app, which REDnode's Mod Manager lists as EDGEdirector. It plays and adjusts scenes there |

## How it fits into EDGE

| It needs | For |
|---|---|
| [REDbridge](https://edgemodders.ai/wiki/redbridge/) | Reading your game's characters and animations, and the bodies for the 3D preview. [REDcode](https://edgemodders.ai/wiki/redcode/) installs it; EDGEdirector can also use its own copy |
| [REDnode](https://edgemodders.ai/wiki/rednode/) in the game | The game app is a REDnode app. REDnode spawns the people, plays their animations and sets the weather |
| [EDGEbuilder](https://edgemodders.ai/wiki/edgebuilder/), optional | Making a set: the props and people a scene plays among |
| [EDGEdeck](https://edgemodders.ai/wiki/edgedeck/) or Vortex, optional | Installing the game app's file into the game |

## Status

**Version 0.0.59 with the game app 0.11.1, not released (2026-12-13).** The game was updated to 2.51 on 2026-12-08, and EDGEdirector's tests in the game have not been run on it yet; the frameworks it needs (RED4ext, redscript, Codeware, then REDnode) have no released builds for that version from their authors yet. The tool was named EDGEdir until 2026-12-02, and its app in the game "EDGE Director" until 2026-11-30: scenes, settings and the Desk made under the old name are described under [Troubleshooting](https://edgemodders.ai/wiki/edgedirector/troubleshooting.html#the-old-name).

| Part | Built | Tested |
|---|---|---|
| The scene editor, the Desk | Yes | In VS Code, by script: every step passed. By hand, the owner, 2026-12-07: passed. A clip's tooltip (0.0.39) passed by script and by hand (2026-12-08). Copy and paste between scenes' tabs (0.0.46): passed by script and by hand (2026-12-08) |
| Actors, the animation search, animations as clips | Yes | In VS Code, by script: every step passed. By hand, the owner, 2026-12-07: the game's animations, the actor picker, animations on a track, the rig rule and a made animation from the Library work: passed |
| The Library and Project views (0.0.41), the Animations filter (0.0.42) | Yes | In VS Code, by script: every step passed (2026-12-08) |
| The 3D preview, marks | Yes | In VS Code, by script: every step passed. By hand, the owner, 2026-12-07: passed |
| The viewpoint (new in 0.0.48) | Yes | In VS Code, by script: every step passed (2026-12-08). By hand, the owner, in the editor, the same day: passed. **Not in the game** |
| Transitions and sequences | Yes | In VS Code, by script: every step passed. By hand, the owner, 2026-12-07: passed |
| Sets | Yes | In VS Code, by script: every step passed, with a hand-written set file. By hand, the owner, 2026-12-08: passed |
| Play in Game from VS Code | Yes | Since 0.0.40 it reaches the game through REDnode, with your Allow in the game. In VS Code, by script against a stand-in for the game and for REDnode: every step passed (2026-12-08). **Not yet run in the game** |
| The game app's window: opening and playing a scene | Yes | By script against a stand-in for the game: every step passed. **In the game** (2026-11-20 and 2026-12-08, the game app 0.7.3): it lists the Desk and plays people through, on time and on the right sides; dragging the playhead, Start Again, Loop, the last pose held, the strip's size, the cast list and Go There, and Stop work. **Pause and Resume do not work right there yet:** people stop a little late, and at Resume they move again only at their next clip change. A fix waits on REDnode |
| The game app: adjust, pins | Yes | By script against a stand-in for the game, with VS Code open beside it: every step passed. Pins in the scene editor: every step passed. **Not in the game** |
| Weather | Yes | In VS Code and against a stand-in, by script: 8 of 11 steps passed, and the three misses (a weather clip's inspector had no In the game lines) were fixed in 0.0.30 and passed when run again. By hand, the owner, in the editor, 2026-12-08: passed. The tint that fades with the blend (0.0.51) ran by script as expected (2026-12-08). **Not in the game** |
| Sound | Yes | In VS Code and against a stand-in, by script: every step passed. By hand, the owner, in the editor, 2026-12-08: a sound file is heard in the preview, and Hear plays. A game sound heard when the preview plays (0.0.51): the page's side ran by script as expected; nobody has listened yet. **Not in the game** |
| Spoken lines with lip sync | No | Proposed: a line track beside an actor's own. Whether the game can do it from a mod is being tried first |
| Camera | No | |
| Packing a scene into a mod | No | |

"By script" means a Claude session ran the test's steps with real mouse and key presses, in a VS Code window or in the game app's page in a browser; nobody watched. A "stand-in" runs the game app's own code with no game and prints each thing it would ask the game to do. The owner's own tests by hand, and everything in the game, are still to come. The full record is on [EDGEdirector's Tests page](https://edgemodders.github.io/EDGEdirector/testing.html).

What is known not to match yet between the preview and the game is listed on [Playing in the game](https://edgemodders.ai/wiki/edgedirector/director.html#what-the-game-will-not-match).

## In this section

| Page | What it covers |
|---|---|
| [Install and set up](https://edgemodders.ai/wiki/edgedirector/install.html) | What you need, building it from source for now, and the game app in the game |
| [Your first scene](https://edgemodders.ai/wiki/edgedirector/first-scene.html) | A walk-through: one actor, two animations, a transition, the preview |
| [The scene editor](https://edgemodders.ai/wiki/edgedirector/editor.html) | The timeline, clips, the transport, the inspector, the Desk, keys |
| [Actors and animations](https://edgemodders.ai/wiki/edgedirector/actors.html) | Choosing actors, reading the game, searching animations, the rig rule |
| [The 3D preview](https://edgemodders.ai/wiki/edgedirector/preview.html) | The view, the bodies, marks |
| [Transitions and sequences](https://edgemodders.ai/wiki/edgedirector/transitions.html) | Joining clips, and reusing a run of them |
| [Sets](https://edgemodders.ai/wiki/edgedirector/sets.html) | Playing a scene on an EDGEbuilder scene |
| [Playing in the game](https://edgemodders.ai/wiki/edgedirector/director.html) | The game app's window, Play in Game, what the game will not match |
| [Adjusting and pins](https://edgemodders.ai/wiki/edgedirector/adjust.html) | Moving actors and the scene in the game, and named places |
| [Weather](https://edgemodders.ai/wiki/edgedirector/weather.html) | The weather track |
| [Sound](https://edgemodders.ai/wiki/edgedirector/sound.html) | Audio tracks: sound files and the game's own sounds |
| [Spoken lines](https://edgemodders.ai/wiki/edgedirector/lines.html) | An actor's line lane and the game's own lines on it (the editor's half; not in the game yet) |
| [Settings, commands and keys](https://edgemodders.ai/wiki/edgedirector/settings.html) | Every setting, command, view and key |
| [Troubleshooting](https://edgemodders.ai/wiki/edgedirector/troubleshooting.html) | When something does not work |
