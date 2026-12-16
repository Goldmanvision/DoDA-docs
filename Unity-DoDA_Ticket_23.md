# Ticket 23 - Test Room Shot, Active Hand and Hand Selection

Date proposed: not recorded (see Note on the missing proposal)
Date approved: not recorded
Status: IMPLEMENTED / ACCEPTED (December 16, 2026)
Implementation: Implemented in Unity-DoDA commit e0e200ee3c07350f78e9044629ada60a3c9e7751 on main, made locally on December 16, 2026. It had not been pushed when this page was written. See Implementation record.
Acceptance: Accepted by the owner on December 16, 2026 (GDD-966).
Depends on: Ticket 03 (aim box and reticle) and Ticket 22 (stance, lean and tip-toe)

## Deliverable

A TestRoom shot. A Fire press casts a ray from the active hand toward the aim point, draws a short fading line, marks the hit point, pushes a free physics prop that is hit, and keeps last-shot and last-hit records. Which hand holds the weapon follows leaning and the reticle position in the aim box.

## Note on the missing proposal

No approved Ticket 23 proposal text exists in these docs. The owner stated on December 16, 2026 that the tickets were probably never produced from the early plan proposition (GDD-966). This page is an implementation record written after the work, from the committed code and from the owner decisions made during implementation. It has no approved acceptance-criteria list. The evidence below is what was checked.

## Basis

- Ticket 22 built the stance, lean and tip-toe logic and the aim box on lean (GDD-953, GDD-955). Ticket 03 built the aim box and reticle.
- Input Bindings (December 1, 2026): left click fires outside Akimbo. Input Bindings (December 2, 2026): leaning also switches a single weapon to the other hand, and how it switches was not decided. Reticle-side hand selection with a hysteresis hold band carries over from the legacy prototype, and the band size was not decided.
- The shot is a test aid. It has no damage, ammo, recoil, sound or weapon catalog data.

## Implementation record (December 16, 2026)

Status: implemented and accepted by the owner (GDD-965, GDD-966). Unity-DoDA commit e0e200ee3c07350f78e9044629ada60a3c9e7751 on main (parent d830a59), 13 files, 1228 insertions and 13 deletions. It includes Assets/Scenes/TestRoom.unity, committed at the owner request with TestRoomShooter on the Player.

### What was built
- ShotLogic.cs in DoDA.Gameplay (plain C# logic classes): ShotSettings, TriggerGate, SpreadMath, ImpactMath, HandSide, HandSelector, ShotSource, LastHitRecord and ShotRecordKeeper.
- TestRoomShooter (Assets/DoDA/TestRoom/Scripts): reads the Fire press, aims through the reticle, casts the shot, pushes the hit prop, shows a hit marker and a fading ray line (yellow hit, gray miss), logs each shot and keeps the records.
- FieldInputRouter: FirePressed, from the Attack action, which needs a new press for each shot.
- ReticleAim: read-only ReticleScreenPoint and ReticleNormalizedX. TestRoomPlayerMover: read-only LeanSide and TipToeActive. Both files belong to earlier tickets and received small additions only.
- InputSystem_Actions.inputactions: the Attack action lost its Enter key binding. Its other bindings, including the left mouse button, stay.
- Tests: ShotLogicTests (24) and HandSelectorTests (20) in DoDA.Gameplay.Tests.

### How the shot works
- A Fire press is accepted only as a new press and only after the minimum interval.
- The aim ray goes from the camera through the reticle while the aim box is open, and straight ahead otherwise. The aim point is the nearest hit on that ray, ignoring the player own colliders, or a point at the maximum distance.
- The shot starts at the active hand: the right hand offset relative to the camera, mirrored for the left hand. Tip-toe (Q and E together) starts it at the bottom centre of the view. If a wall blocks the line from the camera to that start point, the shot starts at the camera.
- The shot goes from its start toward the aim point, with random spread (hip or aimed). It hits the nearest collider that is not the player. A free Rigidbody gets an impulse along the shot direction at the hit point.
- The Console line names aimed or hip, the hand or tip-toe, the object and the distance.

### Hand selection
- Starting a lean, or changing the lean side, sets the hand to the lean side. Releasing the lean keeps the hand (GDD-967).
- The reticle entering the left or right zone of the aim box sets the hand to that side. The middle band holds the hand. A change needs a new entry into a zone (GDD-967).
- The hand is locked while a lean is held, so a reticle crossing during a lean changes nothing. The lock option is on by default (GDD-967).
- The owner stated that all weapon wielding modes inherit this behavior (GDD-967).

### Values as built (placeholders pending world scale)
Script defaults read from ShotLogic.cs at commit e0e200ee3c07350f78e9044629ada60a3c9e7751. Inspector values saved in the scene were not read.
- Maximum distance 50, minimum interval 0.15 seconds, hip spread 2 degrees, aimed spread 0 degrees, impulse 5.
- Hit marker 1.5 seconds. Ray line 0.25 seconds visible, width 0.02.
- Right hand offset (0.2, -0.15, 0.3) and tip-toe origin offset (0, -0.15, 0.3), relative to the camera (x right, y up, z forward).
- Hand switch band 0.3 of the aim box half width on each side. Lock while leaning: true.

### Amendments approved during implementation
- The shot origin moved from the camera to the active hand, and to the bottom centre for tip-toe (GDD-968).
- A visible ray line was added so the shot can be checked (GDD-968).
- Lean and the reticle zone choose the weapon hand (GDD-967).

### Evidence
- Unity Test Runner, EditMode: 140 of 140 passed, 0 failed, at about 8:57 AM EST on December 16, 2026 (61 DoDA.Data and 79 DoDA.Gameplay). The tip-toe patch then added one test, and the expected total is 141 (97 existing, 24 shot, 20 hand selector). The owner reported at about 8:59 AM EST that all tests and manual checks passed.
- Owner Play checks: lean fire and the hysteresis zones worked (about 8:57 AM EST). Tip-toe shots from the bottom centre, the return to the hand origin after release, and a shot at a close wall passed (about 8:59 AM EST).
- The results XML was not read. Play results are owner-reported and were not itemized per check (GDD-969).

### Limitations and not done
- All values are placeholders until the world scale is set. The Fire input is a placeholder on the Attack action.
- Hand selection was built and played for one weapon only. Dual wield and Akimbo are not built.
- No damage, ammo, recoil, sound, weapon catalog data, hit reactions or decals.
- The ray line and hit marker are test aids.

## Open questions

- How the reticle rule combines with the V hand swap in dual wield, and what the active hand means in Akimbo, where both weapons aim as one (GDD-967).
- Final band size, hand and tip-toe offsets, and whether the camera fallback is the final wall rule (GDD-968).

## Export status

Written December 16, 2026 after implementation and acceptance, with records GDD-965 to GDD-969.
