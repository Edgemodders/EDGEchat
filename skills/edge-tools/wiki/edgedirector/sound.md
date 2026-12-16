<!-- Copied from EDGEweb's docs/wiki/edgedirector/sound.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgedirector/sound.html (reviewed 2026-12-08) -->

# Sound

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](https://edgemodders.ai/wiki/edgedirector/) for what has been tested.

A scene can have sound. A clip on an **audio track** is one of two things: a **sound file** of your own, such as a spoken line or a piece of music, or one of **the game's own sounds**, named by its sound event.

**Not tested in the game yet.** Sound was built on 2026-11-26. In VS Code and against a stand-in for the game, a test by script passed all 14 of its steps the same day: sound files were read and drawn, trimmed, split and sent to the game's side on time. WAV, OGG, MP3 and FLAC files were each read and drawn. By hand, on 2026-12-08: a sound file is heard in the preview, trimmed and faded, and **Hear** plays a game sound.

| On this page | |
|---|---|
| [Add a sound file](https://edgemodders.ai/wiki/edgedirector/sound.html#add-a-sound-file) | |
| [Trim, volume and fades](https://edgemodders.ai/wiki/edgedirector/sound.html#trim-volume-and-fades) | |
| [Add a game sound](https://edgemodders.ai/wiki/edgedirector/sound.html#add-a-game-sound) | |
| [In the preview](https://edgemodders.ai/wiki/edgedirector/sound.html#in-the-preview) | |
| [In the game](https://edgemodders.ai/wiki/edgedirector/sound.html#in-the-game) | |

## Add a sound file

1. **Add Track**, then **Audio**. A scene can have several audio tracks.
2. Select the track and put the playhead where the sound should start.
3. Click **Add Sound File** and pick a WAV, OGG, MP3 or FLAC. Double-clicking an empty place on the lane does the same.

The clip is as long as the file and shows its waveform. EDGEdirector **copies the file** into a folder named `audio` beside the scene's file, so the scene still plays when your first file moves. On the Desk that folder is inside the scene's own folder: renaming or deleting the scene takes its sounds along. Adding the same file twice keeps one copy.

The scene must be saved once before a sound file can be added.

## Trim, volume and fades

Drag a clip's edge to play less of the file. The start edge moves the point the sound starts from; both edges stop at the file's ends. **Split** (S) cuts the file with the clip.

Select a clip for its fields:

| Field | Means |
|---|---|
| **Volume** | From 0 to 2. 1 is as recorded |
| **Fade in (s)**, **Fade out (s)** | Seconds the sound takes to come up at its start and die away at its end. Together they cannot be longer than the clip |
| **Follows** | Which of the game's volume sliders the sound obeys: sound effects, dialogue or music |

If the file is no longer in the scene's `audio` folder, the clip says so. It is then silent, and left out of the game.

## Add a game sound

Click **Add Game Sound**. With [EDGEwave](https://edgemodders.ai/wiki/edgewave/) installed you get its list of the game's sound events: type words of a name and pick one. Without EDGEwave you type the event's name.

| | |
|---|---|
| The clip's length | Yours to set. The sound is started at the clip's start and stopped at its end. When EDGEwave's list knows how long a sound is, the clip starts at that length |
| **Hear** | Plays one recording of the sound in VS Code, through EDGEwave |
| **Change Game Sound...** | Picks another sound for the clip |
| Volume and fades | Not used: a game sound plays at the game's own volume |

The game does not say when it does not know a name. It then plays nothing.

## In the preview

Press Space: every sound file is heard as the playhead reaches its clip, in time with the actors. Starting inside a clip starts the sound from that point of the file. Dragging the playhead is silent.

A game sound is heard when the preview plays if [EDGEwave](https://edgemodders.ai/wiki/edgewave/) is installed: one recording of it, from its start, when the playhead reaches the clip's start, and stopped at the clip's end or when play stops. One game sound plays at a time, at its own volume, and the game may pick another recording of the same sound. Starting play part way into the clip does not play it. Without EDGEwave a game sound is silent in the preview: use the game. Its clip is hatched either way. (New in 0.0.51, 2026-12-08. The page's side ran by script as expected; nobody has listened to it yet. The EDGEdirector output channel says when a game sound is played or stopped, and why one was not.)

## In the game

The game app plays a scene's sounds with its actors and its weather.

| When | What happens |
|---|---|
| A sound file's clip starts | The file plays from the clip's start point, with its volume and fade in |
| Its clip ends | The sound fades out, or stops |
| A game sound's clip starts and ends | The sound is started, on V, and stopped |
| **Pause** | The sounds stop. **Resume** starts each again from where the scene stands |
| The playhead is dragged | The sounds start again from there |
| **Stop** | Every sound fades out |

Things to know:

| | |
|---|---|
| Every sound is flat | It is heard as if at V, wherever the actors are. A sound has no place in the world yet |
| A game menu | A sound file pauses while a menu is open and the scene's clock does not, so after a menu the sound runs behind |
| A missing file | It is left out, a note says which, and the rest of the scene plays |
| It needs the game app 0.7.0 | An older one plays the scene without its sounds |

A scene with sounds and no actors plays too. A muted audio track is left out of the game.
