# Care and Recovery

Status: WIP. Basis: Workbench data from the feature branch of doda-core (care services, care service locations, care location features, personal care actions and trainings), drawn from the v107 remediation workbook and owner decisions of October 2026. All rows are inactive and the exact effects are deferred. Nothing here is verified in Unity.

## Overview

When a person is hurt, exhausted or under strain, the department can respond in two ways. Care services are treatments that the player assigns, or that happen automatically in an emergency. Personal care actions are things people do for themselves, such as eating, resting or taking time off duty. Both are the answer to the condition bands described on [Personnel Conditions](PersonnelConditions.html), which suggest which response fits.

Care services need a place that offers the right feature. A hospital supports advanced medical care, a clinic supports basic care, and a therapy office supports therapy. Personal care actions depend on the person. Training in culinary skills, hospitality or survival makes the actions work better. The design deliberately leaves the numeric effects open. The catalogs say what exists and how it connects. They do not say how much health, fatigue or stress each response restores.

## Care services

There are eight care services. Emergency ones happen automatically and are free. The rest are assigned by the player and have a cost. See the [Care Services Catalog](CareServicesCatalog.html).

| Service | Category | Who starts it | Who provides it | Cost | What follows |
| --- | --- | --- | --- | --- | --- |
| Emergency Medical Transport | Emergency medical | Automatic | Automatic | Free | Medical Attention, at Advanced Medical Care |
| Emergency Hospitalization | Emergency medical | Automatic | Automatic | Free | Recovery |
| Injury Stabilization | Emergency medical | Automatic | Automatic | Free | Nothing recorded |
| Medical Attention | Medical | Player assigns | Automatic, or an agent with medical skill | Costed | Recovery |
| Medical Check-Up | Medical | Player assigns | Automatic | Costed | Medical Attention |
| Recovery | Medical | Player assigns | None | Costed | Nothing |
| Psychological Therapy | Therapy | Player assigns | Automatic | Costed | Nothing |
| Physical Therapy | Therapy | Player assigns | Automatic | Costed | Nothing |

Emergency Medical Transport carries an incapacitated agent to a hospital for Advanced Medical Care. Psychological Therapy is for high Stress or a therapy request. Physical Therapy is rehabilitation for injury and is not psychological. For Psychological Therapy the player selects the agent and the provider is automatic.

## Where care happens

A care feature is a kind of place that supports a service. See the [Care Location Features Catalog](CareLocationFeaturesCatalog.html) and the [Care Service Locations Catalog](CareServiceLocationsCatalog.html).

| Feature | What it supports | Services |
| --- | --- | --- |
| Basic Medical Care | Ordinary treatment and stabilization | Medical Attention, Injury Stabilization, Medical Check-Up |
| Advanced Medical Care | Severe injury and longer recovery | Medical Attention, Recovery, Emergency Hospitalization, and the destination of Emergency Medical Transport |
| Therapy Services | Player-assigned therapy | Psychological Therapy, Physical Therapy |

## Personal care actions

People can also look after themselves. See the [Personal Care Actions Catalog](PersonalCareActionsCatalog.html).

| Action | Who starts it | Notes |
| --- | --- | --- |
| Scheduled Off Duty Time | The player | May not comply right away when the person is busy, deployed, endangered or in transit. Free. Planned for the native simulation |
| Eating | The agent | The agent needs food |
| Resting | The agent | Resting and sleeping are one system |
| Decompression | The agent | For someone strained or overworked but not in acute crisis. Deferred as an optional later refinement |

The Recovery service includes both resting and eating. Training improves the self-care actions: culinary, hospitality and survivalist training help with eating, and hospitality and survivalist training help with resting and decompression. See the [Personal Care Trainings Catalog](PersonalCareTrainingsCatalog.html) and the [Training Catalog](TrainingCatalog.html).

## Places

Eating and resting need a place. The kinds of place, and the activities people do there when off duty, are on [Recreation and Places](RecreationAndPlaces.html).

## Open items

- Every care row is inactive, and the exact health effects of each service are deferred.
- Field stabilization and the undercover assessment route are deferred.
- The relationship between Recovery and ordinary rest is deferred.
- The hospital transport has a limited number of concurrent units in the source workbook, but the data does not set a number.
- The workbook's eating duration was malformed and was not imported.
