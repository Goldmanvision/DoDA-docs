# Tasks

Status: WIP. Basis: Workbench data, where all 13 task templates are inactive, plus the October 2026 design records and owner statements. Not implemented in Unity.

## Overview

A task is a unit of work that the player assigns to personnel through FOIMS-X. Once assigned, the person works on it without further control, over game time, until it finishes, is interrupted or fails (see [Personnel](Personnel.html)). Tasks are how the department turns people, equipment and time into Evidence, research and mission results.

The Workbench defines each kind of task as a task template. A template says what the task is, what it targets, whether it repeats, how long it takes and how it pays out. Three other tables complete the picture. Task template flows say which resources a task consumes and produces. Staffing rules say which roles can work it and how many. Prerequisites say what equipment it needs. The last two are covered on [Task Staffing and Prerequisites](TaskStaffingAndPrerequisites.html). Templates are definitions only. How far along a running task is belongs to the simulation and the save state, not to the data.

## Anatomy of a task template

| Field | Meaning |
| --- | --- |
| task_template_id | Stable identifier for the template |
| display_name and description | The name and text shown to the player |
| capability_id | The capability the task belongs to. It is blank on all 13 templates |
| priority | A task priority value. All 13 templates use NORMAL |
| target_type | What the task points at: a station, a territory or a mission area |
| target_family_id | For station tasks, the equipment family of the station, such as paper forensics |
| loop_task | Whether the task repeats after finishing |
| time_to_complete_minutes | Duration in strategic minutes. Only the three undercover tasks set it: 10,080, 20,160 and 44,640. Repeating tasks and mission deployment leave it blank |
| reward_mode | How the task pays out: CONTINUOUS for most tasks, or PERIODIC_LUMP_SUM for the undercover tasks |
| payout_count | How many payouts the task makes, used by the undercover tasks |
| sort_order and active | Display order and whether the row is enabled |

## The 13 templates

| Group | Templates | Target | Repeats |
| --- | --- | --- | --- |
| Evidence processing | Paper, photographic, digital, audio, video and chemical | A matching forensics station | Yes |
| Investigation | Investigate | A territory | Yes |
| Mission deployment | Mission deployment | A mission area | No |
| Undercover | 7-day, 14-day and 31-day | A territory | No |
| Field surveillance | Field surveillance | A territory | Yes |
| Tech development | Tech development | A station, with no equipment family set | Yes |

Every template is currently inactive. That means the rows exist and are reviewed, not that the tasks are switched on.

## What each group does

Evidence processing is the core conversion. A person at a forensics station takes one category of evidence and turns it into Admissible Evidence, repeating continuously. The task also needs analyst access to a computer or device. Each of the six templates takes exactly one category. Investigation sends agents into a territory and produces a weighted mix across all seven evidence categories: paper, photographic, digital, audio, video, chemical and physical.

Mission deployment sends agents to a mission area. The design separates this from the player's own missions. When the player enters a mission, the game loads a map. When agents are deployed, their operation is resolved through stats and dice. The template is not looping. Its description says that success shares the player mission rewards, and that evidence recovery, injury and death resolution are not configured.

The undercover tasks run for 7, 14 or 31 days (10,080, 20,160 and 44,640 minutes) and make three lump-sum payouts. Risk is checked at each payout. A blown cover kills the agent and forfeits that payout and all remaining ones. The 7-day task is the highest risk and the 31-day task is the safest. The chances and the reward amounts are not configured.

Field surveillance produces only photographic, audio and video evidence. Tech development produces Research Points, which are separate from Evidence.

## Interruption and failure

The October 7 decision record settles what happens when a task is interrupted. These are design decisions, written into the Workbench network rules as constants, and are not behavior the game enforces yet.

- Shift end pauses a processing task. It resumes at the person's next shift unless the player reassigns it to someone else.
- Incapacity in the middle of a task fails it. The processed portion keeps its positive credit and the unresolved remainder is destroyed and recorded as lost.
- If the player cancels a task, the evidence waits as partly processed. It is not lost and it is not reset.
- Another qualified person may take over a partly finished processing task and keeps its progress.
- Equipment that is unavailable gives reduced effectiveness or a pause, never destruction.

System updates follow their own rule. An interrupted update restarts from the beginning, and the overdue-update risk keeps building through the restart until the update completes. Permanent unavailability means death, dismissal, defection or retirement.

## Open items

- All 13 templates are inactive, and the capability link is blank everywhere.
- Skills, rates, weights, rewards and undercover chances are unset. All 44 flow rows are inactive with blank amounts and weights.
- Physical evidence is produced by investigation and undercover work, but no processing task handles it.
- How a mission deployment finishes, and how evidence, injury and death are resolved, are not configured.
- Tech development has a station target but no equipment family. Its station, staffing and rates are not configured.
