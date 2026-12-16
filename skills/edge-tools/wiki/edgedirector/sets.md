<!-- Copied from EDGEweb's docs/wiki/edgedirector/sets.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/edgedirector/sets.html (reviewed 2026-12-08) -->

# Sets

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](https://edgemodders.ai/wiki/edgedirector/) for what has been tested.

A **set** is what a scene plays on, as a film's set is the place a scene is shot. It is a scene made in [EDGEbuilder](https://edgemodders.ai/wiki/edgebuilder/): props, lights and people placed in the world. The two tools both say "scene" and mean two halves of one thing:

| | EDGEbuilder's scene | EDGEdirector's scene |
|---|---|---|
| Is | The place: what is there, and where | The direction: what the people do, and when |
| In EDGEdirector it is called | An **EDGEbuilder scene**, and a **set** once a scene of yours plays on it | A **scene** |

One set can have many scenes: the same alley, directed three ways.

(Screenshot on the wiki, "A scene on a set": The scene editor with a scene on a set: the set's props stand in the 3D preview as grey boxes around the two actors, and the inspector's Set section names the set and counts its people and props.)

| On this page | |
|---|---|
| [Where sets are found](https://edgemodders.ai/wiki/edgedirector/sets.html#where-sets-are-found) | |
| [A new scene on a set](https://edgemodders.ai/wiki/edgedirector/sets.html#a-new-scene-on-a-set) | |
| [How the scene follows the set](https://edgemodders.ai/wiki/edgedirector/sets.html#how-the-scene-follows-the-set) | |
| [In the preview](https://edgemodders.ai/wiki/edgedirector/sets.html#in-the-preview) | |
| [In the game](https://edgemodders.ai/wiki/edgedirector/sets.html#in-the-game) | |

## Where sets are found

EDGEbuilder scenes (files ending in `.scene.json`) are listed in two views, each under a row named **EDGEbuilder scenes**:

| View | Lists |
|---|---|
| **Library** | The ones in your EDGE Library, in any folder of it. Save a scene to the Library in EDGEbuilder |
| **Project** | The ones in the open REDcode project's `source/scenes` folder |

Each row shows the scene's name and how many people and props it has. Scenes EDGEbuilder keeps only for itself ("This PC") are not listed: save them to the Library or the project first. Each view's refresh button looks again.

The **Sets** view lists the sets in use: each EDGEbuilder scene that one of the Desk's scenes plays on, with those scenes under it. It is empty until you make a scene on a set.

(Since 0.0.41. Before it the Sets view listed every EDGEbuilder scene, used or not.)

## A new scene on a set

Click the **+** on an EDGEbuilder scene in the Library or Project view, or on a set in the Sets view (**New Scene on This Set**). EDGEdirector makes a scene on the Desk and opens it, with one actor track for each person of the set, already standing where the set has them. The tracks are empty: a person with no clips stands idle.

**This fixes where the scene plays:** where the EDGEbuilder scene is in the world, not in front of V and not at a pin. Such a scene has no place of its own and no [viewpoint](https://edgemodders.ai/wiki/edgedirector/preview.html#the-viewpoint), and the set's people stand where the set has them. **Remove Set** frees it again.

A scene that has no set can be given one later, and a set can be taken off: **Choose Set...** and **Remove Set** are in the inspector's **Set** section. Tracks you added yourself stay.

You can also add actors who are not in the set. They stand at a [mark](https://edgemodders.ai/wiki/edgedirector/preview.html#marks) you type, and EDGEdirector never writes them into the set.

## How the scene follows the set

EDGEdirector reads a set and never changes it. People and props are placed and moved in EDGEbuilder.

| When | What happens |
|---|---|
| A person was moved in EDGEbuilder | Their actor's mark moves when the scene is next opened. It is one step that Undo takes back |
| A person was added to the set | The inspector's Set section offers to add them, as a new track each |
| A person was removed | Their track says so and keeps its clips and its place |
| The set's file cannot be found | The scene opens, says the set is missing, and keeps the places it last read |

An actor placed by the set cannot be moved in EDGEdirector: the inspector shows their mark as plain numbers and says to move the person in EDGEbuilder.

## In the preview

Each person stands at their place from the set, facing as placed. Each prop shows as a grey box of its size. The props' real shapes are not drawn yet.

## In the game

A scene on a set plays **where the set is** in the world, not in front of V. When it plays, the game app loads the set's props and its other people, and spawns the people the scene directs at their places. **Stop** removes all of it.

This has run only against a stand-in, not in the game, and only with a set file written by hand in EDGEbuilder's format. Treat it as untested.
