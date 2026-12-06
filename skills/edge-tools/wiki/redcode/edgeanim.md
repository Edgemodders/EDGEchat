<!-- Copied from EDGEweb's docs/wiki/redcode/edgeanim.md at c716dab 2026-12-05 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/redcode/edgeanim.html (reviewed 2026-12-02) -->

# EDGEanim

**EDGEanim** is a small app for [REDnode](https://edgemodders.ai/wiki/rednode/), the in-game half of REDcode's animations. You pick a character, spawn them in front of V, type what they should do and press **Generate**. [Uthana](https://uthana.com) makes the motion from your words on the game's own skeleton, and a minute or so later the character plays it in the running game, with no restart. It works for V too.

Every clip you make is kept. You can play it again later, open it in [REDcode's animation view](https://edgemodders.ai/wiki/redcode/animations.html), or pack it into a mod.

| | EDGEanim | [REDcode's animation view](https://edgemodders.ai/wiki/redcode/animations.html) |
|---|---|---|
| **Where** | In the game, over REDnode | In VS Code |
| **For** | Trying a motion on a character in the world, at once | Making clips, editing them on the [timeline](https://edgemodders.ai/wiki/redcode/animations.html#the-animation-timeline) and packing them into a mod |
| **Makes clips** | From words, with Uthana | From words, from a `.glb`, or from the game's own clips |
| **Needs** | REDnode, Codeware, REDbridge, an Uthana key | REDcode and REDbridge; an Uthana key only for words |

Both put their clips in the same place, the project open in REDcode, so a clip made in one shows in the other.

Get it on [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40375), where its page is titled Animation Tools so searches find it, or from REDcode's [releases page](https://github.com/Edgemodders/REDcode/releases) (its releases are named `edgeanim-v<version>`).

**Status:** 0.1.0, released on 2026-12-02, for game 2.5. Clips for NPCs passed a full test in the game, and clips for V passed theirs. V plays them in first person only for now.

| On this page | |
|---|---|
| [Install](https://edgemodders.ai/wiki/redcode/edgeanim.html#install) | What you need, where it goes, switching it on |
| [The window](https://edgemodders.ai/wiki/redcode/edgeanim.html#the-window) | Every part of it |
| [Try it: your first animation](https://edgemodders.ai/wiki/redcode/edgeanim.html#try-it-your-first-animation) | Make a medic wave at you |
| [Try it: an animation for V](https://edgemodders.ai/wiki/redcode/edgeanim.html#try-it-an-animation-for-v) | V waves, seen in first person |
| [Your clips in REDcode](https://edgemodders.ai/wiki/redcode/edgeanim.html#your-clips-in-redcode) | Where the clips go, and packing them into a mod |
| [Writing the words](https://edgemodders.ai/wiki/redcode/edgeanim.html#writing-the-words) | What works and what doesn't |
| [Good to know](https://edgemodders.ai/wiki/redcode/edgeanim.html#good-to-know) | Cost, rights, T pose, slopes, limits |

## Install

| You need | |
|---|---|
| REDnode 0.68.0 or later | [Install REDnode](https://edgemodders.ai/wiki/rednode/install.html) first. Clips for V need **REDnode 0.78.0 or later** |
| [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) 1.14 or later | Most players have it already |
| [REDbridge](https://edgemodders.ai/wiki/redbridge/) | It reads and writes the game's animation files. REDcode installs it, or REDnode's Mod Manager offers [Get REDbridge](https://edgemodders.ai/wiki/rednode/mod-manager.html#get-redbridge) |
| An Uthana account and its key | From [uthana.com](https://uthana.com). Set it once in REDnode's or REDcode's [Keys view](https://edgemodders.ai/wiki/redcode/settings.html#the-keys-view); the first Generate asks for it if it isn't set |
| REDcode, optional | Not needed to make and play clips. With a REDcode project open, the clips go into that project |

1. With the game closed, add the zip in EDGEdeck or Vortex and deploy, or extract it into the game folder. The app lands in `red4ext/plugins/REDnode/apps/edgeanim/`.
2. Start the game and load a save. Press **F10** and open REDnode's [Mod Manager](https://edgemodders.ai/wiki/rednode/mod-manager.html).
3. Select **EDGEanim**, switch it on, and allow what it asks for: **REDbridge** (to make the clips), **archives** (to swap them into the game) and the **Uthana key**.

To remove it, remove it in your mod manager, or delete the `edgeanim` folder. Your clips stay in their project.

## The window

(Screenshot on the wiki, "EDGEanim": The EDGEanim window over the game, with the Trauma Team medic spawned in front of V: the project line, Character, Make a clip with words typed in, and Custom animations listing two clips.)

| Part | What it does |
|---|---|
| **The project line** | "Clips go into …": the project open in REDcode, or the app's own project in `Documents\REDnode\EDGEanim` when REDcode is closed. The refresh icon in the title bar looks again, for example after you open REDcode |
| **Character** | Who to animate: the **Trauma Team medic (man)**, a **Corpo plaza man (man)** or **Corpo plaza woman (woman)**, **V (man's body)**, **V (woman's body)**, or **Another record…**, where you type a character record (`Character.…`) and pick its body, man or woman |
| **Spawn** | Puts the character 3 m in front of V, on the ground, facing V. For V it says V is already here |
| **Remove** | Takes the spawned character away |
| **What it shows** | Your words: what the character should do |
| **Model** | Uthana's model and its price a second: **3.0**, **3.0 Lite** or **3.0 Mini** |
| **Length** | How long the clip is, in seconds |
| **Name** | Optional. Left empty, the name comes from your words. A name that's taken gets `_2` |
| **In place** | Keeps the character where they stand: their travel across the floor is taken out, and the rest of the motion, sway and steps included, stays |
| **Upper body only** | Holds the legs still. For a wave, a shrug or a phone call |
| **Play when made** | Plays the clip as soon as it's made. On at first |
| **Generate, $0.50** | Makes the clip. The button shows the price for the model and length you picked. While it works, it shows a spinner, the stage and the time so far, with a progress bar and a line saying what it's doing. The other buttons wait until it ends |
| **Custom animations** | The clips made for this character's body, newest first, with their words. Pick one and **Play**; **Stop** returns the character to standing (or gives V back to you) |

## Try it: your first animation

About $0.50 on your Uthana account.

1. Load a save and stand V somewhere open and flat, such as a plaza.
2. In EDGEanim, pick **Trauma Team medic (man)** and press **Spawn**. The medic appears 3 m in front of V, facing you.
3. In **What it shows**, type `a man stands relaxed, raises his right hand and waves hello, then lowers it`. Leave **Length** at 5 s, and tick **Upper body only**.
4. Press **Generate, $0.50**. The first time, REDnode asks for your Uthana key: allow it.
5. Wait a minute or two while the button steps through its stages. Then the medic waves. The first time a clip plays, the game shows a short T pose first.
6. Under **Custom animations**, your clip is listed with your words. Press **Stop**, then **Play** to see it again.
7. Press **Remove** when you're done.

(Screenshot on the wiki, "A medic waving": In the game, the Trauma Team medic in front of V playing a made wave, with the EDGEanim window beside him.)

## Try it: an animation for V

Needs REDnode 0.78.0 or later. About $0.50.

1. Pick **V (woman's body)** or **V (man's body)**, whichever your V has. **Spawn** isn't needed: it says V is already here.
2. In **What it shows**, type `stands relaxed and stretches both arms above the head, then relaxes`, and press **Generate**.
3. When it's made, V plays it. You see it in first person, from V's eyes: V's arms rise into view.
4. Press **Stop**. V is yours again and can walk.

The game won't play an NPC's clip on V, so clips for V are made on V's own skeleton. Pick the body your V has: a clip made for the other body may play oddly.

## Your clips in REDcode

Each clip goes into the project's `source\archive\<mod>\anims\<name>\` folder, as `<name>.anims` with a `<name>.edgefab.json` beside it holding your words.

| With | The clips go into |
|---|---|
| REDcode open on a project | That project. If several REDcode windows have projects, the last one you used. Press the refresh icon after switching |
| REDcode closed | The app's own project, `Documents\REDnode\EDGEanim`. Open it in REDcode later like any project |

In REDcode, open the clip's `.anims` file to see it on a body in 3D, change it on the [timeline](https://edgemodders.ai/wiki/redcode/animations.html#the-animation-timeline), or [pack the project](https://edgemodders.ai/wiki/redcode/pack-install.html) into a mod. Clips you change in REDcode play changed in the game too, the next time you press **Play**.

## Writing the words

Uthana makes a motion for one body, standing on the ground. Each prompt gets a rule added that feet bear weight and don't float or slide.

| Works well | Doesn't work |
|---|---|
| Gestures: waving, pointing, shrugging, crossing arms | Two people together: hugs, handshakes, fights with a partner |
| Moving on the ground: stepping, turning, dancing, jumping | Floating, flying, climbing |
| Moods: nervous, tired, impatient | Holding or using a specific object (the hands move, but there's no prop) |
| A short order of events: "…then crosses his arms" | Very long chains of actions in a short length |

Say who it is ("a man", "a woman") and give the body a start, such as "stands relaxed". For arm-only motions, tick **Upper body only**, which keeps the legs still.

## Good to know

- **Cost.** Uthana charges about $0.10 a second of motion, on your account, only for a clip it finishes. The button shows the price before you press it.
- **Rights.** Paying Uthana customers own what they make. Uthana may train on what you send and get back.
- **The T pose.** The first time a clip plays on a character, the game shows a short T pose while it loads. Later plays don't.
- **Slopes.** The character is spawned on the ground under the spot in front of V, so slopes are fine.
- **V in first person.** REDnode has no third-person view to watch V yet, so V's clips are seen from V's eyes for now.
- **Clips that move.** A clip plays where the character stands. Walking somewhere isn't supported yet: **In place** keeps them on the spot.
