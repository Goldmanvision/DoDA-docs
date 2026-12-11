# Data Reference

Status: WIP. This page indexes the Workbench authored-data catalogs as captured from the local `data_authoring` folder on 2026-11-30. The catalog pages record structure only. Design meaning is not yet documented on them.

## Scope

- 70 catalogs in `data_authoring\source`, listed below.
- 12 staging files in `data_authoring\staging\v11_schema_foundation`, covered by [v11 Schema Foundation Snapshot](V11SchemaFoundationSnapshot.html).
- Backup copies under `data_authoring\backups` are edit history and are not catalogs.
- Catalog pages for 9 catalogs were refreshed or added on 2026-12-11 from the Workbench CSVs ([Alchemy Vials Catalog](AlchemyVialsCatalog.html), [Enum Catalog](EnumCatalog.html), [Hostiles Catalog](HostilesCatalog.html), [Input Actions Catalog](InputActionsCatalog.html), [Input Bindings Catalog](InputBindingsCatalog.html), [Spells Catalog](SpellsCatalog.html), [Tier Spells Catalog](TierSpellsCatalog.html), [Vial Roles Catalog](VialRolesCatalog.html), [Weapons Catalog](WeaponsCatalog.html)). The other 61 pages are as captured on 2026-11-30.

## Facts across catalogs

| Observation | Count |
| --- | --- |
| Catalogs with an `active` column | 69 of 70 |
| Catalogs with a `sort_order` column | 67 of 70 |
| Catalogs with a quoted header | 4 of 70 |
| Catalogs with no data rows (header only) | 2 |
| Catalogs that could not be parsed | 0 |

Header-only catalogs: [Authored Mission Objectives Catalog](AuthoredMissionObjectivesCatalog.html), [Upgrades Catalog](UpgradesCatalog.html).

## Catalogs

