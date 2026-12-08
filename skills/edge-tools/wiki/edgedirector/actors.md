<!-- Copied from EDGEweb's docs/wiki/edgedirector/actors.md at 1ebda4b 2026-12-07 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgedirector/actors.html (reviewed 2026-12-07) -->

# Actors and animations

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](https://edgemodders.ai/wiki/edgedirector/) for what has been tested.

An **actor** is a character of the game chosen for a track. An **animation** is one movement from the game's files. A clip on an actor's track gives one to the other: this person does this, from here to here. Both come from your own game, read once: see [Read the game](https://edgemodders.ai/wiki/edgedirector/install.html#read-the-game).

| On this page | |
|---|---|
| [Actors](https://edgemodders.ai/wiki/edgedirector/actors.html#actors) | Choosing a character, or V |
| [Animations](https://edgemodders.ai/wiki/edgedirector/actors.html#animations) | The Animations view, search and filters |
| [Putting an animation on a track](https://edgemodders.ai/wiki/edgedirector/actors.html#putting-an-animation-on-a-track) | |
| [The rig rule](https://edgemodders.ai/wiki/edgedirector/actors.html#the-rig-rule) | Why some animations do not fit |
| [Made animations](https://edgemodders.ai/wiki/edgedirector/actors.html#animations-made-in-edgefab) | Clips made in REDcode |

## Actors

Select an actor track and click **Choose Actor...** in the inspector.

| In the list | |
|---|---|
| The game's characters | About 6,600. Named people come first, then the rest by their record's name. Type any part of a name |
| **V (the player)** | On top, once for each body. A scene has V once at most |
| An appearance | Most characters have several looks. A second list offers them; "Any" lets the game pick |

(Screenshot on the wiki, "Choosing an actor": The Choose Actor list in VS Code before anything is typed: V on top in two bodies, then characters of the game, each with its record name.)

The inspector then shows the actor, their **record** (the game's name for the character), appearance and **rig** (their skeleton). **Change Actor...** swaps in someone else and keeps the track's clips.

V in a scene:

| Where | What happens |
|---|---|
| The preview | V shows as the game's base body for V's rig, without a head: your V's own head and looks cannot be read from the game's files |
| The game | **V does not play in the game yet.** V's track is left out, and EDGEdirector says so before it plays. REDnode tried it in the game on 2026-11-23: V can be put into the game's own player poses, but the animations of the game's other people do not play on V, whose skeleton is another one. So V will need animations made for V's own skeleton; how EDGEdirector offers that is not designed yet |

## Animations

The **Animations** view lists what EDGEdirector read from your game: under **Game**, the game's animation files, about 14,000, by folder. Open a file to see the animations in it, each with its length.

Animations you made yourself are kept elsewhere and listed in their own views, each under a row named **Animations**:

| View | Holds |
|---|---|
| **Project** | Animations made in REDcode in the open REDcode project |
| **Library** | Made animations kept in your EDGE Library |

A search, and **Only What Fits the Selected Actor**, in the Animations view still list made animations too, each marked Library or Project, so one search finds every animation that can go on the track. (These two views are new in 0.0.41, 2026-12-07, and have not run in VS Code yet; before it the made animations were rows inside the Animations view.)

(Screenshot on the wiki, "The Animations view": The Animations view with a search typed: a list of the game's animations that match, each with its length and its file. A + shows at the right of a row when the mouse is over it.)

| In the view's title bar | Does |
|---|---|
| **Search Animations...** (the magnifier) | Lists animations whose name or file has every word you type, in any order, as one flat list. **Clear the Search** goes back to the folders |
| **Filter Animations** (the funnel) | Narrows the tree while you type, as REDcode's Game Assets filter does: part of a path or a name, with `*` and `?` as wildcards. `walk*` keeps files and animations whose name starts with walk, `*_loop` animations that end so, `ep1\*.anims` the files of one folder tree. The folders stay, with only what matches in them. **Clear the Animations Filter** shows everything again. New in 0.0.42 (2026-12-07), not run in VS Code yet |
| **Only What Fits the Selected Actor** | Hides animations made for another rig than the selected track's actor |
| **Only the Selected Actor's Own Files** | Shows only the animation files that actor's character carries in the game: the movements the game itself gives them |
| **Refresh**, **Read the Game Again** | Looks again; reads everything again after a game update |

Right-click an animation for **Copy Animation Name** and **Copy Path**.

## Putting an animation on a track

Select an actor's track, put the playhead where the clip should start, and click the **+** on an animation (**Add to Track**). The clip lands at the playhead, or at the first free moment after it, as long as the animation. It is selected, so its numbers are in the inspector at once: see [An animation clip's numbers](https://edgemodders.ai/wiki/edgedirector/editor.html#an-animation-clips-numbers).

Dragging an animation from the view onto a lane is not built; **+** is the way.

## The rig rule

Every animation is made for one **rig**, a skeleton. Most women of the game share one, most men another, and children, big bodies and others have their own. An animation plays only on an actor with its rig.

| When | What you see |
|---|---|
| You add an animation made for another rig | The clip lands on the track hatched red, and the inspector says **Unfit** and why. It does not play |
| You change the actor to one with another rig | The track's clips stay, hatched red and unfit. They do not play on this actor, in the preview or the game. Nothing is removed |
| You change the actor back, or to anyone with the first rig | The clips play again |

Turning on **Only What Fits the Selected Actor** keeps unfit animations out of sight.

## Made animations {#animations-made-in-edgefab}

[REDcode](https://edgemodders.ai/wiki/redcode/) is the EDGE tool that makes and edits single animations, from a file or from words. A clip it stores in the open project shows in the **Project** view, and goes onto a lane with **+** like the game's; one kept in your EDGE Library (REDcode's **Add to Library** on the clip) shows in the **Library** view, with no project open.

Two limits for now. **A Library clip needs REDcode 0.10.18 or later**: an older REDcode stores it in another shape than EDGEdirector reads, and the clip does not show here; keep the project open to use it, or add it to the Library again with the newer REDcode. A clip in a project was read and put on a track in a test by script on 2026-11-27, and a Library clip was listed with no project open, went onto a track and played in the preview in a test by script on 2026-12-03 with REDcode 0.10.18. And **a made animation does not play in the game from EDGEdirector yet**: EDGEdirector leaves such a clip out of the game and says so, and the clip before it goes on.
