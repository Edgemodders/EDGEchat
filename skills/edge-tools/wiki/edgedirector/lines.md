<!-- Copied from EDGEweb's docs/wiki/edgedirector/lines.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgedirector/lines.html (reviewed 2026-12-13) -->

# Spoken lines

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](https://edgemodders.ai/wiki/edgedirector/) for what has been tested.

An actor can have spoken lines beside the body's clips. They go on a **line lane**, a lane of its own under the actor's track, so a line starts and ends at its own times while the body goes on with its clips.

**Built, and not tested in the game yet (0.0.59 with the game app 0.11.1).** The line lane and its lines passed a test by script in VS Code on 2026-12-12 (0.0.55), and writing the lines' game scenes passed one on 2026-12-13 (0.0.57). Saying the lines was tried by script against a stand-in for the game (0.0.58): the steps went as expected, but the play's notes were shown nowhere, which 0.0.59 fixes and which is not tested again yet. Nothing of lines has run in the game itself. The preview shows a line's words without the voice. The plan for the whole feature is on [EDGEdirector's own site](https://edgemodders.github.io/EDGEdirector/lines.html).

## Add a line lane

1. Select the actor's track: click its name.
2. In the inspector, click **Add Line Lane**.

The lane stands right under the actor's track and names the actor as its speaker. An actor has one lane at most. The lane moves, is copied and is removed with its actor's track; it cannot be dragged away by itself.

## Add a line

A line is one of the game's own lines. It needs the game's files, as the Animations view does.

1. Select the line lane and put the playhead where the line should start.
2. Click **Add Line** in the toolbar (or double-click the lane).
3. The first time, choose whose voice the lane picks from. The list has the game's voices by name; the one that fits the actor's name comes first.
4. Choose a line. The list fills as the game is read; each row has the line's words, its length and its scene's file name. Type words to narrow it.

The line lands as a clip as long as its voice, labelled with its words. **Change Voice...** in the lane's inspector picks another voice for the lines added after it.

## What a line clip can do

| | |
|---|---|
| Move | Drag it along the lane, or type its Start |
| Trim, split | No: a line is as long as its voice |
| Copy | With its actor's track (Copy Track), or by itself onto another line lane |
| The inspector | The words, the speaker, the line's id, its voice file and its lip sync clip |

## Too soon

In the game each line will be a small scene of its own, and a person is in one scene at a time. So the same actor needs about 3 seconds after a line before the next one. A line that starts sooner says so under **In the game** in the inspector and in its tooltip. It stays where you put it.

## In the preview

While the playhead is in a line, the line at the bottom of the preview starts with who speaks and the words. The voice is not heard yet, and the face does not move.

## The lines' game scenes

In the game each line is a small scene of the game's own kind. When you save a scene that has lines, EDGEdirector writes those scenes and packs them into a `lines` folder beside the scene's file. It needs [EDGEquest](https://edgemodders.ai/wiki/edgequest/) with its speaking scene writer (EDGEquest 0.2.0 or later; not released yet). Without it the lines stay on their lane and nothing is written; the output channel says so.

**EDGEdirector: Write the Lines' Scenes** in the Command Palette does the same on demand and says how it went. A scene speaks 32 lines at most in the game. A line added with 0.0.54 or 0.0.55 says to delete it and add it again.

## In the game

**Not tested in the game yet.** With the game app 0.11.0 or later, **Play** in the game app and **Play in Game** in VS Code have each actor say their lines, with lips, voice and subtitle, while the body goes on with its clips.

| It needs | |
|---|---|
| REDnode 0.92.3 or later | It starts each line's scene and swaps the scene's lines into the game |
| ArchiveXL | It adds the lines' phase to the game |
| The game app 0.11.0 or later | Its download also puts `edgedirector_lines.archive` and `edgedirector_lines.archive.xl` into the game's `archive\pc\mod`. Load a save once after installing: the game reads them then |
| The lines' scenes written | Save the scene in VS Code with EDGEquest installed (above) |

When a part is missing, the scene plays without its lines and says which: the game app's window lists the play's notes first, in yellow (the game app 0.11.1), and in VS Code the scene's tab counts them, with each note in the output channel (0.0.59).

| Know | |
|---|---|
| Stop | A line that has started is let end before the cast is removed: the window reads "Waiting for a line to end" |
| Two lines of one actor | The second must start about 3 seconds after the first has ended, or it is left out, with a note |
| A play from the middle, or a jump into a line | That line is not said part way in |
| Saving the game | Do not save while a line is being said: a save made then may leave lines silent until the game is started again (likely, not proven) |

## Not built yet

| | |
|---|---|
| The voice heard in the preview | No way to play the game's voice files in VS Code yet |
| Lines you write yourself, with a made voice | Later |
| V speaking | Later |

An older game app (0.9.0 and before) refuses a scene that has a line lane: it needs the game app 0.10.0 or later.
