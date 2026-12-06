# Immersive 3D Training Room

Branch: `feature/immersive-3d-training-room`
Restore point (main before the work): `6c1051f`

## What was integrated

| Source | Commit | Integrated into |
| :--- | :--- | :--- |
| `pedrammokarrami/Petros-gamepad` | `fdb887732ba8302328ab69f7f4f62967deeeb071` | `src/modules/gamepad/**` (upgraded in place) |
| `pedrammokarrami/Aipetros--porojectot` | `b6aff108118ca6162650cf40d0cc490b44785783` | `src/modules/projector/{utils/tutorials.ts,components/LoadVideoModal.tsx,components/TutorialCanvasPlayer.tsx}` |
| `pedrammokarrami/Aipetros---startup` | `6c1051f` (main) | host application |

The gamepad module kept its public surface (`ControllerTrainerStage` props,
`data/devices` catalog, `types/trainer`) so the existing `ControllerGuideStage`
and `GameriaMultiModeView` keep working unchanged.

## The room

`src/modules/training-room/`

| File | Role |
| :--- | :--- |
| `TrainingRoomScene.ts` | three.js controller: renderer, procedural environment, fixed camera rig, cinematic focus presets, raycast interaction, projector light rig, animation loop, disposal |
| `roomBuilders.ts` | architecture (floor, walls, ceiling, trims, light tracks, lectern, glass balustrade) and the three stations |
| `roomTextures.ts` | procedural PBR textures + material palette (glass, brushed aluminium, dark architecture) |
| `surfacePainters.ts` | live canvas painters for the projection screen and the whiteboard |
| `lessonStore.ts` | shared lesson context (`useSyncExternalStore`) |
| `lessonLoader.ts` | real API loading of `/api/v1/games`, `/games/{id}`, `/coach/...`, `/media/stream`, `/gamepad`, `/ava` |
| `TrainingRoomStage.tsx` | mounting, station panels, projector state machine, narration, trainer overlay |
| `TrainingRoomEntryButton.tsx`, `route.ts` | HUD entry + `#/training-room` hash route |

### Zones

- **Zone A — projector.** Ceiling-mounted projector with aluminium shell, lens
  glow, volumetric beam and a spot light; powers `OFF → POWERING_ON → READY →
  PLAYING_LESSON → PAUSED → POWERING_OFF`, dims the room lighting while running
  and lights the screen. The physical screen is a live `CanvasTexture` driven by
  the lesson step. A projection console hosts the real projector-repo
  `ProjectionScreen` (MP4/WebM/YouTube/Vimeo + built-in tutorial demos via
  `TutorialCanvasPlayer`) and the `LoadVideoModal` URL/file loader.
- **Zone B — whiteboard.** Physical aluminium-framed board with a live
  1280×720 canvas: heading, ordered steps with the active step highlighted,
  controller diagram for the active platform, key formula / button legend,
  step counter. Repainted whenever the lesson step or platform changes.
- **Zone C — console island.** Dark plinth with four modelled platforms
  (PS5 tower, Xbox Series X, PC with glass panel + keyboard/mouse, iPad on an
  aluminium stand), each with an emissive pedestal and label. Selecting one
  opens the real `ControllerTrainerStage` (procedural DualSense/Xbox/KBM/touch,
  exploded view, x-ray, button highlights, timeline dock, practice mode) and
  mirrors its active events onto the whiteboard diagram.

### Camera rules

No `OrbitControls`, no wheel/pinch zoom, no drag rotation and no keyboard
movement is attached anywhere in the room. The camera only moves when the
application runs a station focus transition (1.15 s cubic ease) and always
returns to the overview pose. Every preset is clamped inside the room shell;
portrait viewports widen the vertical FOV and pull the focus camera back 16 %
so the same fixed framing holds on iPhone.

## Lesson data flow

One store drives every surface:

```
selectedPlatform / selectedStation / activeLesson / currentLessonStep
projectorState / roomLightMode / whiteboardContent / controllerState / trainingProgress
```

Changing the step repaints the screen and the board, moves the narration and
highlights the matching controller buttons — no room rebuild.

Narration uses the browser speech synthesis engine with the instructor identity
returned by `GET /api/v1/ava/{gameId}`; nothing is scripted in the frontend.

## Known limitations

- The public preview inside the app cannot be published: the platform caps a
  published web app at 100 MB and this repository's payload is above that, so
  `Run` reports the size error. The room itself adds ~120 KB of source; the
  weight is the pre-existing `public/models` GLB library and repository history.
- YouTube/Vimeo lessons play in the projection console iframe; a 3D-textured
  video surface is only possible for same-origin/MP4 sources, which the console
  player already covers.
- Whiteboard lesson images are drawn from the controller diagram generator; the
  API contract has no per-step image URL, so no remote imagery is fetched.
- `npm run build`, `tsc --noEmit` and the browser test matrix could not be run
  in this environment (no shell, no local Node) and are still outstanding.