| Catalog | Columns | Data rows |
| --- | --- | --- |
| [Alchemy Vials Catalog](AlchemyVialsCatalog.html) | 10 | 31 |
| [Authored Mission Objectives Catalog](AuthoredMissionObjectivesCatalog.html) | 8 | 0 (header only) |
| [Authored Missions Catalog](AuthoredMissionsCatalog.html) | 14 | 1 |
| [Book Titles Catalog](BookTitlesCatalog.html) | 6 | 23 |
| [Capabilities Catalog](CapabilitiesCatalog.html) | 6 | 6 |
| [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html) | 7 | 4 |
| [Care Location Features Catalog](CareLocationFeaturesCatalog.html) | 6 | 3 |
| [Care Service Locations Catalog](CareServiceLocationsCatalog.html) | 4 | 8 |
| [Care Services Catalog](CareServicesCatalog.html) | 13 | 8 |
| [Collection Device Types Catalog](CollectionDeviceTypesCatalog.html) | 5 | 1 |
| [Collection Models Catalog](CollectionModelsCatalog.html) | 11 | 3 |
| [Collection Receptacles Catalog](CollectionReceptaclesCatalog.html) | 5 | 2 |
| [Condition Bands Catalog](ConditionBandsCatalog.html) | 17 | 35 |
| [Condition Stats Catalog](ConditionStatsCatalog.html) | 21 | 10 |
| [Congressional Support Inputs Catalog](CongressionalSupportInputsCatalog.html) | 12 | 3 |
| [Congressional Support Levels Catalog](CongressionalSupportLevelsCatalog.html) | 9 | 5 |
| [Department Tracks Catalog](DepartmentTracksCatalog.html) | 5 | 6 |
| [Effect Levels Catalog](EffectLevelsCatalog.html) | 9 | 49 |
| [Enum Catalog](EnumCatalog.html) | 6 | 63 |
| [Equipment Families Catalog](EquipmentFamiliesCatalog.html) | 9 | 11 |
| [Equipment Models Catalog](EquipmentModelsCatalog.html) | 10 | 13 |
| [Evidence Type Instances Catalog](EvidenceTypeInstancesCatalog.html) | 8 | 12 |
| [Facilities Catalog](FacilitiesCatalog.html) | 10 | 6 |
| [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html) | 8 | 2 |
| [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html) | 8 | 3 |
| [Flavor Text Catalog](FlavorTextCatalog.html) | 5 | 20 |
| [Greater Territories Catalog](GreaterTerritoriesCatalog.html) | 6 | 6 |
| [Greater Territory Tag Links Catalog](GreaterTerritoryTagLinksCatalog.html) | 6 | 27 |
| [Greater Territory Tags Catalog](GreaterTerritoryTagsCatalog.html) | 7 | 20 |
| [Hostiles Catalog](HostilesCatalog.html) | 13 | 11 |
| [Input Actions Catalog](InputActionsCatalog.html) | 8 | 9 |
| [Input Bindings Catalog](InputBindingsCatalog.html) | 11 | 9 |
| [Map Formats Catalog](MapFormatsCatalog.html) | 7 | 6 |
| [Maps Catalog](MapsCatalog.html) | 9 | 4 |
| [Metric Tiers Catalog](MetricTiersCatalog.html) | 9 | 20 |
| [Metrics Catalog](MetricsCatalog.html) | 11 | 5 |
| [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html) | 9 | 2 |
| [Mission Tiers Catalog](MissionTiersCatalog.html) | 8 | 6 |
| [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html) | 7 | 10 |
| [Network Tiers Catalog](NetworkTiersCatalog.html) | 7 | 5 |
| [Personal Care Actions Catalog](PersonalCareActionsCatalog.html) | 10 | 4 |
| [Personal Care During Care Catalog](PersonalCareDuringCareCatalog.html) | 4 | 2 |
| [Personal Care Features Catalog](PersonalCareFeaturesCatalog.html) | 6 | 5 |
| [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html) | 4 | 8 |
| [Personal Care Place Type Features Catalog](PersonalCarePlaceTypeFeaturesCatalog.html) | 4 | 26 |
| [Personal Care Place Types Catalog](PersonalCarePlaceTypesCatalog.html) | 10 | 20 |
| [Personal Care Trainings Catalog](PersonalCareTrainingsCatalog.html) | 4 | 7 |
| [Personnel Traits Catalog](PersonnelTraitsCatalog.html) | 17 | 3 |
| [Plot Items Catalog](PlotItemsCatalog.html) | 6 | 1 |
| [Plot Milestones Catalog](PlotMilestonesCatalog.html) | 6 | 2 |
| [Qualification Catalog](QualificationCatalog.html) | 5 | 4 |
| [Recreation Activities Catalog](RecreationActivitiesCatalog.html) | 28 | 52 |
| [Resources Catalog](ResourcesCatalog.html) | 7 | 15 |
| [Sobriety Settings Catalog](SobrietySettingsCatalog.html) | 8 | 2 |
| [Sobriety Shift Rules Catalog](SobrietyShiftRulesCatalog.html) | 7 | 3 |
| [Sobriety Stages Catalog](SobrietyStagesCatalog.html) | 11 | 4 |
| [Spells Catalog](SpellsCatalog.html) | 24 | 8 |
| [Task Prerequisites Catalog](TaskPrerequisitesCatalog.html) | 10 | 3 |
| [Task Staffing Rules Catalog](TaskStaffingRulesCatalog.html) | 7 | 13 |
| [Task Template Flows Catalog](TaskTemplateFlowsCatalog.html) | 8 | 44 |
| [Task Templates Catalog](TaskTemplatesCatalog.html) | 13 | 13 |
| [Territories Catalog](TerritoriesCatalog.html) | 12 | 4 |
| [Territory Settings Catalog](TerritorySettingsCatalog.html) | 8 | 14 |
| [Tier Spells Catalog](TierSpellsCatalog.html) | 9 | 15 |
| [Time Settings Catalog](TimeSettingsCatalog.html) | 10 | 7 |
| [Training Catalog](TrainingCatalog.html) | 10 | 9 |
| [Upgrades Catalog](UpgradesCatalog.html) | 7 | 0 (header only) |
| [Vehicle Types Catalog](VehicleTypesCatalog.html) | 6 | 2 |
| [Vial Roles Catalog](VialRolesCatalog.html) | 7 | 5 |
| [Weapons Catalog](WeaponsCatalog.html) | 13 | 5 |

## Design meaning

Reviewed findings are in [Workbench Data Review](workbench-data-review.html). They are not yet integrated into the catalog pages. Back to [GDD Overview](GddOverview.html).
