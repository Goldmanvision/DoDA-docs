# Legacy Translation

Status: WIP. This section records legacy implementation evidence. It does not record approved Unity design.

## Overview

DoDA first existed as a first-person prototype in the GZDoom family of engines (UZDoom), written in ZScript, with a separate C++ module that simulated parts of the department and showed them through the FOIMS-X interface. Legacy Translation records what that prototype did, what evidence of it remains in the doda-core files, and what carries into Unity 6000.3 and C#. Where the owner described the prototype and the files do not show it, the page says so.

## How to read these pages

- Project Files copy: read from the copy uploaded to the project. Where a page says it was compared with the feature branch, that comparison used the GitHub branch `feature/workbench-data-bridge`, not the local E:\Dev\doda-core repository, which has not been compared.
- Owner statement: described by the project owner and not found in the files.
- Not yet checked: not compared with the local repository.

## Pages

- [Legacy Prototype Overview](LegacyPrototypeOverview.html) covers the engine layout, handlers, classes and native bridge.
- [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) covers key bindings and weapon classes.
- [Prototype Map Sequence](PrototypeMapSequence.html) covers the MAPINFO chain and the owner walkthrough.
- [Prototype Mission System](PrototypeMissionSystem.html) covers the mission files, strings and flow.

## Related pages

[GDD Overview](GddOverview.html), [Game Design](GameDesign.html), [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
