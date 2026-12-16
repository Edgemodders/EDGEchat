<!-- Copied from EDGEweb's docs/wiki/edgedirector/editor.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgedirector/editor.html (reviewed 2026-12-08) -->

# The scene editor

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](https://edgemodders.ai/wiki/edgedirector/) for what has been tested.

A scene opens in EDGEdirector's own editor. From top to bottom it has the [3D preview](https://edgemodders.ai/wiki/edgedirector/preview.html), the transport and toolbar, and the timeline with the inspector at its right.

(Screenshot on the wiki, "A clip selected in the scene editor": The scene editor with an animation clip selected on an actor's lane: the inspector shows the clip's Start, In, Out, Speed and Loops, the animation it plays, and under In the game what the game will not play as the preview shows.)

| On this page | |
|---|---|
| [Tracks](https://edgemodders.ai/wiki/edgedirector/editor.html#tracks) | The lanes, and what each kind holds |
| [Clips](https://edgemodders.ai/wiki/edgedirector/editor.html#clips) | Adding, moving, trimming, splitting, copying |
| [An animation clip's numbers](https://edgemodders.ai/wiki/edgedirector/editor.html#an-animation-clips-numbers) | In, Out, Speed, Loops |
| [The playhead and playing](https://edgemodders.ai/wiki/edgedirector/editor.html#the-playhead-and-playing) | The transport |
| [The inspector](https://edgemodders.ai/wiki/edgedirector/editor.html#the-inspector) | What it shows for a clip, a track and the scene |
| [The Desk](https://edgemodders.ai/wiki/edgedirector/editor.html#the-desk) | Where scenes are kept |
| [The scene's file](https://edgemodders.ai/wiki/edgedirector/editor.html#the-scenes-file) | |

## Tracks

**Add Track** adds a lane. Each has a kind:

| Kind | Holds | In this version |
|---|---|---|
| **Actor** | One person: animation clips, transitions between them, and sequence blocks | Plays in the preview and in the game |
| **Weather** | Weather clips. One weather track at most | [Weather](https://edgemodders.ai/wiki/edgedirector/weather.html): named and tinted in the preview, set in the game |
| **Audio**, **Camera**, **Script**, **Video**, **AI** | Named blocks | Placeholders for later versions: they hold named blocks you can lay out, and do nothing yet |

Click a lane's name at the left to select the track. Its **M** button mutes it: a muted track is left out of the game. **L** locks it against changes. **Remove Track** is in the inspector; Undo brings a track back with its clips.

## Clips

| To | Do |
|---|---|
| Add an animation | **+** on an animation in the Animations view, with an actor's track selected: see [Actors and animations](https://edgemodders.ai/wiki/edgedirector/actors.html#animations) |
| Add a named block | **Add Clip**, on any track. On an actor's track it is a block with no animation yet |
| Select | Click a clip. Ctrl+click adds to the selection; **Ctrl+A** selects all; **Esc** clears |
| Move | Drag it along the lane, or to another lane of the same kind. Clips on one lane never overlap: a dragged clip stops at its neighbours |
| Trim | Drag a clip's left or right edge |
| Split | Put the playhead inside a clip and press **S**, or **Split** |
| Copy, cut, paste, duplicate | **Ctrl+C**, **Ctrl+X**, **Ctrl+V**, **Ctrl+D**. What you copy in one scene's tab can be pasted in another's |
| Copy a whole track | Click the track's name so no clip is selected and press **Ctrl+C**, or click **Copy Track** in the inspector. **Ctrl+V** adds it as a new track, here or in another scene, with its actor, its place and its clips. A copied sound clip takes its file along |
| Delete | **Delete** |
| Undo, redo | **Ctrl+Z**, **Ctrl+Y**: every change is one step |

With **Snap** on, a dragged clip or edge snaps to the playhead and to other clips' edges. Times are kept to whole frames; a scene runs at 30 frames a second.

**−** and **+** zoom the timeline; **Fit** shows the whole scene.

## An animation clip's numbers

Select an animation clip to see these in the inspector:

| Field | Means |
|---|---|
| **Start (s)** | Where the clip begins on the timeline |
| **In (s)**, **Out (s)** | The part of the animation that is played. Dragging an edge changes these, and stops at the animation's own ends |
| **Speed** | 1 is the animation's own speed; 2 plays it twice as fast, so the clip is half as long |
| **Loops** | How many times the part is played, one after another. The lane marks where each repeat starts |

A change that would not fit, such as more loops than there is room before the next clip, is refused with a message, and the number goes back.

The game cannot do all of this yet. Under **In the game** the inspector says so for the selected clip: for instance, that the game starts a clip from the animation's beginning whatever **In** says. See [what the game will not match](https://edgemodders.ai/wiki/edgedirector/director.html#what-the-game-will-not-match).

## The playhead and playing

The playhead is the vertical line across the lanes. Click or drag on the ruler to move it.

| Button or key | Does |
|---|---|
| Play, or **Space** | Plays from the playhead in real time; again to stop |
| Stop | Stops and goes back to where play began |
| The two edge buttons, or **Ctrl+←** and **Ctrl+→** | Jump to the previous or next clip edge |
| **←**, **→** | One frame back or forward; with **Shift**, ten |
| **Home**, **End** | The scene's start and end |
| Loop | Play starts again at the scene's end |
| **Play in Game** | Plays the scene in the running game: see [Playing in the game](https://edgemodders.ai/wiki/edgedirector/director.html#play-in-game-from-vs-code) |

## A clip's tooltip

Rest the pointer on a clip for half a second and a small box shows a quick look at it: what it is, when it plays (start to end, and its length), and where it is from. It adds whatever is not as usual: the part of the animation that plays when it is trimmed, a speed, loops, a sound's volume and fades, a rig that does not fit, and how many notes on the game the inspector has. The clip's name is left out when the clip already shows it whole, and shown when the clip is too narrow. The box goes when the pointer leaves the clip, at a press, a scroll or a key. **Speed** and **Loops** each have their own line.

## The inspector

The inspector shows what is selected, and below that the scene itself.

| Selected | Shows |
|---|---|
| A clip | Its name, start and length; for an animation its numbers and which animation it plays; **In the game** when the game will differ |
| A transition | Its method and ease, and which two clips it joins: [Transitions](https://edgemodders.ai/wiki/edgedirector/transitions.html) |
| A track | Its name; for an actor track the actor, their record, appearance and rig, their [mark](https://edgemodders.ai/wiki/edgedirector/preview.html#marks), **Change Actor...** and **Remove Track** |
| Always, below | **Scene**: name, length, frame rate. **Set**: the stage it plays on ([Sets](https://edgemodders.ai/wiki/edgedirector/sets.html)). **Viewpoint**: where V stands and looks when the scene starts in front of V ([The 3D preview](https://edgemodders.ai/wiki/edgedirector/preview.html#the-viewpoint)). **Pins**: its named places ([Adjusting and pins](https://edgemodders.ai/wiki/edgedirector/adjust.html#pins-in-vs-code)) |

## The Desk

The Desk is where EDGEdirector keeps scenes you are working on. It is a folder on your PC, `%LOCALAPPDATA%\EDGEdirector\desk`, and each scene is a small folder there.

| In the Desk view | |
|---|---|
| **New Scene** | Makes a scene and opens it |
| Click a scene | Opens it |
| Right-click a scene | **Rename...**, **Delete** (to the Recycle Bin), **Reveal in File Explorer** |
| **Sequences** | The [sequences](https://edgemodders.ai/wiki/edgedirector/transitions.html#sequences) you saved, under their own heading |
| **Recent** | Scenes you opened from somewhere else on the PC |

(Screenshot on the wiki, "The Desk view": EDGEdirector's Desk view in VS Code: two scenes, and the Sequences heading with one sequence under it. New Scene is a button in the view's title bar, which shows when the mouse is over the view.)

The game app in the game lists the same Desk, so a scene made here can be opened there.

## The scene's file

A scene is one text file ending in `.edgedir`: readable JSON that names the tracks, the clips and the actors. It names animations by where they are in the game; it holds no game data itself, so it is small and safe to share. If a scene's file is ever damaged, the editor says what is wrong and offers **Open as Text** beside it.

Two tools can change a scene: this editor and the game app in the game. A change made in the game shows in the open editor by itself. While a scene has unsaved changes here, the game app plays it as it was last saved and does not change it, so neither overwrites the other.
