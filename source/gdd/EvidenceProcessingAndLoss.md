# Evidence Processing and Loss

Status: WIP. Basis: the October 7 design decision record, the working specification as read in earlier review, and the task flow data, where all 44 flow rows are inactive with blank amounts. The decisions are not yet enforced by data or by Unity.

## Overview

Evidence passes through a life cycle. It is collected in the field, stored at a location, processed into credit, and either counted or lost. The processing step is a repeating task. A person at a forensics station takes one category of raw evidence and converts it into Admissible Evidence, the pooled resource that drives progression. Each of the six processable categories has its own station family and its own task, so a paper task cannot work on video. Physical evidence has no processing task yet.

The department keeps credit for what it has processed, even when the work is cut short. If a task fails partway, the processed share stays as positive credit and only the unresolved remainder is lost. That rule makes the interruption of a task a question of how much was finished, not whether it counts at all. See [Tasks](Tasks.html) for the task side and [Evidence Types and Resources](EvidenceTypesAndResources.html) for the data.

## The life cycle

1. Evidence is collected by the player or by personnel on investigation, undercover and surveillance tasks.
2. It sits in a stockpile for its category as raw evidence. Evidence still waiting to be processed is pending and is not counted as resolved value.
3. A person assigned to a processing task works on it at a station, repeating continuously.
4. Processed evidence becomes Admissible Evidence, which the department keeps.
5. Evidence that cannot be finished is recorded as lost.

## What happens when processing is interrupted

| Event | Effect on the evidence |
| --- | --- |
| Shift ends | The task pauses and resumes at the person's next shift, unless the player reassigns it |
| Player cancels | The evidence waits as partly processed. It is not lost and not reset |
| Another qualified person takes over | The new person keeps the progress already made |
| Person is incapacitated | The task fails. The processed portion keeps its credit and the remainder is destroyed and recorded as lost |
| Equipment is unavailable | Reduced effectiveness or a pause. Never destruction |

Permanent unavailability means death, dismissal, defection or retirement. See [Personnel](Personnel.html).

## Worked example

A batch of evidence is worth 100 points. The assigned person is incapacitated after 25 percent has been processed. The department keeps 25 positive points and records the other 75 as lost evidence.

## Consequences of loss

Losing evidence has effects beyond the missing points. A loss triggers one-time deductions to Public Trust and to Congressional Support. Public Perception is an older name for the same system, see [Metrics](Metrics.html). The design also keeps separate lifetime and rolling success ratios. They affect upgrade eligibility and reward reductions, and pending evidence is excluded from resolved value. See [Core Gameplay Loop](CoreGameplayLoop.html) for how Evidence drives tiers and funding.

## Transfers

Evidence also moves between devices and locations over a network, and transfers have their own interruption rules. One technician may attend both ends of a transfer only if able to move between both device locations. See [Network and Transfers](NetworkAndTransfers.html) for the states, sign-off and loss rules. A transfer counts as processed only when the receiving end signs it off, and a transfer lost to a link failure is recorded as lost evidence.

## Flow data

Each task has flow rows that name what it consumes and produces. A processing task takes one evidence category in and puts Admissible Evidence out. Investigation and the undercover tasks put out all seven categories as weighted mixes. Field surveillance puts out photographic, audio and video only. Tech development puts out Research Points. Every row is inactive, and the amount and weight are blank everywhere. See the [Task Template Flows Catalog](TaskTemplateFlowsCatalog.html).

## Open items

- Processing rates, amounts and weights are unset.
- The size of the Public Trust and Congressional Support deductions, and the length of the rolling success window.
- How progress is counted when a task is interrupted between pieces.
- Whether and how physical evidence is processed.
- The decisions above are recorded in design documents and are not yet checked against the rules code or the game.
