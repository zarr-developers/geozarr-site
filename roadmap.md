---
description: GeoZarr V1 release roadmap — text freeze for the conventions on 18 December 2026 and for the V1 document on 22 December, SWG vote from 12 to 26 January 2027, then OGC Architecture Board review and public comment.
---

# V1 Roadmap

GeoZarr V1 is an OGC candidate standard that cites the `proj`, `spatial` and `multiscales` conventions at their v1.0 releases. The SWG approved the first V1 roadmap in February 2026 and set the dates of the January vote at its [19 November 2026 meeting](/minutes/2026-11-19). The freeze dates below were updated on 15 December 2026. The V1 document was frozen for review on 22 December 2026 and can be read as the [Editor's draft](https://zarr.dev/geozarr-spec/documents/standard/geozarr.html).

| Convention | Repo |
|------------|------|
| **proj** (`proj:`) | [zarr-conventions/proj](https://github.com/zarr-conventions/proj) |
| **spatial** (`spatial:`) | [zarr-conventions/spatial](https://github.com/zarr-conventions/spatial) |
| **multiscales** | [zarr-conventions/multiscales](https://github.com/zarr-conventions/multiscales) |

## Timeline

| When | Milestone |
|------|-----------|
| 18 December 2026 | **Text freeze** for the `proj`, `spatial` and `multiscales` conventions |
| 22 December 2026 | **Text freeze** for the V1 document |
| 22 December – 5 January | Review period; comments and substantive objections are raised on GitHub by 5 January |
| 7 January 2027 | SWG meeting: decide on objections raised during the review period |
| 7 – 12 January | Changes agreed at the meeting are made |
| 8 January | v1.0 releases of the conventions tagged |
| 12 – 26 January | **SWG vote** to release the candidate standard for OGC review |
| February – March (estimate) | OGC Architecture Board and Naming Authority review, then a 30-day public comment period |
| April (estimate) | SWG responds to comments and votes to release the document for adoption |
| Summer 2027 at the earliest | 45-day OGC Technical Committee vote, then adoption |

The dates through January are set by the SWG. The later dates depend on OGC review schedules and are estimates.

## Milestone 1: Text Freeze

**Target:** 18 December 2026 for the conventions, 22 December 2026 for the V1 document

All content complete and ready for formal review. After the freeze only editorial corrections are made. Comments and substantive objections are raised by 5 January and decided at the 7 January meeting. The changes agreed there are made between 7 and 12 January, before the vote opens.

**Exit Criteria:**

- V1 document on the OGC template, with requirements classes, conformance classes and an abstract test suite
- Fixes to the three conventions merged, with Semantic Versioning adopted from v1.0
- JSON Schemas stable and validated
- A decision on where the v1.0 schemas and specifications are published ([geozarr-spec#152](https://github.com/zarr-developers/geozarr-spec/issues/152)): decided on 17 December, at `https://zarr-conventions.github.io/<name>/v1.0/` from the v1.0 releases
- At least 3 implementations documented for each convention
- A decision on every open issue: resolved, or deferred to a later version

## Milestone 2: Review and Pre-Vote Edits

**Target:** 22 December 2026 – 12 January 2027

The frozen text is open for comments and objections until 5 January. The SWG decides on them at its 7 January meeting, and the agreed changes are made before the vote opens on 12 January.

**Exit Criteria:**

- Comments and objections raised by 5 January decided at the 7 January meeting: resolved, declined, or deferred to a later version
- Agreed changes merged by 12 January

## Milestone 3: SWG Vote

**Target:** 12 – 26 January 2027

The SWG votes by email to release the candidate standard for review by the OGC Architecture Board and the Naming Authority, ahead of public comment. This is not the final adoption vote, which belongs to the OGC Technical Committee.

**Exit Criteria:**

- Objections from the review period resolved
- v1.0 releases of `proj`, `spatial` and `multiscales` tagged, and cited by the V1 document
- SWG vote passed

OGC members who wish to vote need to opt in to the SWG on [Agora](https://agora.ogc.org/c/discover-swgs/geozarr-swg) and ask for voting status. A 30-day waiting period applies, so members who had not opted in by 13 December may not be eligible for this vote. See [Get Involved](/get-involved).

## Milestone 4: OGC Review and Public Comment

**Target:** February – March 2027 (estimate)

OGC staff take the document to the Architecture Board and the Naming Authority, and it is released for public comment.

**Exit Criteria:**

- Architecture Board and Naming Authority review complete
- 30-day public comment period completed

## Milestone 5: Adoption

**Target:** Summer 2027 at the earliest

**Exit Criteria:**

- Comments addressed by the SWG
- SWG vote to release the document for adoption passed
- OGC Technical Committee vote passed
- Release artifacts published

## After V1

The conventions follow Semantic Versioning from v1.0, so data written for v1.0 stays valid through every 1.x release.

- **1.1:** support for other kinds of coordinates, explicit coordinates first
- **2.0:** proposals that would make v1.0 data invalid
- Linked datasets convention (multi-variable relationships, heterogeneous coordinates)

## Progress Tracking

<script setup>
import { data } from './roadmap.data.js'
</script>

<RoadmapTracker :milestones="data.milestones" />

View the full [GitHub Project Board](https://github.com/orgs/zarr-developers/projects/12) for details.
