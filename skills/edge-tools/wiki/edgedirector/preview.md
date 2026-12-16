<!-- Copied from EDGEweb's docs/wiki/edgedirector/preview.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgedirector/preview.html (reviewed 2026-12-08) -->

# The 3D preview

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](https://edgemodders.ai/wiki/edgedirector/) for what has been tested.

Above the timeline is a 3D view. Each actor stands there as a plain grey body and plays the clip under the playhead: when you drag the playhead, and when the scene plays. The game does not have to run.

(Screenshot on the wiki, "Two actors in the preview": The 3D preview with two grey bodies on a grid, each in the pose of the playhead's moment; a ring under each actor marks where they stand, and the selected one's is lit.)

| On this page | |
|---|---|
| [Moving the view](https://edgemodders.ai/wiki/edgedirector/preview.html#moving-the-view) | |
| [The bodies](https://edgemodders.ai/wiki/edgedirector/preview.html#the-bodies) | Where they come from, and V |
| [Marks](https://edgemodders.ai/wiki/edgedirector/preview.html#marks) | Where each actor stands and faces |
| [The viewpoint](https://edgemodders.ai/wiki/edgedirector/preview.html#the-viewpoint) | Where V stands and looks when the scene starts |
| [What the view also shows](https://edgemodders.ai/wiki/edgedirector/preview.html#what-the-view-also-shows) | A set's props, pins, the weather |
| [What it does not show](https://edgemodders.ai/wiki/edgedirector/preview.html#what-it-does-not-show) | |

## Moving the view

| To | Do |
|---|---|
| Orbit | Drag |
| Pan | Drag with the right button |
| Zoom | Scroll |
| Bring everybody back into view | **Frame**, in the view's corner |
| Give the view more or less room | Drag the bar between the view and the toolbar |

The view fits each new body by itself until you move it by hand; after that it is yours.

## The bodies

The first time an actor is shown, EDGEdirector takes their body from your game's files through REDbridge, which takes a few seconds; each animation takes a fraction of a second. Both are kept on your PC, so the next time is instant. The line at the bottom of the view says what is loading and what could not be loaded.

| You see | Because |
|---|---|
| Plain grey bodies | The preview is for timing and poses. Skin, clothes' colours and faces' details are not drawn |
| V without a head | V shows as the game's base body for V's rig. Your own V cannot be read from the game's files |
| A ring under each actor | Their [mark](https://edgemodders.ai/wiki/edgedirector/preview.html#marks). The selected track's ring is lit |

## Marks

A **mark** is where an actor stands and which way they face. Select an actor's track; the inspector has three numbers:

| Field | Means |
|---|---|
| **Right (m)** | Metres to the right of the scene's middle |
| **Forward (m)** | Metres forward from it |
| **Turn (°)** | Which way they face, in degrees |

New actors are put 0.8 m apart, so they never start inside each other. Type a number, or use the small arrows, and the body moves at once.

In the game, a scene with no place of its own plays in front of V: the scene's middle is 3 m ahead of V, Right and Forward are as V sees them, and a Turn of 180 faces V. Where V stands and looks can be changed with the [viewpoint](https://edgemodders.ai/wiki/edgedirector/preview.html#the-viewpoint). A scene can also have a fixed place: on a [set](https://edgemodders.ai/wiki/edgedirector/sets.html), or at a spot you choose in the game ([Adjusting and pins](https://edgemodders.ai/wiki/edgedirector/adjust.html)).

The first actor you choose for a track gets a Turn of 180, so they face V. Actors in a scene made before EDGEdirector 0.0.48 keep the turn they had.

Marks can also be set in the game, by standing V where the actor should be: see [Adjusting](https://edgemodders.ai/wiki/edgedirector/adjust.html#adjust).

An actor plays in place. An animation that walks forward shows the walk, but the person stays on their mark, in the preview and in the game.

## The viewpoint

The **viewpoint** is where V stands and which way V looks when a scene starts in front of V. In the game the scene is put in the world so that V's place and view match it. An actor whose mark is behind the viewpoint starts behind V, so you can keep an entrance out of sight without pins. It is built in EDGEdirector 0.0.48 with the game app 0.9.0 and has not been tested in the game yet.

Click an empty part of the timeline; the scene's inspector has **Viewpoint**:

| Field or button | Means |
|---|---|
| **Right (m)**, **Forward (m)** | Where V stands, from the scene's middle. With nothing set: Right 0, Forward -3, which is 3 m back from the middle |
| **Turn (°)** | Which way V looks. 0 looks along the scene's Forward |
| **Look from Viewpoint** | Puts the preview's view at the viewpoint, at eye height. The game's own view is wider |
| **Viewpoint from View** | Puts the viewpoint where the preview's view is now, looking the way it looks |

In the preview the viewpoint is a pink mark: a ring on the ground, a post, and a small frame that points the way V looks. A scene on a set or at a fixed place has no viewpoint, since V can be anywhere when it plays.

## What the view also shows

| | |
|---|---|
| The viewpoint | A pink mark, when the scene plays in front of V: see [The viewpoint](https://edgemodders.ai/wiki/edgedirector/preview.html#the-viewpoint) |
| A set's props | Grey boxes of each prop's size, when the scene is on a [set](https://edgemodders.ai/wiki/edgedirector/sets.html) |
| Pins | Thin yellow posts with their names, when the scene has [pins](https://edgemodders.ai/wiki/edgedirector/adjust.html#pins-in-vs-code) and a place in the world |
| The weather | The line names the weather under the playhead and the view takes a tint: see [Weather](https://edgemodders.ai/wiki/edgedirector/weather.html) |

## What it does not show

The preview is not the game. It does not show the place the scene plays in, textures, lighting, rain, or the people's faces. For those, [play it in the game](https://edgemodders.ai/wiki/edgedirector/director.html).
