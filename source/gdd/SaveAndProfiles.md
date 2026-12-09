# Save and Profiles

Status: WIP. Basis: owner decisions recorded in the GDD register as GDD-636 to GDD-696 (topic save-system). Nothing here is verified as implemented in Unity.

## Overview

DoDA saves progress through automatic checkpoints and player-triggered saves. Saves belong to profiles, with one profile per playthrough. A profile has its own saves, slot limits and settings.

## Checkpoints

- Checkpoints are both automatic and player-triggered (GDD-636).
- Automatic checkpoints come from completed objectives and placed trigger volumes (GDD-637).
- A trigger volume and a level tag can forbid player-triggered saves and quicksaves (GDD-636).
- If difficulty settings are adopted, player-triggered saves are disabled on "hard" and "european extreme" (GDD-636).

## Save types and slots

There are three save types, each in its own directory and each with its own load-menu tab: autosave, manual save and quicksave (GDD-639, GDD-640, GDD-650). A fourth tab, "Recently Deleted", is described below (GDD-689).

| Save type | Default slots | Range | Source |
| --- | --- | --- | --- |
| Autosave | 5 | 1 to 20 | GDD-638, GDD-655, GDD-657 |
| Manual | 20 | up to 20 | GDD-656, GDD-657 |
| Quicksave | 5 | up to 20 | GDD-651 to GDD-653, GDD-657 |

- Each type has a maximum of 20 slots, for 60 in total (GDD-654).
- The player can change each limit at any time, and it applies immediately (GDD-646, GDD-657).
- When a limit is reached, the oldest save of that type is replaced (GDD-642, GDD-643, GDD-651).
- When a limit is lowered, extra saves are kept until normal replacement removes them (GDD-647, GDD-648).
- Where an earlier decision gave a narrower range or no limit (GDD-638, GDD-641), the later limits in GDD-654 to GDD-657 apply.

### Overwrite prompts

- An option pauses the game and prompts before the oldest save is replaced (GDD-642, GDD-643, GDD-651).
- Autosaves and player saves have separate prompt settings. Quicksaves have a pause-and-prompt option of their own (GDD-644, GDD-651).
- The overwrite-prompt settings default to off (GDD-645).

## Deleting a single save

- The player can delete any save from the load menu (GDD-649).
- A confirmation prompt appears before deletion. It says the save can be recovered from the Recently Deleted tab (GDD-694).
- A setting lets the player enable or disable deletion prompts. It is enabled by default and stored per profile, with an option to save it globally (GDD-694, GDD-695, GDD-696).

### Recently Deleted tab

- A deleted save goes to a recoverable list. The cap is 5 per profile across all three save types, and the oldest is replaced at the cap (GDD-687, GDD-688).
- The list appears as the fourth load-menu tab, "Recently Deleted" (GDD-689).
- A recovered save goes to the first empty slot of its own save type. If none is empty, the player chooses a save to replace, and the replaced save goes into the tab (GDD-690).
- A recovered save leaves the tab on success. A cancelled or failed recovery leaves it in the tab (GDD-691).
- In a replacing recovery, the recovered save leaves the tab before the replaced save enters it, so the count stays within the cap (GDD-692).
- The tab is part of the profile's data. It is cleared when the profile is deleted and is included in the whole-profile backup (GDD-693).

## Profiles

- A profile holds its own autosave, manual and quicksave sets and its own limit settings (GDD-658).
- The player can have at most 5 profiles, in 5 fixed slots on the profile screen. With all 5 full, a profile must be deleted before another is created (GDD-659, GDD-660).
- The profile screen shows each profile's name, playtime and last-played date (GDD-674).
- A profile can be deleted at any time (GDD-661).

### Profile names

- Names are player-chosen, default to "Avery Jordan", and are 1 to 24 characters (GDD-674, GDD-675).
- Names must be unique across the 5 profiles, case-insensitively. A duplicate on a new profile gets a number added (GDD-675, GDD-680).
- Leading and trailing spaces are trimmed, and a name of only spaces is rejected (GDD-681).
- Allowed characters are Basic Latin letters, numbers, hyphens, and spaces between characters (GDD-682, GDD-683).
- A profile can be renamed at any time. The unique-name rule applies, a colliding rename is refused with a message, and the profile ID does not change (GDD-678, GDD-679).

## Profile backups and restore

- Deleting a profile stores the whole profile in a compressed backup folder, capped at 5 backups with the oldest replaced (GDD-662, GDD-664).
- The backup can be turned off in the options and is enabled by default (GDD-663).
- A deleted profile is restored from the profile screen into an empty slot. Restore also lets players share profiles through third parties (GDD-665, GDD-666).

### Checks on restored or shared profiles

- A version check and an integrity check run first (GDD-667).
- A failed check rejects the restore with a message naming the reason (GDD-668).
- The player can force-load past an integrity failure at their own risk, to allow modded games and intentional edits (GDD-668).
- A version mismatch is always rejected, because the data layout may not match (GDD-669).

### Slots, names and IDs on restore

- With all 5 slots full, the player either overwrites an existing profile or swaps it with the backup. The replaced profile goes into the backups under the cap of 5 (GDD-670).
- A backup is removed only after its restore completes. In a swap, the replaced profile takes its place in the backups (GDD-671, GDD-672).
- In a swap, the replaced profile is not overwritten or moved until the restore completes, and a failure leaves both unchanged (GDD-673).
- A name that matches an existing profile prompts the player to rename either or both before the restore completes. Cancelling cancels the restore and leaves the backup in place (GDD-676, GDD-686).
- Disallowed characters are stripped, with a non-blocking caption below the name input box. The duplicate check runs on the stripped name. If stripping leaves the name empty, the rename prompt is used (GDD-684, GDD-685).
- A restored or shared profile always gets a newly generated profile ID (GDD-677).

## Death, checkpoints and saved state

- If the player dies on a level, they reload the start of the level or a checkpoint. They can also load back to FOIMS-X, from before they started the mission or level (GDD-634).
- A checkpoint reload restores a saved state that covers NPCs and all props, including spent ammunition and corpses. It should be a one-to-one save state (GDD-635).
- NPC ammunition persistence and its reset when the player leaves a level are on [Cultist Enemy Classes](CultistEnemyClasses.html) (GDD-632, GDD-633).
## Open items

- What the save-globally option does for the deletion-prompt setting is undecided (GDD-696): applying to all profiles, becoming the default for new profiles, or both.
- It is undecided which other deletions the deletion-prompt setting covers, such as profile deletion and deleting from the Recently Deleted tab.
- The wording of the deletion prompt and the setting is not set.
- It is undecided how a restored or shared profile with a different prompt value is handled.
- The difficulty names "hard" and "european extreme" apply only if difficulty settings are adopted (GDD-636).

## Related pages

- [Game Design](GameDesign.html)
- [Core Gameplay Loop](CoreGameplayLoop.html)
- [Player Character](PlayerCharacter.html)
