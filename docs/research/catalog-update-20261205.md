# Catalog update, December 5, 2026

Adds three published NBCC courses to Finder matching. Course readiness and state eligibility remain separate checks; this update changes course readiness only. No state gate, provider pathway or learner condition changed.

## Live audit before the change

| Check | Result |
|---|---|
| `npm test` on the October 23 release | 42 passed, 0 failed |
| Deployed GitHub Pages files vs this repository | `index.html`, `app.mjs`, `ce-finder.mjs`, `data.mjs`, `course-eligibility.mjs`, `styles.css` and `requirements.json` byte-identical |
| LearnWorlds host `/ce-requirement-finder` | HTTP 200; iframe `?v=20261021-2-ready` loads and auto-resizes |
| Standalone app | 50 states, 6 license families, registry loaded, no runtime errors |
| Sample selections (CA LPCC, TX LMFT, OH LCSW, AZ LPC, NY LCSW, FL BCBA) | Matches equal the allowlist; AZ, NY and FL show requirements without a course section |
| Course destinations | All returned HTTP 200 |

No defect was found in the running Finder. The gap was catalog drift: the live catalog lists six NBCC courses and matching knew three.

## Catalog reconciliation

The public `/courses` page and the EduCare Courses Airtable base (`appO2kARkHl4yyKDm`, NBCC Courses) both list exactly six published NBCC courses. Every other NBCC record is Draft or In Production. Non-CE products on `/courses` (Documentation System, Starter Guide, Clinical Supervision, Behavior Data Collection Toolkit) remain excluded. No BACB course is published.

## Readiness evidence for the added courses

Read from the LearnWorlds author course API (signed in, read-only) and the Airtable course records on December 5.

| Course | Live state | Evidence on record | Open items carried forward |
|---|---|---|---|
| Crisis Assessment in Schools (NBCC-2026-007), 6 CE hours, $79.99 | Access public, status paid; 46 units; completion requires all units; legacy "OLD KC1" unit absent | Published November 2 on Adam's instruction; all twelve sections Paid; credit ledger and 6.0 expansion ledger; certificate template v10 with Complete all learning activities; legal review closed by Adam | Test-learner run (flag 5); publication-week legal rechecks (flags 13, 14) |
| Telehealth in Schools (NBCC-2026-010), 3 CE hours, $49.99 | Access public, status paid; 32 units; completion requires all units | NBCC auditor run November 14: 65 items, 63 pass, 2 partial, 0 fail; exam sign-off November 6; legal-content gate closed November 6 | Certificate hours line never rendered on an issued certificate (flag 10); learner walk-through (flag 11) |
| Counseling Theories for School-Based Practice (NBCC-2026-003), 4 CE hours | Access public, status paid; 21 units; completion requires all units | Sections moved from Draft to purchaser access November 10; v9 certificate installed and license field mapped October 22; 4 hours corroborated by the course record | Course evaluation review, media-accessibility review, completion-date output and test-learner run not recorded as complete; Airtable record still carries the October 21 "HOLD FROM CE FINDER" note |

The three courses carry the same unresolved caveats as the courses already recommended: no enrolled-learner walk-through is on record, and native v9/v10 certificate previews left the completion date blank. Arizona remains held because its rule requires the completion date on the certificate.

## Owner approval

Adam asked for the Finder to include all new live courses. On December 5 he chose to include Counseling Theories with its open checks, lifting its October 21 Finder hold. This approval covers Finder display only. It does not close the Theories, Crisis or Telehealth readiness flags.

## Matching decisions

| Combination | Courses after this update |
|---|---|
| California LPCC, LMFT, LCSW | HIPAA/FERPA 5, Systems 3, Minor Consent 1, Crisis 6, Telehealth 3, Theories 4 |
| Other 14 verified combinations (CT LPC; NM LPC, LMFT; OH LPC, LMFT, LCSW; TX LPC, LMFT, LCSW; VA LPC, LMFT; WA LPC, LMFT, LCSW) | HIPAA/FERPA, Systems, Crisis, Telehealth, Theories |
| Arizona, New Mexico social work, Connecticut LMFT and LCSW, all conditional and unresolved rows, psychologists, BCBA, BCaBA | None |

All matches stay general renewal CE. No claim is made that Crisis meets California's suicide risk assessment requirement, that Telehealth meets California's telehealth or law-and-ethics requirement, or that any course meets a Texas ethics, telehealth or jurisprudence category. Texas learners still see the shared 12 or 15 hour allocation, which the larger course list can now exceed; the learner condition already states the limit.

Theories was already listed in 14 verified evidence rows from earlier reviews and is now added to the three Texas rows, where it was absent only because it was held when Texas was vetted on October 21. The Texas gate is a provider allocation and is not course-specific.

## Verification after the change

See the release receipt in the session record. The regression suite now pins the six-course catalog, the six California matches, five matches for other verified rows, the Texas course list, and that the three added courses appear only where a verified gate lists them and always as general CE.
