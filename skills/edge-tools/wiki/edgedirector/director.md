<!-- Copied from EDGEweb's docs/wiki/edgedirector/director.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgedirector/director.html (reviewed 2026-12-08) -->

# Playing in the game

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](https://edgemodders.ai/wiki/edgedirector/) for what has been tested.

The **game app** is EDGEdirector's app in the game, a REDnode app that REDnode's Mod Manager and launcher list as EDGEdirector. It opens the scenes on your Desk and plays them on real people: it spawns each actor, starts them on their first animation, and moves each to their next one on time. It works with VS Code open or closed.

**Only the first steps have run in the game so far.** On 2026-11-20 the game app started in the game, listed the Desk, and played a scene of two people through, on time and on the right sides. Everything else on this page is built and was run, by script, against a stand-in for the game: where it says what you will see in the game, read it as what is meant to happen. The pictures of the window here were taken outside the game.

(Screenshot on the wiki, "The game app over the game": The game with the game app's window at the right, a scene open and playing: two people in front of V acting their clips, the playhead running on the window's strip.)

| On this page | |
|---|---|
| [Open the window](https://edgemodders.ai/wiki/edgedirector/director.html#open-the-window) | |
| [Open a scene](https://edgemodders.ai/wiki/edgedirector/director.html#open-a-scene) | The strip, and where it plays |
| [Play, Stop, Start Again](https://edgemodders.ai/wiki/edgedirector/director.html#play-stop-start-again) | And the playhead and Loop |
| [The cast](https://edgemodders.ai/wiki/edgedirector/director.html#the-cast) | Who is in the game, and Go There |
| [Play in Game, from VS Code](https://edgemodders.ai/wiki/edgedirector/director.html#play-in-game-from-vs-code) | |
| [What the game will not match](https://edgemodders.ai/wiki/edgedirector/director.html#what-the-game-will-not-match) | Read this before judging a scene |

## Open the window

The game app must be in the game and switched on: see [Install and set up](https://edgemodders.ai/wiki/edgedirector/install.html#edgedirector-in-the-game). Load a save, press **F10** for REDnode's overlay, and open **EDGEdirector** from the launcher.

It opens on **Scenes**: the scenes on your Desk, the last changed first. A scene that is in the game right now is marked **In the game**.

(Screenshot on the wiki, "The game app's list of scenes": The game app's window on its Scenes list: three scenes from the Desk, each with how long ago it changed, and Refresh.)

The window takes the mouse only while REDnode's overlay is in its interactive mode (F10), as every REDnode window does.

## Open a scene

Click a scene. The window shows:

| Part | Shows |
|---|---|
| The header | The scene's name and where it plays: "in front of V", "on" a set, or "at" a place or a pin |
| The transport | **Play**, **Stop**, **Start Again**, **Loop**, and the time |
| The strip | One lane for each track with its clips' names, and the playhead. Clips the game plays are lit. A thin green bar over a join is a transition, which is the preview's |
| **Adjust**, **Pins** | [Adjusting and pins](https://edgemodders.ai/wiki/edgedirector/adjust.html) |
| **Cast** | Who is in the game |
| **In the game** | What the game will not play as the preview shows |
| The line at the bottom | What is happening now, and anything that went wrong, in words |

(Screenshot on the wiki, "A scene open in the game app": The game app's window with a scene playing: the header, the transport with Stop lit, the strip with three lanes and the playhead mid-scene, Adjust for the chosen actor, Pins, Cast with each actor's current clip and distance, and the notes under In the game.)

A scene that cannot play says why in a red box: for instance, that no actor has a clip the game can play, or that its set was not found.

When you save a scene in VS Code, the window shows the change within a few seconds.

## Play, Stop, Start Again

| Button | Does |
|---|---|
| **Play** | Plays the scene from the playhead's moment. The line reads what it is doing: writing the animations, spawning the people, starting the cast, playing |
| **Pause** | Holds the scene: everybody stands still mid-movement and the playhead stops. The button reads **Resume**, which goes on from there. Untested in the game |
| **Stop** | Removes the people and the set, takes the chosen actor's pin away, and gives the weather back. The scene's own pins stay drawn until you go back to Scenes |
| **Start Again** | Sends the cast back to their first clips. Nobody is removed or spawned again, so it is quick |
| **Loop** | The scene starts again by itself at its end |
| The playhead | Drag it on the strip's ruler. While the scene plays, the cast jumps to that moment and plays on. With nothing playing, the next Play starts there |

The first play of a scene takes a few seconds longer: each actor's animations are written into a form the game plays, once. After that only actors whose clips changed are written again.

An actor holds still where their lane has no clip: before their first clip they wait in its first pose, in a gap they keep the last pose of the clip before it, and after their last clip they hold its last pose until **Stop**. In the game so far (2026-11-20) the cast held its last pose at the end; the holds in a gap and at **Pause** did not yet work as meant there, and a changed build is not tested. The preview in VS Code still plays a clip again through a gap.

The bar under the strip makes the strip taller or shorter, and the lanes scroll inside it.

Where the people stand: a scene with no place of its own plays **in front of V**, 3 m ahead, laid out as V sees it at the moment of Play. To keep it at one spot, see [The scene's place](https://edgemodders.ai/wiki/edgedirector/adjust.html#the-scenes-place).

## The cast

While a scene is in the game, **Cast** lists each actor with the clip they play now and their distance from V.

| | |
|---|---|
| Click an actor | They are chosen: a pin with their name stands over them in the world, their lane's name lights up, and **Adjust** works on them |
| **Go There** | Puts V in front of that actor, facing them |

## Play in Game, from VS Code

The scene editor's toolbar has **Play in Game**. It plays the scene through the game app, which must be running in the game.

| | |
|---|---|
| The first time | REDnode's **Editor request** window opens in the game and asks whether the tool EDGEdirector may call the mod EDGEdirector. **Allow**: the scene plays, and nothing is asked again until the game is restarted. **Deny**: Play in Game is refused until then. While it waits, the line in VS Code says to answer the question in the game |
| Before it plays | EDGEdirector lists what the game will not match and asks **Play Anyway**. It asks again only when the list changes |
| While it plays | The button reads **Stop in Game**, the line beside it says how the play goes, and the editor's playhead runs with the game |
| Unsaved changes | They play too: VS Code sends the scene as it is in the editor. (The game app's own **Play** plays the scene as it was last saved) |
| The game app's window | Shows the same play, marked "from VS Code" |
| When the game app is missing or too old | EDGEdirector says so and offers its download. It never copies anything into the game folder itself |
| When it cannot play | VS Code says why at once: the game or REDnode is not running, REDnode is older than 0.70.0, no save is loaded, the game app is switched off, or you chose Deny |

VS Code reaches the game app through REDnode's own call for tools, the same way EDGEhack's Try Live does. REDnode listens on this PC only (127.0.0.1), takes calls only with a token it makes new each time the game starts and keeps in a file in your own Windows profile, refuses web pages, and asks you in the game before a tool may call a mod. Two quiet things still go through a folder in your own Windows profile (`%LOCALAPPDATA%\EDGEdirector\play`), which only your own programs can write: where your sets are, and which scenes have unsaved changes in VS Code.

This way of reaching the game is new in EDGEdirector 0.0.40 with the game app 0.8.0 (2026-12-07). It passed in VS Code by script against a stand-in for the game and for REDnode (2026-12-08), and has not run in the game yet. Earlier versions wrote the play itself into that folder; a scene played in the game that way on 2026-11-20.

## What the game will not match

The preview and the game are two different players. Today the game differs in these ways. EDGEdirector says each one where it applies: in the editor's inspector under **In the game**, in the list before **Play in Game**, and in the game app's window.

| In the preview | In the game |
|---|---|
| A transition blends two clips by its method, over its length | The game blends into the next clip by itself, from where that clip starts. The transition's settings are the preview's |
| Two clips with no transition cut | The game still blends, for about half a second |
| **In**: a clip starts inside its animation | The clip starts from the animation's beginning |
| **Speed** | The clip plays at normal speed |
| A clip trimmed short, or looped | Works: the game app moves the actor on, or starts the clip again, on time |
| A made animation (from REDcode) | Left out; the clip before it goes on |
| V acts | V's track is left out |
| A walk moves along | Nobody moves from their mark: an animation's own movement is not applied |
| Muted tracks | Left out |

Still to be seen in the first tests in the game: whether actors stand and face as their marks say, whether a person shows a stiff "T pose" for a moment when first spawned (the game app starts everybody once before the scene to get past it), and how the game's blend looks beside the preview's.
