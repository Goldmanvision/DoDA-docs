# Congressional Support

Status: WIP. Basis: Workbench data and the Congressional Support rules module, plus the October 8 and 9 design records. The inputs and levels are proposed values written as a strawman on October 9, 2026, are inactive, and are marked to be tuned freely. On December 1, 2026 the owner approved them as provisional playtest values. They stay inactive, are not final balance, and the funding amounts stay undecided. The module covers authoring and validation only, and nothing here is verified in Unity.

## Overview

Congressional Support is a hidden measure of how well the department is regarded by those who fund it. It links mission performance to the department's ability to expand and hire. The player never sees the number or the level. They see its effects in funding and in the territories they are granted. The score comes from three inputs: lifetime Evidence, department Preparedness and the mission success rate over recent budget cycles. A strong input can make up for a weak one, so a department with a poor success rate but a huge Evidence total can still hold a high level.

The score places the department in one of five discrete levels. Each level grants two things. It grants operational territories, which are permanent once reached. It also sets a recurring budget, which follows the current level and can be lost. The level is reviewed at each budget cycle or hearing. See [Core Gameplay Loop](CoreGameplayLoop.html) for how this fits the campaign.

## Inputs

See the [Congressional Support Inputs Catalog](CongressionalSupportInputsCatalog.html).

| Input | Source | Scale | Floor | Cap | Weight |
| --- | --- | --- | --- | --- | --- |
| Lifetime Evidence | Lifetime Evidence total | Logarithmic | 1,000 | 100,000,000 | 2 |
| Department Preparedness | The Preparedness metric | Linear | 200 | 1,000 | 1 |
| Mission Success Rate | Percent of successful missions over recent budget cycles | Linear | 50 | 90 | 1 |

- The Evidence floor and cap match the Tier 1 and Tier 6 thresholds, so each tier is worth 20 points on the logarithmic scale.
- Preparedness is always better when higher, including the Overextended tier. The floor is the top of the Fragile tier. See [Metrics](Metrics.html).
- The success rate threshold is a soft floor, not a hard minimum.

## How the score works

Each input is turned into a component score from 0 to 100. A value at or below the floor scores 0, a value at or above the cap scores 100, and a value between them is placed along a straight or logarithmic line. The final score is the weighted average of the components.

For example, with the proposed values, take lifetime Evidence of 10,000, Preparedness of 600 and a success rate of 70 percent. The Evidence component is 20, because 10,000 is one of the five logarithmic steps between 1,000 and 100,000,000. The Preparedness component is 50 and the success rate component is 50. The weighted average is (20 times 2, plus 50, plus 50) divided by 4, which is 35. The department is then at Level 2, the highest level whose minimum score is at or below 35.

## Levels

See the [Congressional Support Levels Catalog](CongressionalSupportLevelsCatalog.html).

| Level | Minimum score | Territories granted | Total territories |
| --- | --- | --- | --- |
| 1 | 15 | 2 | 2 |
| 2 | 30 | 2 | 4 |
| 3 | 45 | 3 | 7 |
| 4 | 60 | 4 | 11 |
| 5 | 75 | 4 | 15 |

Territory grants add up. Reaching a level grants its territories on top of all the lower levels, and they stay even if the level later drops. The proposed grants reach 15 territories at Level 5, which sits inside the design target of 10 to 20 generated operational territories by the end of Tier 5.

## Funding

The recurring budget follows the current level, so it can fall. The design says that losing funding can force the department to scale back or lay people off. The funding amount for every level is undecided. Department Funding is a resource that tracks lifetime credits, and it is not one of the five metrics. See [Evidence Types and Resources](EvidenceTypesAndResources.html).

## Open items

- All inputs and levels are inactive and owner-approved as provisional playtest values only. They are not final balance.
- The funding amounts are undecided.
- The budget cycle length and the success rate window are undecided. Two weeks is only a working idea. See [Territories and Maps](TerritoriesAndMaps.html).
- Tier 6 keeps its own minimums for funding, Preparedness and territory count, and their values are undecided.
- How the player learns of a level change, since levels are hidden, is not defined.
