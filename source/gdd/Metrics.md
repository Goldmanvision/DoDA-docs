# Metrics

Status: WIP. Basis: Workbench data from the feature branch of doda-core (metrics and metric tiers). The five metrics are active. Update formulas are not defined, and nothing here is verified in Unity.

## Overview

Metrics are the department's long-term gauges. There are five of them, each a number from 0 to 1000, owned by the native strategic core of the simulation. Together they describe how the institution as a whole is doing, as opposed to how a single person is doing. Each metric is shown to the player as a tiered bar. The bar is split into four bands with a label, a color, a short status line and a line of flavor text, so the player reads "Fragile" or "Resilient" and not a raw number. The catalog also records what moves each metric, in plain words, although the actual formulas are not defined.

Metrics feed other systems. Preparedness is one of the three inputs to [Congressional Support](CongressionalSupport.html) and also has a minimum in the final gate for the top tier, whose value is undecided. See [Territories and Maps](TerritoriesAndMaps.html) for the settings. Staff Stress is the department-wide counterpart of the individual Stress stat on [Personnel Conditions](PersonnelConditions.html).

## The five metrics

See the [Metrics Catalog](MetricsCatalog.html).

| Metric | Starts at | Better when | What moves it |
| --- | --- | --- | --- |
| Department Preparedness | 300 | Higher | Facilities, staff capacity, mission readiness and unresolved workload |
| Intelligence Quality | 200 | Higher | Evidence quality, analysis capacity, leads and case linkage |
| Public Trust | 500 | Higher | Mission conduct, disclosure, witness handling and evidence integrity |
| Corruption Pressure | 150 | Lower | Unresolved incidents, weak oversight, field-procured materials and reporting failures |
| Staff Stress | 200 | Lower | Mission intensity, casualties, workload, recovery and sustained emergency conditions |

## Tiers

Each metric has four tiers. Ranges are inclusive. See the [Metric Tiers Catalog](MetricTiersCatalog.html).

| Metric | Tier | Range | Meaning |
| --- | --- | --- | --- |
| Preparedness | Fragile | 0 to 200 | Capacity is thin and commitments exceed certainty |
| Preparedness | Operational | 201 to 500 | The Department can meet ordinary demands |
| Preparedness | Hardened | 501 to 800 | Core systems can absorb sustained pressure |
| Preparedness | Overextended | 801 to 1000 | Capability is high but the institution is carrying too much |
| Intelligence Quality | Anecdotal | 0 to 249 | Fragments, reports and unverified accounts |
| Intelligence Quality | Structured | 250 to 599 | Patterns are beginning to hold |
| Intelligence Quality | Correlated | 600 to 849 | Independent sources reinforce one another |
| Intelligence Quality | Predictive | 850 to 1000 | The Department sees movement before it understands it |
| Public Trust | Contested | 0 to 249 | The Department's mandate is openly questioned |
| Public Trust | Tolerated | 250 to 499 | The Department is accepted when it remains useful |
| Public Trust | Established | 500 to 749 | The public broadly accepts Department authority |
| Public Trust | Resilient | 750 to 1000 | Public confidence survives difficult disclosures |
| Corruption Pressure | Contained | 0 to 249 | Controls are holding and scrutiny is active |
| Corruption Pressure | Latent | 250 to 499 | Warning signs exist but remain manageable |
| Corruption Pressure | Entrenched | 500 to 749 | Compromise is shaping institutional choices |
| Corruption Pressure | Critical | 750 to 1000 | The Department may be unable to investigate itself |
| Staff Stress | Steady | 0 to 249 | Personnel can absorb routine operational strain |
| Staff Stress | Strained | 250 to 499 | Recovery is becoming a planning requirement |
| Staff Stress | Exhausted | 500 to 749 | The Department is functioning through accumulated fatigue |
| Staff Stress | Breaking | 750 to 1000 | Personnel systems are approaching failure |

The Preparedness label Overextended describes strain on the institution, but Congressional Support still counts a higher Preparedness as better.

## Naming

Public Trust is the proper name. Public Perception is a synonym for the same system, as confirmed by the owner on December 1, 2026. Earlier notes that mention one-time deductions to Public Perception when evidence is lost mean Public Trust.

## Open items

- How each metric rises and falls is described in words only. No formulas or weights are defined.
- The tier labels, colors and flavor text are authored. Flavor text lives in the Flavor Text Catalog and is not summarized here.
- Older notes may still say Public Perception. It means Public Trust.
