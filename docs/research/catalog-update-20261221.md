# Catalog update, December 21, 2026

Adds Measurement-Based Care in School Mental Health to Finder matching. Course readiness and state eligibility remain separate checks; this update changes the course catalog only. No state gate, provider pathway or learner condition changed.

## Course

| Field | Value |
|---|---|
| Title | Measurement-Based Care in School Mental Health: From Assessment to Treatment Outcomes |
| Course ID | NBCC-2026-013 (EduCare Courses, NBCC Courses `recePMk9e1FGYo29I`) |
| Credit | 3.0 NBCC CE hours, General; NBCC Content Areas 6 (Assessment) and 7 (Research and Program Evaluation) |
| Delivery | On-demand, self-paced home study, text and five case-consult videos, final exam |
| Price | $49.99 |
| State | Published December 21, 2026 on Adam's instruction; Airtable Status Published; public course page reads 3.0 NBCC CE hours, $49.99, home study, with the NBCC approval statement |
| Finder ID | `nbcc-measurement-based-care` |

## Matching decision

The course joins every one of the 20 verified state/profession combinations as general renewal CE (`matchType: general`, `categoryCredit: null`):

| Combination | Courses after this update |
|---|---|
| California LPCC, LMFT, LCSW | HIPAA/FERPA 5, Systems 3, Minor Consent 1, Crisis 6, Telehealth 3, Theories 4, Measurement-Based Care 3 |
| Other 17 verified combinations (AZ LPC, LMFT, LCSW; CT LPC; NM LPC, LMFT; OH LPC, LMFT, LCSW; TX LPC, LMFT, LCSW; VA LPC, LMFT; WA LPC, LMFT, LCSW) | HIPAA/FERPA, Systems, Crisis, Telehealth, Theories, Measurement-Based Care |
| New Mexico social work, Connecticut LMFT and LCSW, all conditional and unresolved rows, psychologists, BCBA, BCaBA | None |

Why each verified gate admits the course without a new state review:

- Every verified gate is an NBCC provider pathway for home study or distance learning. None is course-specific beyond a relevance test, and the course is NBCC home study with an assessment.
- Relevance tests (CT "safe and competent professional counseling"; OH and WA "relevant to the profession"; NM "within professional scope"; VA "relevant home study"): progress monitoring, reliable change and outcome-based treatment decisions are core counseling assessment and program-evaluation practice (NBCC Content Areas 6 and 7).
- Washington's test of comprehension: the course ends in a final exam.
- Texas: the gate is a provider allocation, not a course list. Learners still see the 12 or 15 hour combined other-provider limit, which the larger list can exceed; the learner condition already states it.
- Virginia: the home-study affidavit condition already shows on the card.

No mandatory-topic credit is claimed. The course is not presented as meeting any state's ethics, law, jurisprudence, suicide, telehealth, cultural, supervision or technology category. California's LEP audience is not a Finder license family, so it is out of scope here.

## Open course items carried forward (owner, not Finder)

From the course record's Open Compliance Flags on December 21: the block after a third failed exam attempt is untested, and checkout has not been tested since the course left Draft. The course publishes with the older certificate template and without a video watch-percentage rule, both by Adam's decision on December 20. Earlier Finder additions carried comparable open readiness items.

## Growth Hub

No Growth Hub change. Matching is derived in `src/course-eligibility.mjs` and `src/data.mjs`, not from Airtable. The `Course Match IDs` field in Growth Hub CE Requirements is empty on every row (checked December 21), and the public cache does not ship it.

## Release

Module query versions move from `20261205-2` to `20261221-1`. The LearnWorlds host iframe keeps `?v=20261205-2-public`; the deployed index loads the new module versions.

## Catalog drift: two December 12 courses (separate commit)

The same check found two more published NBCC courses missing from matching. The EduCare Courses base lists nine Published NBCC records; the Finder knew six before this update.

| Course | Record | Credit and price | Live page (December 21) |
|---|---|---|---|
| Navigating IEPs and 504s as a School-Based Clinician (NBCC-2026-006) | `rec54GAEiyZpz3HNS` | 4.0 CE hours, $59.99; Content Areas 6 and 8 | Public, 4.0 NBCC CE hours, $59.99, home study text and video |
| School Avoidance and Chronic Absenteeism: Clinical Assessment, Intervention, and Reentry Planning (NBCC-2026-011) | `recCz8HHhaYCNS0wX` | 3.0 CE hours, $49.99; Content Areas 1 and 6 | Public, 3.0 NBCC CE hours, $49.99, home study text and video |

Both were published December 12 on Adam's instruction. IEP/504's open flags list no blocking item (exam bank sign-off and attorney exception recorded December 12). They join the same 20 verified combinations as general CE, on the same reasoning as above, with no mandatory-topic credit. Both carry California legal callouts; the existing learner conditions already say California examples do not establish other states' law.

With all three courses, California shows nine courses and the other 17 verified combinations show eight.
