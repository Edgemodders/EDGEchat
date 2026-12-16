<!-- Copied from EDGEweb's docs/wiki/rednode/world.md at 7ba6d1b 2026-12-16 by tools/sync-docs.mjs. Do not edit here: change it in EDGEweb. -->
<!-- Live page: https://edgemodders.ai/wiki/rednode/world.html (reviewed 2026-12-15) -->

# The world: objects, scenes and pins

The `world` part of the `rednode` package puts things into the running game: a prop, a person, a whole scene, or a labelled pin over a place. It can also animate the people you spawn, and V, set the weather, and read a skeleton's live pose. EDGEbuilder, EDGE's world builder, is built on it.

| On this page | Needs | Status |
|---|---|---|
| [Your first object](https://edgemodders.ai/wiki/rednode/world.html#your-first-object), [Spawning](https://edgemodders.ai/wiki/rednode/world.html#spawning), [Moving, removing and watching](https://edgemodders.ai/wiki/rednode/world.html#moving-removing-and-watching) | [Codeware](https://github.com/psiberx/cp2077-codeware) 1.14 or later | Passed in game |
| [Objects far from V](https://edgemodders.ai/wiki/rednode/world.html#objects-far-from-v) | Codeware; REDnode 0.58.0 or later | Passed in game with boxes. Heavier objects and people are untried |
| [Scenes, and what's near V](https://edgemodders.ai/wiki/rednode/world.html#scenes-and-whats-near-v) | Codeware | Passed in game |
| [Animations on people you spawn](https://edgemodders.ai/wiki/rednode/world.html#animations-on-people-you-spawn) | Codeware; REDnode 0.67.3 or later. [Your own workspots](https://edgemodders.ai/wiki/rednode/world.html#your-own-workspots) also need REDbridge and two permissions | Passed in game |
| [Lines spoken by people you spawn](https://edgemodders.ai/wiki/rednode/world.html#lines-spoken-by-people-you-spawn) | Codeware; REDnode 0.97.0 or later; REDbridge and two permissions | Experimental. Passed in game on 2.51 |
| [V as an actor](https://edgemodders.ai/wiki/rednode/world.html#v-as-an-actor) | Codeware; REDnode 0.81.0 or later. A workspot written for V also needs REDbridge and two permissions | Passed in game. The scene tier option is experimental |
| [Weather](https://edgemodders.ai/wiki/rednode/world.html#weather) | REDnode 0.67.3 or later; 0.98.1 or later on game 2.51 | Passed in game, on 2.5 and 2.51 |
| [The world's own objects](https://edgemodders.ai/wiki/rednode/world.html#the-worlds-own-objects) | REDnode 0.97.0 or later on game 2.51. Streaming round another point needs the `stream` permission | Experimental. Passed in game on 2.51 |
| [Bones](https://edgemodders.ai/wiki/rednode/world.html#bones) | Codeware; REDnode 0.81.0 or later | Passed in game |
| [Places by name](https://edgemodders.ai/wiki/rednode/world.html#places-by-name) | REDnode 0.84.0 or later; REDbridge for places far from V | Passed in game |
| [Pins](https://edgemodders.ai/wiki/rednode/world.html#pins) | REDnode 0.59.1 or later. Styles, pins on objects and `label` need 0.62.4; `goTo` and pin sets 0.65.3 | Passed in game |

New to calling the game? Read [The game API](https://edgemodders.ai/wiki/rednode/game-api.html) first: every call here needs `await`.

Words used here: an **entity** is one object in the game's world: a prop, a person, a car. A **mesh** is a 3D shape, a `.mesh` file. A **template** is an `.ent` file, the game's recipe for an entity. A **component** is one part attached to an entity, such as a mesh or a light. See the [glossary](https://edgemodders.ai/wiki/glossary.html).

## Your first object

This spawns a cardboard box three metres in front of V. Without Codeware the calls fail and say so, so add it to your manifest:

```json
"requires": { "codeware": ">=1.14" }
```

```js
import { api, game, world } from 'rednode';

// A place a few metres in front of V.
async function inFront(metres) {
  const player = await api.GetPlayer(game.instance);
  if (!player) throw new Error('No player: load a save first');
  const p = await player.GetWorldPosition();
  const f = await player.GetWorldForward();
  return { x: p.X + f.X * metres, y: p.Y + f.Y * metres, z: p.Z };
}

const { id } = await world.spawn({
  mesh: 'base\\environment\\decoration\\containers\\packaging\\cardboard_box\\cardboard_box_a_closed.mesh',
  position: await inFront(3),
});
console.log('Spawned', id.hash);
```

| Do | You should see |
|---|---|
| Load a save, stand somewhere open, and run the code (in a Node mod, or line by line in the [Console](https://edgemodders.ai/wiki/rednode/game-api.html#try-it-in-the-console)) | A closed cardboard box on the ground three metres ahead of V, within about a quarter of a second |
| Run `await world.move(id, await inFront(6))` | The box jumps to six metres ahead |
| Run `await world.remove(id)` | The box is gone |
| Switch your mod off instead | The box goes too: REDnode removes what a package spawned when it stops |

(Screenshot on the wiki, "A spawned box": Gameplay with a closed cardboard box standing on the street three metres in front of V.)

The `inFront` helper and the mesh path come from the **World test** sample in REDnode's repo, which passed in game. The paths use double backslashes because `\` is a special character in JavaScript text.

## Spawning

`world.spawn(options)` makes one entity and gives back `{ id }` once it is in the world. What it makes depends on the options:

| You give | You get |
|---|---|
| `mesh`, with optional `meshAppearance` and `scale` | A prop with just that mesh. The simplest form |
| `record: 'Character.CitizenRichFemale'` | A person, from a `Character.*` TweakDB record. They stand where placed and stay friendly to V. `npc: false` leaves the game's own behaviour |
| `template`, with optional `components` | An entity from an `.ent` file, with extra parts you built with `api.$new` attached |

Every form takes:

| Option | Does |
|---|---|
| `position` | Where: `{ x, y, z }` in the world's metres |
| `yaw` | Which way it faces, in degrees around the vertical axis |
| `keep: true` | Keeps it in the save. It comes back about 8 seconds after that save loads; the delay is expected |
| `wait: false` | Gives the id back as soon as the entity is made, without waiting for it to be in the world. For an object far from V, or one still loading |
| `label: 'Name'` | Puts a [pin](https://edgemodders.ai/wiki/rednode/world.html#pins) on it that follows it |
| `workspot: '<path>.workspot'` | For a person: gives them one of the game's workspots to play. See [Animations on people you spawn](https://edgemodders.ai/wiki/rednode/world.html#animations-on-people-you-spawn) |

If the object isn't in the world in time, the call fails, and REDnode removes the object first, so a failed spawn leaves nothing behind.

A person, and a template with a mesh attached:

```js
await world.spawn({ record: 'Character.CitizenRichFemale', position: await inFront(2) });

const mesh = await api.$new('entMeshComponent', {
  name: 'my_marker',
  mesh: 'base\\environment\\ld_kit\\marker.mesh',
  meshAppearance: 'default',
});
await world.spawn({
  template: 'base\\gameplay\\loot\\containers\\common_suitcases\\appearances\\suitcase_small_placeholder.ent',
  position: await inFront(4),
  components: [mesh],
});
```

## Moving, removing and watching

| Call | Does |
|---|---|
| `world.move(id, position, orientation?, yaw?)` | Moves it, and optionally turns it: `yaw` in degrees, or a full `orientation`. Since 0.97.0 a person moves for good, by their AI's own teleport: one in a workspot leaves it, is moved and plays it again there, and the call answers once they stand there (about 1 to 4 s) |
| `world.remove(id)` | Removes it |
| `world.spawned()` | Lists what your package spawned, each with `attached`: whether it's in the world now |
| `world.ray(from, to, { groups })` | Where a line first meets the world's collision, with the group that stopped it. `groups` takes the game's own collision group names (default `Static`); objects baked by EDGEbuilder are in `Dynamic`. Since 0.73.1 |
| `world.entity(id)` | The entity as a game object, to call its methods through `api`. `null` once it's gone |
| `world.on(name, fn)` | Runs your function when an entity is created (`Entity/Initialize`), enters the world (`Entity/AfterAttach`) or leaves it (`Entity/Detach`) |
| `world.watch(id)` | Starts those events for an entity your package didn't spawn |
| `world.available()` | True when Codeware is installed and a save is loaded |

## Objects far from V

Most mods never need this. It is for editors whose camera leaves V.

The game normally brings a spawned object into the world only while V is around. An object 300 m away never shows, and `wait: false` only holds on to it until V gets near. To have it there anyway, ask the game to keep it spawned:

```js
const { id } = await world.spawn({
  mesh: 'base\\environment\\ld_kit\\marker.mesh',
  position: { x: p.x + 300, y: p.y, z: p.z }, // p: V's position
  alwaysSpawned: true,
  wait: false,
});
```

In REDnode's test it worked at 300 m, 1 km and 4 km, and the objects stayed with V 5 km away. 200 boxes took about 46 ms each to ask for, with a steady frame rate. Heavier objects and people are untested.

| Good to know | |
|---|---|
| It stays for the whole session | Wherever V goes, until you remove it. Remove what you no longer show |
| Scenes | `world.load(scene, { wait: false, alwaysSpawned: true })` does it for every object of a scene |
| A camera you fly with | Needs the option too, if V can be far from it |

## Scenes, and what's near V

| Call | Does |
|---|---|
| `world.load(scene, options)` | Loads an EDGEbuilder scene into the running game: its meshes, entities and people, but not lights yet. Pass a `.scene.json` file's path in your package, or the scene itself. Loading a scene of the same name again replaces it. It gives back what it spawned and what it skipped, with the reason. Since 0.70.0, `kinds` loads only some kinds of object, such as `{ kinds: ['npc'] }` for a scene whose props are already baked into the game, and `skip` leaves out objects by their id in the scene. Since 0.75.0 it also reads scene format 3, the scenes that change the game's own world, such as a door taken away: their objects load as before, the changes to the game's own objects are not made yet, and the answer's `notes` say how many were left out |
| `world.unload(name)` | Removes what `world.load` spawned for that scene |
| `world.near({ radius, files, uses })` | The entities near V, nearest first (within 15 m unless you give `radius`), with each one's class, distance and appearance. With `files: true`, the files each one uses; with `uses`, only the entities that use one of the files you name |
| `world.files(entity)` | The files one entity uses: its template and everything its components name, as path [hashes](https://edgemodders.ai/wiki/glossary.html) |
| `world.onRespawn(fn)` | Tells you when an [archive swap](https://edgemodders.ai/wiki/rednode/more-apis.html#swapping-archives-into-the-running-game) made REDnode spawn one of your entities again, with its old and new id |

```js
const r = await world.load('scenes/my_alley.scene.json');
console.log(r.spawned.length, 'spawned', r.skipped);
// later
await world.unload(r.name);
```

**Try it in the Console:** stand near some people or cars and type `await world.near({ radius: 10 })`. You should see a list with each entity's class and its distance in metres.

The **World objects test** sample in REDnode's repo has a button for each of these.

## Animations on people you spawn

A **workspot** is the game's file (`.workspot`) that tells a person what to do in one spot: stand with arms crossed, lean on a wall, sit. Give one to a person when you spawn them, then play it. This uses `inFront` from [Your first object](https://edgemodders.ai/wiki/rednode/world.html#your-first-object):

```js
import { world } from 'rednode';

const { id } = await world.spawn({
  record: 'Character.trauma_team_paramedic',
  position: await inFront(3),
  workspot: 'base\\workspots\\common\\ground\\generic__stand_ground_arms_crossed__stand_around__02.workspot',
});
const r = await world.useWorkspot(id);
console.log(r.started ? 'Playing' : `Not started: ${r.why}`);
```

| Do | You should see |
|---|---|
| Load a save, stand somewhere open, outside combat, and run the code | A Trauma Team paramedic 3 m ahead, who crosses their arms and holds the pose, and `Playing` in the log |
| Run `await world.workspotState(id)` | `inWorkspot` true, and the workspot's path |
| Run `await world.stopWorkspot(id)` | The paramedic leaves the pose |

| Call | Does |
|---|---|
| `world.spawn({ record, workspot })` | Spawns a person who carries the workspot |
| `world.useWorkspot(id, { workspot?, at?, entry? })` | Plays it, where the person stands (`at: "here"`, the default) or at the workspot's own place (`"workspot"`). Another `workspot` spawns the person again in the same place, carrying it, and gives back the new `id`. `entry` jumps to one animation by name, at once |
| `world.workspotState(id)` | Whether the person is in the workspot, which one, and whether it is starting, ending or playing |
| `world.stopWorkspot(id)` | Ends it, quickly by default. `{ fast: false }` lets the game end it its own way |

| Good to know | |
|---|---|
| The game's workspots | Gameplay workspots, the poses and loops people use in the streets, loop. A quest's workspot plays once, briefly, after a moment in a T pose. To loop a quest's animation, [write your own workspot](https://edgemodders.ai/wiki/rednode/world.html#your-own-workspots) |
| Bodies | A workspot made for a man's body plays only on one, and the other way round. When one doesn't start within 2 seconds, `why` says to check the path and the body |
| Assistants | Claude Code and REDagent can do the same through REDnode's [MCP server](https://edgemodders.ai/wiki/rednode/agents.html): `workspot` on `world_spawn`, then the `world_animate` tool. Both ask you first |

### Your own workspots

For directing a scene, as EDGEdirector does: write a workspot that holds the animations you choose, from any of the game's animation sets, quest ones too. REDnode writes the file with [REDbridge](https://edgemodders.ai/wiki/redbridge/) and swaps it into the running game with [REDswap](https://edgemodders.ai/wiki/rednode/redswap.html), so your package needs the `bridge` and `archives` permissions.

```js
import { world } from 'rednode';

const SET = 'base\\animations\\npc\\generic_characters\\male_average\\interactive_scene\\';
const ws = await world.writeWorkspot('director', {
  clips: [
    { set: SET + 'generic_male_average__stand__2h_on_sides__01.anims', anim: 'stand__2h_on_sides__01', name: 'stand' },
    { set: SET + 'generic_male_average__stand__arms_crossed_front__01.anims', anim: 'stand__arms_crossed_front__01', name: 'crossed' },
  ],
});
const { id } = await world.spawn({ record: 'Character.trauma_team_paramedic', position: await inFront(3), workspot: ws.path });
await world.useWorkspot(id);           // starts with the first clip, "stand"
await world.jumpWorkspot(id, 'crossed');
```

| Call | Does |
|---|---|
| `world.writeWorkspot(name, { clips, rig?, swap? })` | Writes a workspot with your clips and swaps it into the running game. Each clip is an animation set's path (`set`), the animation's name in it (`anim`) and a `name` to jump to it by. Each loops until you move on; `loop: false` plays it once and goes on to the next. `rig` is the body the clips are for: a man's by default, so a woman's clips need `woman_base.rig` and a woman. Gives back the workspot's `path` and its entries |
| `world.jumpWorkspot(id, name)` | Moves the person to another clip at once, with a smooth blend. Gives `false` when the person isn't playing the workspot yet: call `world.useWorkspot` first |

| Good to know | |
|---|---|
| Time | The first write took about 30 seconds in REDnode's test, with REDbridge's start. Write before the scene, not during it |
| A T pose, once | Each person shows a brief T pose the first time they play a written workspot. Start it while they are out of view |
| What a clip can't do | A clip has no in or out point, speed or repeat count. To cut one short, jump to the next on a timer of your own |

## Lines spoken by people you spawn

Experimental, since 0.97.0, for scene tools such as EDGEdirector. A person your package spawned says a line, with voice, lips and subtitle, while a written workspot keeps their body acting.

| Call | Does |
|---|---|
| `world.speakSetup({ slots, line? })` | Installs REDnode's speaking slots into the game, once: written on your PC from the game's files through REDbridge. **Restart the game after it**: the game reads its lines only at its start |
| `world.speak(person, { set, clip, wem, seconds })` | The person says a line made of files on disk: a lip sync set with its clip (REDcode's Animation Tools make one) and the voice as a `.wem`. REDnode puts them into a slot, swaps it in and plays it, and answers once the line has been spoken |
| `scenes.play(fact, { people, timeoutMs })` | Starts one of your mod's own scenes by its quest fact (EDGEquest writes them), and answers when it ends. It refuses before starting when a person the scene needs isn't in the world, since a line with its speaker missing crashes the game |

| Good to know | |
|---|---|
| Permissions | `world.speak` and `world.speakSetup` need **bridge** and **archives**, allowed in the [Mod Manager](https://edgemodders.ai/wiki/rednode/mod-manager.html#permissions) |
| The subtitle | Shows "…" for now |
| Who is found | Every person `world.spawn` makes carries a tag of its own, which the slots' scenes find them by |

## V as an actor

Since 0.81.0 the same calls play a workspot on **V**: pass `"player"` in place of a person's id. It is for directing V in a scene, as EDGEdirector does, or for watching an animation on V, as REDcode's [EDGEanim](https://edgemodders.ai/wiki/redcode/edgeanim.html) does. The workspot can be one of the game's own player workspots, or one you write with `world.writeWorkspot` on V's skeleton.

```js
import { world } from 'rednode';

const r = await world.useWorkspot('player', {
  workspot: 'base\\workspots\\player\\ground\\player__stand__dance__01.workspot',
});
console.log(r.started ? 'V is dancing' : `Not started: ${r.why}`);
// later
await world.stopWorkspot('player');
```

| Do | You should see |
|---|---|
| Load a save, stand on open flat ground, outside combat, and run the code | V dances, seen in first person, and `V is dancing` in the log. When the dance ends, V walks again |
| Run `await world.workspotState('player')` while it plays | `inWorkspot` true, the workspot's path, and `tier` |

| Call with `"player"` | Does |
|---|---|
| `world.useWorkspot("player", { workspot, entry?, camera?, tier? })` | Plays the workspot on V where V stands. `entry` starts at one animation by name. `camera: false` holds the view still; by default the player can look round. A second call replaces the first |
| `world.jumpWorkspot("player", name)` | Moves V to another animation at once. `false` when V isn't in a workspot your package started |
| `world.workspotState("player")` | As for a person, plus V's scene tier |
| `world.stopWorkspot("player")` | Ends it and gives V back |
| `world.stopWorkspot("player", { atEnd: true })` | Since 0.98.1, experimental. Lets the animation V is playing finish first (for a looping one, the loop V is in), then gives V back. Jump to the animation by name first, so REDnode knows which one is playing |

**V is always given back:** when the workspot ends by itself, at `stopWorkspot`, when a save loads, and when your package stops, crashes or is switched off. REDnode takes V out of the workspot before it removes anything else your package spawned.

| Good to know | |
|---|---|
| First person | V plays it in first person, so you see V's arms. A third-person view of V acting passed a test as a spike, and is not a call yet |
| V's own workspots | Write them on V's skeleton: `rig: 'base\\characters\\entities\\player\\player_woman_skeleton.rig'`, or `player_man_skeleton.rig` for a man's body, with clips from V's own animation sets under `base\animations\player\`. See [Your own workspots](https://edgemodders.ai/wiki/rednode/world.html#your-own-workspots) |
| `restrictions` and `blockAim`, experimental, since 0.98.1 | Keep the player from breaking the scene without raising the tier, so the view stays with the animation's own camera. `restrictions: ['GameplayRestriction.NoCombat']` stops V drawing, swapping or firing a weapon; `blockAim: true` stops aiming, which no restriction does and which would take a phone out of V's hand. Both are lifted whenever V is given back, and a save made meanwhile doesn't keep them |
| `tier`, experimental | Raises V's **scene tier** while the workspot plays, as the game's own scenes do, from 2 to 5. At tier 3 the player can look round but can't walk V out of it or draw a weapon; tiers 4 and 5 only shifted the view slightly in the test. It goes back to tier 1 when V is given back |

## Weather

On game 2.51 this needs REDnode **0.98.1** or later: 0.97.0 refuses the calls there, and the MCP tools `world_weather` and `world_weather_set`, with the reason.

Set the weather and hold it, as a quest does, then give it back:

```js
import { world } from 'rednode';

const now = await world.weather();                          // the weather now, and every state
console.log(now.states);
await world.setWeather('24h_weather_rain', { blend: 10 });  // rain, coming in over 10 s, held
// later
await world.resetWeather();                                 // back to the weather from before
```

**Try it in the Console:** stand V outdoors and type `await world.setWeather('24h_weather_rain', { blend: 10 })`. The rain comes in over a few seconds. Then type `await world.resetWeather()`: over about 10 seconds the sky goes back to what it was.

| Call | Does |
|---|---|
| `world.weather()` | The weather now, whether the game's cycle runs it or someone holds it (and who), and every weather state the world has |
| `world.setWeather(state, { blend? })` | Sets a weather and holds it until it is given back. `state` is one of the world's states, such as `24h_weather_rain`, or a `WeatherPresets` record, such as `"WeatherPresets.Fog"`. `blend` is how long the change takes, in seconds |
| `world.resetWeather()` | Gives it back: blends over 10 seconds to the weather from before your first set, then lets the game's cycle carry on. If a quest held the weather, it goes back to the quest |
| `world.resetWeather({ restore: false })` | Only lets go. The weather then stays as it is until the game's cycle moves on, which can take minutes |

| Good to know | |
|---|---|
| When your mod stops | REDnode gives the weather back the same way. The Console is a package too: closing it gives back what you set from it |
| Saves | REDnode lets go of a weather it held when a save made meanwhile loads. In one check on 0.98.1 it missed: if the sky stays stuck after a load, `await world.resetWeather()` in the Console lets go |
| Needs | No permission. V must be in the world |
| Assistants | `world_weather` reads the weather without asking; `world_weather_set` sets it or gives it back, and asks first |
| How | The game has no script call for the weather. REDnode does what the game's own quest weather does |

## The world's own objects

Experimental, for editors such as EDGEbuilder. Everything above is about what your package spawns. Most of the game's own world (buildings, benches and bins, decals on the ground, lights) isn't made of entities but of **nodes**, placed in **sectors**: the pieces the world streams in as V moves. `world.pick` finds those nodes along the camera's view, and since 0.97.0 the doors, people and cars it hits too. Since 0.97.0 this runs on game 2.51.

```js
import { world } from 'rednode';

await world.nodeRegistry();                  // starts the record: load a save after this
// ... once the save has loaded, aim the camera at a bench
const { hits } = await world.pick();
console.log(hits[0]?.kind, hits[0]?.id);
await world.highlight(hits[0].id);           // the game's own outline on it
await world.setVisible(hits[0].id, false);   // hidden for the session
```

| Call | Does |
|---|---|
| `world.nodeRegistry()` | Starts REDnode's record of the world's nodes and says how many it knows. Only sectors that load after the first call are known, so load a save after it |
| `world.pick({ max?, limit?, kinds?, exclude?, groups? })` | The nodes along the camera's view, what you aim at first. Each has its kind, its sector and node, and an `id` that stays the same each time its sector loads. `physicsHit.object` says what the line hit: an entity (a door, a person, a car), a node, or a shared collision. `exclude` leaves node kinds out; `groups` are the collision groups the line stops at (by default Static, Dynamic, Vehicle, AI and Ragdoll) |
| `world.nodeKinds()` | The node kinds the registry has seen, for `kinds` and `exclude` |
| `world.nodes({ at?, radius?, kinds?, exclude? })` | The nodes around a point, nearest first (the camera by default, 30 m) |
| `world.lookup(text)` | A node by its id, its node reference (`#name` as quest files give it, `$/...`) or its global id |
| `world.node(id)` | One node again, or `null` when its sector isn't loaded |
| `world.highlight(id)`, `world.highlight(id, null)` | Outlines a node, or a whole entity by its id, with the game's own highlight, or takes the outline off |
| `world.setVisible(id, false)`, `world.setVisible(id, true)` | Hides a node or an entity for the session, even when it streams out and back in, or shows it again. A hidden door comes back as a working door after a save load |
| `world.observer(point)`, `world.observer(null)` | Makes the game load the world round another point too, such as an editor's free camera, while V's own area stays loaded; `null` gives it back. Needs the **stream** permission: one package at a time, and the launcher shows a STREAM line with **End** while it lasts |
| `"worldNodes": true` in `rednode-app.json` | Starts the registry with the game while your package is on, so it knows the sectors from the first load |

**A scene's removals.** An EDGEbuilder scene (format 3) can list game objects to remove. `world.load` hides them through this registry and answers `removed` and `pending` (those hidden when their area loads); `world.unload` shows them again, and so does your package stopping. `edits: false` leaves them out.

| Good to know | |
|---|---|
| What passed on game 2.51 | Picking, outlining and hiding benches, bins, dumpsters, a parked car and a person; lists and lookups; a scene's removals; V's apartment door hidden across a save load and back as a working door; the world streamed 1 km ahead with V still standing |
| Not yet | A field of copies (instanced meshes, foliage) shares one box |
| Cost | A pick takes about 40 to 80 ms, the first one after a load too. Pick on a click, not every frame |
| For assistants | The MCP tools `world_pick`, `world_nodes` and `world_node` read without asking; `world_set_visible` and `world_highlight` ask first. See [Claude Code and other assistants](https://edgemodders.ai/wiki/rednode/agents.html#what-the-tools-do) |
| When your mod stops | What it hid shows again, and its outlines go |
| Only when used | Nothing of it runs until a mod calls it |
| Credit | A port of [RED Hot Tools](https://github.com/psiberx/cp2077-red-hot-tools)' world node registry (MIT licence) to game 2.5 and 2.51 |

## Bones

For animation tools, such as REDcode's: `world.bones` reads the **live pose** of a person's skeleton (since 0.81.0), as the game holds it in that frame. Game 2.5 has no script call for this, so REDnode reads it itself.

```js
import { world } from 'rednode';

const read = await world.bones(id, { bones: ['LeftHand', 'Head'], space: 'both' });
for (const c of read.components) {
  if (c.sameAs) continue;                       // the same skeleton, read once
  for (const b of c.bones) console.log(c.name, b.name, b.parent, b.model.t);
}
```

| Option | Means |
|---|---|
| `components` | Only these animated components, by name, such as `root` or `deformations`. Default: all |
| `bones` | Only these bones, by name. Default: every bone, about 500 for a person |
| `space` | `"local"` (each bone relative to its parent, the default), `"model"` (relative to the entity), or `"both"` |
| `bind` | `true` adds each bone's bind pose from its own rig |

Each bone has its name, its parent's name, and its transforms as `{ t, r, s }`: the place, the rotation as a quaternion, and the scale. The entity is an id from `world.spawn` or `world.near`, or a game reference.

| Good to know | |
|---|---|
| Deformation helpers | A person's helper bones, which bulge elbows and shoulders, are in it. Past about 20 m the game stops moving them, and they read their bind pose |
| One skeleton, several components | A person's `root`, `face_rig` and `deformations` share one skeleton: it is read once, and the others answer `sameAs` |
| Cost | A read holds the game thread about 70 ms. Read on a button or now and then, not every frame |
| Assistants | Claude Code can read it through the read-only MCP tool `world_bones`, with no ask. See [Agents and MCP](https://edgemodders.ai/wiki/rednode/agents.html) |

## Places by name

Since 0.84.0, `world.place` says where a place is, by a journal entry's path or a world node's name, even far from V. `game.player.teleport({ journal })` takes V there.

```js
import { world, game } from "rednode";

const p = await world.place({ journal: "points_of_interest/safehouses/judys_apartment" });
console.log(p.position, p.from);  // "game" while the place is streamed in, else "map pins"

await game.player.teleport({ journal: "points_of_interest/safehouses/judys_apartment" });
```

| Good to know | |
|---|---|
| Two sources | Near V, the running game gives the exact place and its facing (`from: "game"`, `yaw`). Far away, the world's map pins give it (`from: "map pins"`), read through REDbridge |
| Node names | `world.place({ nodeRef: "#name" })` takes a node's name as quest files give it, a `$/…` path, or its number. Every game function that takes a node reference accepts one as text since 0.84.0 |
| Assistants | Claude Code reads it through the read-only MCP tool `world_place`, and teleports with `game_teleport` and a `journal`. See [Agents and MCP](https://edgemodders.ai/wiki/rednode/agents.html) |

## Pins

A pin is a glowing post with a label: a title, a line of text and the distance. It marks a place or an object so it can be found from far away. REDnode's overlay draws pins on top of the game; they change nothing in the game itself and need no Codeware.

```js
import { game, world } from 'rednode';

const here = await game.player.position();
const id = await world.pin({ at: here, title: 'Drop', text: 'the crate by the stairs' });
```

| Do | You should see |
|---|---|
| Run the code, then walk away and turn round | A cyan post where V stood, with a label: **Drop**, the text, and the distance in metres |
| Look away from it | The label waits at the edge of the screen with an arrow pointing the way to turn |
| Open the map or photo mode | The pin hides |
| Run `await world.unpin(id)` | The pin is gone |

(Screenshot on the wiki, "A world pin": Gameplay looking down a street at a cyan post with a label above it: the title Drop, a line of text, and the distance in metres.)

A pin can follow an object: give `at` the id that `world.spawn` returned, or use `label` when you spawn.

```js
const { id: judy } = await world.spawn({ record: 'Character.Judy', position: here });
await world.pin({ at: judy, title: 'Judy' });

// The same in one call:
await world.spawn({ record: 'Character.Judy', position: here, label: 'Judy' });
```

A `style` sets how a pin looks:

```js
await world.pin({ at: here, title: 'Far', style: { color: '#ff4fd8', scale: 'screen' } });
await world.pinStyle({ scale: 'screen', color: '#ffcf3f' }); // every pin of your package
```

| `scale` | Size | Behind a wall |
|---|---|---|
| `"fit"` (the default) | Full size up to 15 m, then shrinks with distance down to a smallest size | Still drawn, dimmed |
| `"world"` | A real size in the world: small when far | Hidden |
| `"screen"` | The same size at any distance | Shown |

A style can also set `color` (`#rrggbb`), `font`, `titleSize`, `textSize` and `pinHeight` (the post's height in metres, 3 if left out).

| Call | Does |
|---|---|
| `world.pin({ at, title, text?, style? })` | Drops a pin and gives back its number |
| `world.unpin(id)`, `world.clearPins()` | Removes one pin, or all of your package's |
| `world.pins()` | Lists your package's pins, each with its distance, its set and whether it is hidden, and since 0.70.0 its `key` (an id that stays when the pin is renamed) and `yaw` (the way V faced when it was dropped) |
| `world.pinStyle(style)`, `world.pinStyle(id, style)` | Restyles all of your package's pins, or one |
| `world.goTo(id)` | Moves V beside a pin, about 2.5 m from it, facing it |
| `world.pinSet.save(file)`, `.load(file)`, `.show(name, on)`, `.remove(name)` | Keeps your pins in a `.pins.json` file, the same kind of file the [Pins window](https://edgemodders.ai/wiki/rednode/overlay.html#the-pins-window) opens. A file name without a folder is in your package's data folder |

| Good to know | |
|---|---|
| When pins go | Your package's pins go when it stops, and every pin goes when the game session ends |
| Assistants | Claude Code and REDagent can drop pins too, through REDnode's [MCP server](https://edgemodders.ai/wiki/rednode/agents.html). Pins only draw, so they don't ask first |
| Players' pins | The [Pins window](https://edgemodders.ai/wiki/rednode/overlay.html#the-pins-window) lists every pin, yours included, and keeps the player's own sets in `.pins.json` files |

The developer's notes and test results are on REDnode's [World API page](https://edgemodders.github.io/REDnode/world.html).
