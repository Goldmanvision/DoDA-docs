# Recreation and Places

Status: WIP. Basis: Workbench data from the feature branch of doda-core (personal care place types and features, recreation activities) and owner decisions of October 2026. All 20 place types and all 52 activities are inactive, and the effect values are placeholders. Nothing here is verified in Unity.

## Overview

Between tasks, off-duty personnel go places. A place type is a kind of location, such as a hotel, a restaurant or a bowling alley, and it offers features like food, rest, recreation or alcohol service. A recreation activity is something a person does at a place: bowl, hike, watch a film or have a drink. Each activity has a duration, a choice of company (alone, with friends or with strangers), a minimum energy to start, and effects on stress, fatigue and hunger. Effects are written as named levels, from minimal up through low, moderate, high and very high to full, and the numbers behind those levels are on [Effect Levels](EffectLevels.html).

Recreation is how the department pays down the pressure described in [Personnel Conditions](PersonnelConditions.html). A person who is stressed can go to the gym or a resort and come back lighter. It is also where alcohol enters the game. Drinks are recreation activities that raise intoxication and can only be taken off duty. See [Sobriety](Sobriety.html) and [Care and Recovery](CareAndRecovery.html).

## Place types

There are 20 place types. See the [Personal Care Place Types Catalog](PersonalCarePlaceTypesCatalog.html).

| Group | Places | Notes |
| --- | --- | --- |
| Homes | Agent's Home, FBI Safe House | A person's own home belongs to them. The safe house serves as a home but belongs to no agent, and its occupancy depends on the number of beds. Agents can rest and eat there |
| Rest and food | Hotel, Car or Van, Restaurant, Office Kitchen, Cult Mess Hall, Gas Station | The hotel offers rest and food, the car or van offers rest, and the others offer food |
| Recreation | Movie Theater, Shopping Mall, Video Arcade, Amusement Park, Vacation Resort, Luxury Cruise, National Park, Video Rental Store, Bookstore, Bowling Alley, Gym, Bar or Lounge | Placed at random throughout an operational territory |

## Place features

A feature says what a place offers. See the [Personal Care Features Catalog](PersonalCareFeaturesCatalog.html).

| Feature | Meaning |
| --- | --- |
| Food Access | A place where agents can eat |
| Rest Facility | A place for fatigue recovery and off-duty rest |
| Recreation | A place where agents and analysts can do recreational activities |
| Alcohol Service | A place that serves alcoholic drinks. People can drink only while off duty and not on vacation |
| Safe Housing | Deprecated. Replaced by the safe house place type. Kept for ID history and not to be activated |

## Activities by place

There are 52 activities. Durations are in strategic minutes. See the [Recreation Activities Catalog](RecreationActivitiesCatalog.html).

| Place | Activities and durations |
| --- | --- |
| Bowling Alley | Bowl, 20 and longer in steps |
| Bookstore | Buy Books 30, Read Books 20 and longer, Do Research 120 |
| Gym | Exercise 45, Play Basketball 60, Swim 45 |
| National Park | Hike, fishing for 1 hour, 2 hours or all day, camping overnight 840, for three days 4,320 and for a week 10,080 |
| Movie Theater | Double Feature 210, Matinee 100, Late Show 120 |
| Shopping Mall | Window Shop 60, Shopping Trip 120, Food Court 45 |
| Video Arcade | A Few Games 30, Arcade Session 90, Tournament 180 |
| Amusement Park | Games and Sideshows 90, Rides for half a day 240, Full Day 480 |
| Vacation Resort | Pool 180, Spa 120, Resort Weekend 2,880, Resort Week 10,080, and drinks |
| Luxury Cruise | Captain's Dinner 120, Day Cruise 480, One-Week Cruise 10,080 |
| Video Rental Store | Browse 30, Movie Night 150, Marathon 360 |
| Bar or Lounge | Bar Food 45, a Drink 60, Evening Out 180, Karaoke 150, and drinks |
| Restaurant | Drinks only |

Any visit to a bookstore gives the agent a book if they have none. See the [Book Titles Catalog](BookTitlesCatalog.html).

## Reading an activity

Each activity row carries a set of fields.

- The duration, plus a step and a maximum when the player can choose how long to stay.
- The company options, from alone, friends and strangers.
- The energy required to start.
- Effect levels for stress reduction, fatigue cost, hunger restored or lost, and energy restored.
- For some activities a delayed stress gain, and for drinks an intoxication gain level and an off-duty-only flag.

Recreation places carry a cafe-possible flag, and some activities have separate fatigue and hunger levels for a café variant. The data does not describe how the café variant works.

## Drinks

Drinks are 30-minute activities, except shots at 10 minutes, and each gains intoxication by a level. Beer gains a low level, wine a moderate one, a cocktail a high one, whiskey a very high one and shots a full one. Bars offer all five. Restaurants offer beer, wine and cocktails, and resorts offer beer, wine, cocktails and whiskey. All drinks are off duty only.

## Open items

- Everything in this section is inactive.
- The numbers behind the named effect levels are on [Effect Levels](EffectLevels.html). Three of the seven scales have no values yet.
- Many values are placeholders from a template. The data marks them as placeholder values of October 8.
- The Hike activity has no values set.
- The links between place types and features (26 rows) and the care locations (8 rows) are not summarized here.
- How places are generated and found in a territory is not defined.
