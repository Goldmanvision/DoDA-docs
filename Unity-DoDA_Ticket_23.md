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

Later changes on December 16 and 17, 2026 (the fire sound, the center position and the hand circle) are in the section Later changes below (GDD-970 to GDD-973).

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

## Later changes, December 16 to 17, 2026

Status: owner decisions and built behavior recorded in GDD-970 to GDD-973. Where this section differs from the text above on the shot start and the hand origin, this section governs. The text above has not been edited.

### What changed
- Fire sound: the Beretta M9 placeholder sound (Assets/sounds/berettaM9_LethalWeapon_PH.wav, ported from the GZDoom DoDA prototype) plays on each shot with a random pitch of plus or minus 1 semitone, as a 3D sound at the shot start (GDD-970).
- Center grip: the shot, its sound and the future hand sprite have a center position when the crosshair is near or in the center of the aim box, when the aim box is closed, and during tip-toe. The sprite letters are R, L and C (GDD-971).
- Hand circle: HandIndicator.cs draws a large placeholder circle for the hand sprite. It follows the crosshair sideways and up and down and shows R, L or C with a color for each state. The shot, its line and its sound start at the circle (GDD-972).

### Values as built (placeholders)
- Pitch range 1 semitone either way (Inspector range 0 to 4), 4 sound voices, spatial blend 1, volume 1.
- Circle diameter 0.25 of the screen height, sideways travel 0.35 of the screen width, offset from the crosshair (0, -0.425) of the screen height, follow speed 20. Shot start: the circle projected 0.3 in front of the camera. Colors: left blue, right orange, center green.

### Evidence
- Unity-DoDA commit dee4da1 (local, not pushed when recorded), 6 files. The owner reported all tests successful after the letter and color step (about 8:19 PM EST December 16) and after the vertical follow (about 1:46 AM EST December 17). The checks were not itemized (GDD-973).
- Pushed to origin/main about 4:03 AM EST on December 17, 2026: Unity-DoDA dee4da1 and DoDA-docs 7ec4c9a (GDD-975).

### Limitations and not done
- The pitch, sound and circle code have no automated tests. The circle is an IMGUI placeholder created at run time, and Inspector changes persist only if a Hand Indicator component is added to the scene.
- The clip lookup by name works in the editor only, so a build needs the clip assigned.
- The sprite layout is not yet per weapon.
- TestRoom.unity (owner-added test props) and the ProjectSettings changes were not committed.
- Shots from a low position, such as prone with tip-toe at a wall, do not clear the wall edge. The owner deferred the fix until the sprites exist and can be tuned (GDD-974).

## Wall clearance evidence, December 17, 2026

Status: the fix stays deferred until the sprites exist (GDD-974). Evidence recorded in GDD-989.

- The owner fired a standing shot in aim mode and did not move the crosshair afterwards. The screenshot shows the aim box, a red square at the crosshair position when the shot was fired, a red circle at the hit point and the green C hand circle near the bottom of the screen.
- Measured by eye from the screenshot (about 1133 by 730 pixels, plus or minus a few pixels): crosshair square at about (525, 260), hit marker at about (505, 314), C circle at about (518, 640). The hit marker is about 20 pixels left of and 54 pixels below the crosshair, on the top edge of a brick block.
- Reading, not tested: the crosshair sits above the top edge of the block, so the camera ray clears the block. The shot starts at the hand circle, much lower on screen, and its line to the aim point clips the block first. This is the same mechanism as the low wall case in GDD-974.
- Two options for the tuning once the sprites exist, neither decided: keep the hand-origin behavior, or start the shot at the camera when the line from the hand to the aim point is blocked but the camera line is clear.
- The screenshot file is not in the documentation yet; the owner has it.
## Open questions

- How the reticle rule combines with the V hand swap in dual wield, and what the active hand means in Akimbo, where both weapons aim as one (GDD-967).
- Final band size, hand and tip-toe offsets, and whether the camera fallback is the final wall rule (GDD-968).
- Whether a lean should move the hand circle and the shot start toward the lean side when the reticle is in the middle band. Today they stay at the center while the letter shows the lean hand (GDD-972).
- Whether the center zone needs its own band size apart from the 0.3 hold band, and whether the aim box closed should use the center, which is the default today (GDD-971).
- How the sprite layout becomes per-weapon data, and the final sprite-to-crosshair distance (GDD-972).
- How the shot clears a low wall edge in the prone and tip-toe positions, once the sprites exist (GDD-974).

## Export status

Written December 16, 2026 after implementation and acceptance, with records GDD-965 to GDD-969.

Updated December 17, 2026 with the later changes, records GDD-970 to GDD-973.

Updated again December 17, 2026 with the wall clearing deferral and the push state, records GDD-974 and GDD-975.
