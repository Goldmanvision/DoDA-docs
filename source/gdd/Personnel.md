# Personnel

Status: WIP. Basis: owner statement for the overview, plus the Workbench Data Review and October 2026 design records for the rules. Nothing here is verified in Unity.

## Overview

Personnel are friendly non-player characters who staff the department. The player recruits them through FOIMS-X. They come in two types, field agents and analysts, and each person has individual traits and skills. Personnel do nothing on their own until the player assigns them to a task through FOIMS-X. Once assigned, they act autonomously and the player no longer controls them (see [Department Management](DepartmentManagement.html) and [Task Templates Catalog](TaskTemplatesCatalog.html)). Field agents can also go on most of the missions Avery can take. They attempt the objectives themselves and can fail, be incapacitated or be killed.

## Field agents and analysts

The prototype has class files for FieldAgent, Analyst and SAC, and only FieldAgent is a listed player class. This page does not describe what analysts or the SAC role do beyond what the task and staffing data allow. Which tasks each type may perform is set in the [Task Staffing Rules Catalog](TaskStaffingRulesCatalog.html) and the [Capabilities Catalog](CapabilitiesCatalog.html).

## Traits and skills

Traits are defined in the [Personnel Traits Catalog](PersonnelTraitsCatalog.html). The design keeps a firm split between definition and state. Authored data holds the definitions only, while each person's actual condition and trait values belong to the simulation and the save state. The prototype showed a personnel snapshot with five default people, which is a test fixture and not final content.

## Assignment and autonomy

When the player assigns someone to a task, the person works under the staffing rules for that task. A task can involve up to two each of desktops, laptops, phones and PDAs at the worker's location, eight devices in total. Extra devices do not grant extra task slots. The task ends in one of several ways, and the interruption rules differ for shift end, cancellation, incapacity and equipment loss.

## Condition, care and sobriety

Condition is tracked through stats and bands, see [Personnel Conditions](PersonnelConditions.html), the [Condition Stats Catalog](ConditionStatsCatalog.html) and the [Condition Bands Catalog](ConditionBandsCatalog.html). Care services restore people, see [Care and Recovery](CareAndRecovery.html) and the [Care Services Catalog](CareServicesCatalog.html). Sobriety has four intoxication stages with starting thresholds of 0, 15, 45 and 75, see [Sobriety](Sobriety.html) and the [Sobriety Stages Catalog](SobrietyStagesCatalog.html). Buzzed and drunk apply skill multipliers of 0.5 and 0.25. Heavy intoxication causes unconsciousness until recovery, with a starting wake threshold below 60. These are starting values. How intoxication combines with traits, training and equipment is still open.

## Incapacity and death

When someone is incapacitated or killed during a task, the Evidence already processed is kept as credit and the unresolved portion is lost. A loss also costs Public Trust and Congressional Support. Whether death is permanent, how replacements are found, and how long recovery takes are not documented in the records read for this page.

## Open items

- The role of analysts and the SAC class.
- Drain and recovery formulas for condition, and what pauses them.
- Recruitment sources, costs and limits.
- Permanent death and replacement rules.
