<!-- Copied from EDGEweb's docs/wiki/redcode/animations.md at c716dab 2026-12-05 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/redcode/animations.html (reviewed 2026-12-02) -->

# Animations: play, make and edit

An animation file (`.anims`) opens in REDcode on a 3D view of a body playing it. From there you can make new clips from your own words, change them on a timeline by grabbing a joint and dragging it, and pack them into a mod.

| On this page | |
|---|---|
| [The animation view](https://edgemodders.ai/wiki/redcode/animations.html#the-animation-view) | Playing a clip on a body, its muscles, root motion |
| [Synced sets](https://edgemodders.ai/wiki/redcode/animations.html#synced-sets) | Several characters' clips played together |
| [Making a clip](https://edgemodders.ai/wiki/redcode/animations.html#making-a-clip) | From words with Uthana, or from a GLB, for an NPC or for V |
| [Editing a made clip](https://edgemodders.ai/wiki/redcode/animations.html#editing-a-made-clip) | Steps: pin a sliding foot, turn the head, lay another clip on a hand |
| [The Animation Timeline](https://edgemodders.ai/wiki/redcode/animations.html#the-animation-timeline) | Tracks and blocks, grabbing a joint, Fist and Curl, game clips by words |
| [Try it: walkthroughs](https://edgemodders.ai/wiki/redcode/animations.html#try-it-walkthroughs) | Five short ones, from first clip to fist |
| [Edit in Blender](https://edgemodders.ai/wiki/redcode/animations.html#edit-in-blender) | Pose the clip in Blender, back in REDcode on save |
| [Keeping a clip](https://edgemodders.ai/wiki/redcode/animations.html#keeping-a-clip) | The EDGE Library, packing, the game |

To make clips while you play, in the game itself, see [EDGEanim](https://edgemodders.ai/wiki/redcode/edgeanim.html). Its clips land in the same project as REDcode's.

## The animation view

An `.anims` file opens on an **Animations** view. It lists the file's animations with their length, and plays the one you pick on its **rig**, the skeleton the animation moves.

The column at the side has three tabs, and a fourth, **Edit**, on a clip you made. Each has the column's whole height:

| Tab | Holds |
|---|---|
| **Clip** | The Make panel, to [make a clip](https://edgemodders.ai/wiki/redcode/animations.html#making-a-clip) |
| **Edit** | The Edit panel, to [edit a made clip](https://edgemodders.ai/wiki/redcode/animations.html#editing-a-made-clip). A clip you have edited opens on it |
| **Animations** | The file's animations, with their lengths, a **Use** button on each, and a [synced set](https://edgemodders.ai/wiki/redcode/animations.html#synced-sets) when there is one |
| **Bones** | Every bone of the rig as a tree, with a filter. A click selects the bone in the view |

What's on the view:

- A man's or a woman's animations play on the game's plain grey **base body**, and V's on **V's own body**. The toolbar says which rig and which body: `Rig man_base.rig`, `On Base male body`. Heads are meshes of their own, so the body has none.
- **Muscles** moves the body's muscle and twist helpers as the game does, so shoulders and chest keep their shape with the arms crossed. Turn it off to compare. The first animation on each body takes a few seconds longer while REDcode reads how the muscles move.
- Other rigs, such as a vehicle's, show **bones** only: lines and dots for the bones and joints.
- **Body** and **Bones** switch each on and off. **Frame** fits the view to the whole animation.
- **Root motion** moves the whole rig through the scene as the animation moves it, such as a soldier dropping from an AV and walking off, and the view follows. It's off at first, and REDcode remembers your choice.
- Under the view are the media buttons: jump to the beginning, step back a frame, play backward, stop, play forward, step forward a frame, jump to the end. **Play** and **Play Backward** turn into **Pause** while they play, and **Stop** goes back to the start. Beside them are a bar to drag through the animation, **Loop** and the speed.
- With the 3D view clicked, `Space` plays or stops, the arrow keys step a frame, and `Home` and `End` jump to the beginning and the end.
- On a character's [lip sync](https://edgemodders.ai/wiki/redcode/lipsync.html) set, **Open in Lip Sync** in the bar opens the Lip Sync editor at the picked clip's line.
- **Tree** shows the file's data; **Animations** goes back to where you were.
- A large file takes about a minute to open the first time, and is quick after that.

**Try it.** In Game Assets, filter for `synced__q001_00c__male_average` and open the `.anims`. Pick `synced__q001_00c_trauma_arrives_soldiers__land_v1__soldier_01`: the body crouches and drops, in place. Turn on **Root motion**: it travels about 14 metres, and the view follows it.

(Screenshot on the wiki, "The animation view": An .anims file open on the animation view: the base male body on the grid, the toolbar with Frame, Body, Bones, Muscles and Root motion and the rig and body names, and the side column's tabs (Clip, Animations and Bones on a game file) with the list of animations.)

## Synced sets

Some animations are one part of a moment several characters play together. The Trauma Team's landing, for example, is a clip for the AV and one for each soldier, each in its own `.anims` file. Pick such a clip, and a **Synced set** section under the list, in the **Animations** tab, names the others in the same folder, each with a colour and a tick.

- **Play the Set** turns on Root motion and plays them together on one clock, each on its own rig, placed where the game puts them. A row says **placed** once it is; hover it to see how. **Stop the Set** shows the one animation alone again.
- Play, pause, the time bar, Loop, speed, **Body**, **Bones** and **Frame** act on every member.
- Untick a member to hide it. The player's male and female files are alternatives: ticking one unticks the other.
- Turning **Root motion** off stops the set.

**Try it.** In the landing above, press **Play the Set**. The AV and the second soldier join. At the start both soldiers are inside the AV; at the end they stand on the ground out from it, about 4 metres apart.

(Screenshot on the wiki, "A synced set": The Trauma Team landing playing as a set: the AV's bones and two soldiers' bodies, and the Synced set section under the animation list with three ticked members marked placed.)

## Making a clip

You can make a new animation from words, with [Uthana](https://edgemodders.ai/wiki/glossary.html#uthana), an AI service that turns a sentence into motion. It lands straight on the game's own skeleton, ready to play. Uthana is paid, with your own key: you set it once in the [Keys view](https://edgemodders.ai/wiki/redcode/settings.html#the-keys-view).

The **Clip** tab holds the **Make** panel. It works on a man's or a woman's animations, or V's, with a project open; otherwise the panel says why. Under the heading **Make a Clip**, the clip picked in the list shows in yellow.

| In the panel | Does |
|---|---|
| The words | What the animation shows, such as "a man stands relaxed, then crosses his arms and taps his right foot" |
| Model | Uthana's model and its price: 3.0 and 3.0 Lite at $0.10 a second, 3.0 Mini at $0.075 |
| Length | 4 to 10 seconds; 5 at first |
| **In place** | No travel across the floor. On at first, because the game plays such clips where the character stands. The hips and feet still move as Uthana made them, so a dance or a shift of weight doesn't slide the feet |
| **Upper body only** | Holds the legs still, for arm motions such as a wave or a phone call |
| **As written** | Sends your words as they are. Off, Uthana first rewrites them into a description of the motion |
| **New Clip**, **Replace Clip** | A new clip in your project, or a clip that takes the place of the one picked in the list |
| **For** | Who a new clip is for: **Man (average)**, **Woman (average)**, **V (man)** or **V (woman)**. It starts on the open file's own rig, and is greyed for Replace Clip, which stays on the file's rig |
| Name | The new clip's name: small letters, digits and `_`. Left empty, it's made from your words |

**Generate** shows the price on its button, such as **Generate, $0.50**, and makes the clip with Uthana. You're charged only when it finishes. **From a GLB…**, beside it, does the same with a clip already on the game's rig, from Blender say, and costs nothing.

While a clip is made, the panel's inputs are off and the button shows a spinner, the stage and the time so far. A bar steps through the stages, and a notification follows them. It takes a minute or two. The new clip then opens in its own tab, playing on its body, with the Clip tab showing the words and how the clip was made, ready to make it again.

| You chose | You get |
|---|---|
| **New Clip** | The clip in a set of its own, `<mod name>\anims\<name>\<name>.anims` under Archive. Under Raw, in the same folder: the clip as a `.glb`, the motion as Uthana sent it (`.source.glb`), and a record, `<name>.edgefab.json`, that [EDGEdirector](https://edgemodders.ai/wiki/edgedirector/) and [EDGEfab](https://edgemodders.ai/wiki/edgefab/) read |
| **Replace Clip** | A copy of the game's whole set in your project, with your clip in place of the one you picked. The game plays yours wherever it played that one |

- **Clips for V.** The game won't play an NPC's clip on V, so **For: V (man)** or **V (woman)** puts the clip on V's own skeleton. It's made from the same Uthana motion, with V's hand and foot targets and first-person camera worked out from the body, and shows on V's body. To play it on V in the game, use [EDGEanim](https://edgemodders.ai/wiki/redcode/edgeanim.html#try-it-an-animation-for-v).
- A name that's taken gets `_2`. If you type the name of a clip you made before, REDcode asks first, before anything is paid: **Make It Again** (it keeps its id) or **Keep Both**.
- Every made clip faces the way the game's own clips do, and Uthana is asked for feet that stay on the ground. A foot that still slides a little can be pinned in [Edit](https://edgemodders.ai/wiki/redcode/animations.html#editing-a-made-clip).
- The same is in the Command Palette: **Generate an Animation with Uthana**, **Add a Clip from GLB** (also in the Project view's right-click menu on a `.glb`) and **Replace a Game Clip**.

(Screenshot on the wiki, "The Make panel": An animation view with the Clip tab open: the words typed in, the model and length, In place, Upper body only and As written, New Clip and Replace Clip, For and Name, and the Generate, $0.50 and From a GLB buttons.)

## Editing a made clip

A made clip is rarely exactly right: a foot slides a few centimetres, the head should turn, a hand should do something else. You change it in **steps**. The clip as made is kept, and the steps are applied to it each time, so any step can be changed or taken out later. Nothing is lost.

Open a made clip from your project (its set under `anims` in the Project view). There are two places to change it, and they share one list of steps: the **Edit** tab, a form with exact numbers, and the [Animation Timeline](https://edgemodders.ai/wiki/redcode/animations.html#the-animation-timeline) under the view, where you drag. A change in one shows in the other. Game clips can't be edited there; make a copy with **Replace Clip** or lay them on a made clip with [Use](https://edgemodders.ai/wiki/redcode/animations.html#using-a-game-clip).

| In the Edit tab | Does |
|---|---|
| The steps | The list of steps, in the order they apply. Click one to go to its time and fill the form with it, to change it (**Update Step**). ↑ and ↓ reorder; × takes one out |
| **Feet** | Each place a foot rests, and how far it slides there. **Pin** holds a foot that slides, lit when it slides more than 1 cm. **Pin All Sliding** adds a pin for each |
| **Add a Step** | A form for a new step, below. **Now** puts the playhead's time in a time box |
| **Apply** | Rebuilds the clip from the steps. The view comes back at the same moment, camera and speed. Steps not applied yet are shown in the accent colour |
| **Revert** | Back to the steps applied last, without rebuilding |
| **Undo**, **Redo** | The steps before the last Apply, and back again. Kept while VS Code runs |
| **Clear** | No steps: the clip as made, after **Apply** |
| **Edit in Blender** | Opens the clip in Blender. See [Edit in Blender](https://edgemodders.ai/wiki/redcode/animations.html#edit-in-blender) |

The steps:

| Step | Does |
|---|---|
| **Pin** | Holds a foot or a hand where it is from one time to another; the leg or arm bends to keep it there |
| **Key a bone** | Turns a bone at a moment (yaw, pitch and roll, in degrees), or moves a hand or foot (in cm), with an easing and a blend time. Pick the bone from the list, or click near its joint in the view with **Bones** on: a yellow dot marks it |
| **Layer another clip** | Lays another clip's motion on chosen bones only, such as the right arm or a hand, from a time, with a weight and a blend in and out. The other clip can be one you made or one of the game's on the same rig |
| **Trim** | Cuts the start or the end |
| **Loop** | Blends the end back into the start |

**Saved as you go.** Steps you change and haven't applied yet are kept in the clip's record as you make them. Close the tab before **Apply**, and they come back, still waiting for Apply, when you open the clip again. The status line says how many are waiting.

(Screenshot on the wiki, "The Edit tab": A made clip in the animation view with the Edit tab open: its steps in the list, the Feet with their slide in cm, Pin All Sliding (greyed when nothing slides), the Add a Step form for Key a bone with Head picked, Apply, Revert, Undo, Redo, Clear and Edit in Blender, and the seven media buttons under the view.)

## The Animation Timeline

On a made clip, the **Timeline** sits under the 3D view (the **Timeline** button in the view's bar hides it). It shows the clip as **blocks on tracks**, like a video editor, and the view plays the result live while you change it, with no rebuild until you press **Apply**.

| Part | What it is |
|---|---|
| **Tracks** | One lane each. The higher track wins where two change the same bone. A checkbox at each lane's left puts it in the clip or leaves it out |
| **Animation blocks** | A plain bar with a clip's name. Track 0 holds the clip as made. Other clips can go on other tracks, on all bones or a group such as the right arm (**On**), replacing what's below (**Replace**) or adding to it (**Add**), with a **Weight** |
| **Move blocks** | A pose you set by grabbing a joint, with its keys as diamonds. Click a segment between keys to pick how it eases into the key |
| **Blend blocks** | Hatched. They carry the pose smoothly from one block into the next |
| **The ruler** | Seconds and frames, the playhead (click or drag to scrub), red **jump** ticks where the pose would snap (click one to add a blend there), and the **end marker** ▼ (drag it to make the clip shorter or longer) |
| **Steps lane** | The Edit tab's other steps (pins, keys, layers, trim, loop) as marks. Click one and **Edit It** to open it in the form |
| **The bar** | **Add…**, **Apply**, Undo and Redo for the timeline, **Fit**, and the selected block's settings |

### Grabbing a joint

Click near a joint in the 3D view to grab it. Its buttons show in the view's top-left corner:

| Button | Does |
|---|---|
| **Move** (W) | Drag the arrows. A hand or foot moves and its arm or leg bends after it. Only for a hand, a foot, the root or the hips |
| **Turn** (E) | Drag the rings to turn the bone. A finger, the spine, a forearm or the head only turns |
| **Curl** | On a finger: bends that finger's joints together. Drag right to close, left to open |
| **Fist** | On a hand or a finger: closes or opens the whole hand, fingers and thumb |
| **Let Go** (Esc) | Lets the joint go |

A drag sets a **key at the playhead**. If a move block for that bone is under the playhead, the key goes in it. Otherwise REDcode makes a new move around the playhead (1 s either side) on a free track, with a short blend after it, so the body flows back into the motion instead of snapping.

The **Bones** tab finds a bone by name: type in its filter, click a bone, and it's selected in the view. **Add Clip** there puts a short move and its blend for that bone on the selected track, at the time marker.

### Working with blocks and tracks

| To | Do |
|---|---|
| Move a block in time | Drag it sideways. It stops at its neighbours |
| Make it shorter or longer | Drag an edge |
| Move a key | Drag its diamond |
| Split a block | Put the playhead in it and press **S** |
| Delete a block | Select it and press **Delete** |
| Copy and paste | **Ctrl+C**, **Ctrl+V** (pastes at the playhead) |
| Undo | **Ctrl+Z** and **Ctrl+Y**, or ↶ and ↷ in the bar |
| Add a track | Right-click a lane, **New Track Above** or **New Track Below** |
| Remove a track | Right-click it, **Remove Track**; or click an empty part of its lane and press **Delete** |
| Move a block to another track | Right-click it, **Move Clip Up** or **Move Clip Down**; or drag it onto a track with room |
| Change which track wins | Drag a track by its empty space, up or down |
| Play one track alone | Right-click it, **Only This Track**; **All Tracks** brings the rest back |
| See the whole clip | **Fit**. Ctrl+wheel zooms, Shift+wheel scrolls time, the wheel scrolls the tracks |

Snap is to frames, block edges, the playhead and the end. Hold **Alt** to drag without it.

### Adding blocks

**Add…** in the bar puts a block at the playhead:

| Add… | Puts in |
|---|---|
| **Move (pose a bone)** | An empty move for the grabbed bone, else the right hand |
| **Blend** | A blend |
| **Animation: a made clip…** | Another clip you made |
| **Animation: a game clip…** | One of the game's 146,000 clips, [found by words](https://edgemodders.ai/wiki/redcode/animations.html#using-a-game-clip) |
| **Animation: this clip as made** | The clip as made again, on a new track |

### Using a game clip

The game's own clips are a good source of hand poses, gestures and small movements.

- **By words:** **Add…**, **Animation: a game clip…**, and type words such as `fist`, `wave` or `phone call`. Clips whose rig fits the body come first, with their length. A click fills the form, **Add** puts it at the time marker, and **Open** shows it on its own body in a tab. The first search offers **Read Clips**, which reads the game's 14,000 animation files once. That takes about two minutes, and again after a game patch.
- **From another file:** open any `.anims`, and in its **Animations** tab press **Use** on a clip. It goes on the timeline of the made clip you last worked on, at its time marker, on a new track.

Set **On** to a group, such as the right hand, to lay the clip on those bones only.

When it looks right, press **Apply**. REDcode rebuilds the clip from the timeline and the steps, and the clip as made is still kept.

(Screenshot on the wiki, "The Animation Timeline": A made clip with a hand grabbed (Move, Turn, Fist, Let Go in the view's corner; Curl shows on a finger) and the Timeline under it: the clip as made on track 0, the hand's move with keys and its hatched blend on track 1, the playhead and the end marker.)

## Try it: walkthroughs

Each starts from a made clip open in its tab. If you don't have one yet, do the first.

### Make your first clip

About $0.50 of Uthana credit.

1. Open a project. In Game Assets, filter for `stand__2h_on_sides` and open `generic_male_average__stand__2h_on_sides__01.anims`.
2. Click the **Clip** tab. Type `a man stands relaxed, then crosses his arms and taps his right foot`.
3. Leave **For** on Man (average) and **New Clip** picked, and press **Generate, $0.50**.
4. In a minute or two, the new clip opens in its own tab and plays. The Project view shows its set under `anims`.

### Stop a foot sliding

1. On your made clip, click the **Edit** tab. Under **Feet**, a lit **Pin** marks a foot that slides more than 1 cm.
2. Press **Pin All Sliding**, then **Apply**.
3. The Feet now read near 0 cm, and the feet stay put when it plays.

### Raise a hand on the timeline

1. Stop the clip at about 2 s.
2. Click the right wrist in the view. **Move** is lit in the corner.
3. Drag the green arrow up. The hand rises and the arm bends after it. A **Right Hand** move appears on the timeline around the playhead, with a blend after it.
4. Press **Play**: the hand rises into the key, holds, and blends back into the motion.
5. Click **Turn** in the corner and drag a ring to turn the hand at the same moment.
6. Press **Apply**.

### Make a fist

1. Put the playhead where the hand should close.
2. Click the right wrist to grab it.
3. Drag **Fist** in the view's corner to the right. The hand closes, as one move on all its finger bones.
4. To bend one finger only, grab a finger joint and drag **Curl**.
5. Press **Apply**.

### Lay a game clip on a hand

1. **Add…**, **Animation: a game clip…**. The first time, press **Read Clips** and wait about two minutes.
2. Type `fists`. Pick one of the photo mode poses, such as `idle__fists`, which hold a hand pose in a single frame.
3. Press **Add**. It lands at the time marker, on a new track.
4. In the bar, set **On** to the right hand, so only the hand takes the pose.
5. Drag the block's edges to hold the pose as long as you want, and click a red jump tick to blend into it.
6. Press **Apply**.

## Edit in Blender

**Edit in Blender**, in the Edit tab, opens the clip as it plays now, steps and all, on the base body in [Blender](https://edgemodders.ai/wiki/redcode/other-tools.html#blender), at 30 frames a second with the clip's frames as Blender's range. Pose it there and key what you change.

- Each time you save in Blender (`Ctrl+S`), what you saved becomes the clip's **new start**: REDcode fits it onto the rig, folds the steps into it and empties the list, and the view here rebuilds in place.
- **Undo** in the Edit tab brings back the clip before Blender, with its steps. **Redo** takes the Blender version again.
- While Blender is open, a **Blender** item shows in the status bar. Closing Blender ends the watch.
- The clip has a key on every frame, so a key you add on one frame changes that frame only: a one-frame flick. Delete the bone's keys around the moment first, or key a few frames.

## Keeping a clip

| To | Do |
|---|---|
| Use it in another project, or in EDGEdirector | Right-click the clip's `.anims` or its record in the Project view, **Add to Library**. It becomes one animation item in the [EDGE Library](https://edgemodders.ai/wiki/library.html). The same clip again offers **Update It**, and **Add to Project** from the Library brings it back as a made clip |
| Put it in a mod | [Pack the project](https://edgemodders.ai/wiki/redcode/pack-install.html). A **Replace Clip** plays wherever the game played the clip it replaced. A new clip needs something to play it, such as a scene in [EDGEdirector](https://edgemodders.ai/wiki/edgedirector/) or [EDGEanim](https://edgemodders.ai/wiki/redcode/edgeanim.html) |
| See it in the game now | With [EDGEanim](https://edgemodders.ai/wiki/redcode/edgeanim.html) running, pick the clip under **Custom animations** and press **Play**. It packs and swaps the project in first |

Assistants can do all of this too, through REDcode's MCP server: make a clip, read its steps and edit them. See [Assistants and MCP](https://edgemodders.ai/wiki/redcode/assistants.html).
