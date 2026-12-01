# Evidence Types and Resources

Status: WIP. Basis: Workbench data from the feature branch of doda-core (resources, evidence instances, collection models) and the evidence instance validator. The resource and evidence rows are active, but the collection models are inactive. Nothing here is verified in Unity.

## Overview

Evidence is the department's main currency and its measure of progress. It comes in seven raw categories: paper, photographic, digital, audio, video, chemical and physical. Each category is a resource that the department holds as a stockpile. Inside a category, evidence instances describe the kinds of piece that can turn up, such as a handwritten note or a photo of a crime, and give each one a base point value. Pieces are gathered in the field by the player and by personnel on investigation tasks. A collection model, such as an evidence bag or a film camera, multiplies the value of what it collects. Raw evidence does not count toward progress. It has to be processed into a single pooled resource, Admissible Evidence, whose lifetime credits set the mission tier thresholds. The next page, [Evidence Processing and Loss](EvidenceProcessingAndLoss.html), covers that conversion.

The resource list also holds things that are not evidence. It tracks money, research, counted holdings such as Leads and territories, and the headcount of personnel. These share one table so that tasks, upgrades and requirements can refer to everything the department owns in the same way. See the [Resources Catalog](ResourcesCatalog.html).

## Resources

The catalog has 15 active resources. The kind of a resource says how its amount is found.

| Resource | Kind | Tracks lifetime | Purpose |
| --- | --- | --- | --- |
| Paper, Photographic, Digital, Audio, Video, Chemical and Physical Evidence | Stockpile | No | Raw evidence waiting to be processed |
| Admissible Evidence | Stockpile | Yes | Pooled processed evidence. Lifetime credits drive mission-tier thresholds |
| Research Points | Stockpile | No | The Tech Development output for equipment that can be unlocked by research |
| Department Funding | Stockpile | Yes | Department funds, with a current balance and lifetime credits |
| Leads | Holding | No | Owned lead records, counted from their authoritative state |
| Operational Territories | Holding | No | Owned territories, counted from campaign territory state |
| Agents, Analysts and Confidential Informants | Headcount | No | Current counts derived from personnel records |

A stockpile is a pile with a balance that tasks add to and take from. A holding is counted from the record that owns the thing. A headcount is counted from personnel. Only the two stockpiles that track lifetime keep a running total of everything ever earned, which is what lets lifetime Evidence rise while spendable Evidence goes up and down.

## Evidence categories

| Category | What it covers |
| --- | --- |
| Paper | Notes, letters, documents and receipts |
| Photographic | Photographs and photographic evidence |
| Digital | Computer and internet evidence |
| Audio | Tapes, audio reels, CDs and other audio evidence |
| Video | VHS, DVDs, film stock and other video evidence |
| Chemical | Chemical and biological evidence |
| Physical | Weapons, clothing and miscellaneous objects that fit no other category |

Physical evidence was added after the other six and is listed last in the display order.

## Evidence instances

The 12 active instances are starting definitions. Each value is points per piece before any collection modifier. In every row the minimum equals the maximum, which the rules treat as a fixed value.

| Instance | Category | Value |
| --- | --- | --- |
| Handwritten note | Paper | 1 |
| Typed document | Paper | 3 |
| Handwritten letter | Paper | 5 |
| Signed typed document | Paper | 6 |
| Photo of suspect | Photographic | 5 |
| Photo of victim | Photographic | 10 |
| Photo of crime | Photographic | 20 |
| Photo of crime with victim | Photographic | 30 |
| Photo of crime with suspect | Photographic | 50 |
| Internet traffic log | Digital | 20 |
| Hard drive with contraband | Digital | 100 |
| Illegal internet traffic log | Digital | 100 |

See the [Evidence Type Instances Catalog](EvidenceTypeInstancesCatalog.html). The validator requires an instance to reference an evidence stockpile, and an active instance cannot point at an inactive category.

## Collection models

A collection model is something the agent carries or uses to gather evidence, either a receptacle such as a bag or a device such as a camera. It lists which evidence categories it handles and a value multiplier. After the multiplier is applied, each piece is rounded half up. See the [Collection Models Catalog](CollectionModelsCatalog.html).

| Model | Kind | Categories | Multiplier | State |
| --- | --- | --- | --- | --- |
| Default Evidence Bags | Receptacle | Paper, digital, audio, video and physical | 1x | Inactive. The category selection awaits authoring |
| Initial Chemical Collection Kit | Receptacle | Chemical | 3x | Inactive. Provisional |
| Initial Film Camera | Device | Photographic | 2x | Inactive. Provisional |

The multiplier belongs to the collection model, and the evidence definition holds only the base value. The brand and version of the chemical kit and the camera are unspecified.

## Rules the validator enforces

- A base value is a whole number of points, never a piece count. The range is inclusive and must not be reversed.
- The catalog stores definitions only. A definition creates no inventory.
- The export samples no values and the random choice of a piece's value is not implemented.

## Open items

- How the value of a piece is chosen when the range is not fixed, and how a piece is created and saved at runtime.
- How collection and admissible-evidence processing are connected at runtime, and how bulk discoveries and duplicate rewards stack.
- No instances are authored for audio, video, chemical or physical evidence, even though resources and processing tasks exist for most of them.
- Which models the default bags actually cover, and the policy when an agent lacks a receptacle for a category.
