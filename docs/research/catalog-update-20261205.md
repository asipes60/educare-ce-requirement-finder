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
| Crisis Assessment in Schools (NBCC-2026-007), 6 CE hours, $79.99 | Access public, status paid; 46 units; completion requires all units; legacy "OLD KC1" unit omitted from the unit map but still in the Module 1 learning path (corrected below) | Published November 2 on Adam's instruction; all twelve sections Paid; credit ledger and 6.0 expansion ledger; certificate template v10 with Complete all learning activities; legal review closed by Adam | Test-learner run (flag 5); publication-week legal rechecks (flags 13, 14) |
| Telehealth in Schools (NBCC-2026-010), 3 CE hours, $49.99 | Access public, status paid; 32 units; completion requires all units | NBCC auditor run November 14: 65 items, 63 pass, 2 partial, 0 fail; exam sign-off November 6; legal-content gate closed November 6 | Certificate hours line never rendered on an issued certificate (flag 10); learner walk-through (flag 11) |
| Counseling Theories for School-Based Practice (NBCC-2026-003), 4 CE hours | Access public, status paid; 21 units; completion requires all units | Sections moved from Draft to purchaser access November 10; v9 certificate installed and license field mapped October 22; 4 hours corroborated by the course record | Course evaluation review, media-accessibility review, completion-date output and test-learner run not recorded as complete; Airtable record still carries the October 21 "HOLD FROM CE FINDER" note |

The three courses carry the same unresolved caveats as the courses already recommended: no enrolled-learner walk-through is on record, and native v9/v10 certificate previews left the completion date blank. Arizona remains held because its rule requires the completion date on the certificate. (Superseded by the follow-up below: issued certificates do print the date.)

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

## Correction and readiness follow-up (later on December 5)

**Correction.** The readiness table first said the legacy "OLD KC1 - DELETE (replaced)" unit was absent. That read used the course API's unit map, which leaves the unit out. The Module 1 learning path still held it as a required entry, hidden from learners and from the admin outline. On a test-learner run it blocked the Crisis certificate ("You have to complete 1 more activities") after every visible unit was complete. With Adam's approval the entry was removed through the course editor's own learning-path save. The path now holds 46 units, and the replacement knowledge check is intact. Admin progress for the test account then showed every Crisis section complete except the unclaimed certificate. No real learner was enrolled in Crisis before the run.

**Completion date.** Certificates issued from the live templates print the completion date. A Minor Consent certificate issued November 21 shows 11/21/2026. Test certificates issued on Telehealth and Counseling Theories on December 5 show 12/05/2026. The blank date appeared only in native template previews. This removes the factual basis for holding Arizona on the date requirement. Arizona eligibility is unchanged until Adam decides and the state rule is re-verified.

**Test-learner runs (admin-created test account, license field "QA-TEST-0001").**

| Course | Result |
|---|---|
| Telehealth | Sequential gating works; 5 knowledge checks and the evaluation submitted; final exam delivers 25 of 30 (5 per module), 80% to pass, 3 attempts; post-pass feedback shows answers and rationales; certificate issued with name, title, date, "3.0 CE Hours" and license |
| Crisis | 46 learner-visible units; 10 knowledge checks, evaluation and final exam (40 of 60, 80%, 3 attempts) completed; certificate blocked by the legacy unit until it was removed; after the fix the learner claimed the certificate, issued with name, title, date, "6.0 CE Hours" and license |
| Counseling Theories | Gating works; evaluation and final exam (25 questions, 80%) completed; certificate issued with name, title, date, "4 CE Hours" and license |

Findings that stay open with the course owner, not the Finder: the Telehealth certificate prints "3.0 CE Hours" rather than the approved "3.0 NBCC CE Hours (1.75 Law and Ethics)"; the Theories evaluation has no program date or version line, no "met expectations" item and only one required item; the Theories exam states no attempt limit and offers "Retake" after a pass; and the five Theories case videos have downloadable transcripts but no captions.

Test submissions and certificates for all three courses were deleted and the account was unenrolled from all three. Finder matching is unchanged by this follow-up.

## Arizona and course-owner follow-up (later on December 5)

**Arizona enabled.** Adam approved adding Arizona. A.A.C. R4-6-802(D)(1) was re-read in Supp. 25-3 and is unchanged: Arizona accepts NBCC-approved continuing education, including approved online providers. The Board's CE tracker directions say the same. R4-6-803(B) requires a signed certificate with the program title, sponsor name, address and telephone, presenter, program date and clock hours. Issued EduCare certificates print each element. The v9 template carried an outdated telephone number, so v10 was installed first (below). Arizona LPC, LMFT and LCSW now receive HIPAA/FERPA, Systems, Crisis, Telehealth and Theories as general CE. The learner condition says these hours are not claimed for Arizona's required ethics or mental-health-law, cultural, technology or tutorial hours, and asks learners to keep each certificate for 24 months after renewal. Arizona BCBA stays unmatched. Verified combinations: 20.

| Combination | Courses after this follow-up |
|---|---|
| California LPCC, LMFT, LCSW | HIPAA/FERPA 5, Systems 3, Minor Consent 1, Crisis 6, Telehealth 3, Theories 4 |
| Other 17 verified combinations (AZ LPC, LMFT, LCSW plus the 14 listed above) | HIPAA/FERPA, Systems, Crisis, Telehealth, Theories |
| New Mexico social work, Connecticut LMFT and LCSW, all conditional and unresolved rows, psychologists, BCBA, BCaBA | None |

**Certificate template v10 on every NBCC course.** HIPAA/FERPA, Counseling Systems, Minor Consent and Counseling Theories were moved from v9 to the same v10 file that Crisis uses. The only change is the telephone, (951) 338-6744. Read-back shows that file on all five of those certificate units. Telehealth keeps its own v10 variant (`v10_Telehealth`), which was not changed. The Theories certificate editor renders the new number. The form field names are identical, so the name, title, date, credits and license mappings carry over.

**Telehealth certificate label.** Adam keeps "3.0 CE Hours" as is.

**Counseling Theories fixes (on Adam's instruction).**
- Evaluation now matches the audited Telehealth evaluation. It has a program-date line ("home study, course version 1.0, revised December 5, 2026; your submission date is recorded as the program completion date") and a required "Did this program meet your expectations?" item (Yes, Partially, No). Rating items 1 to 13 are required and the two open comments stay optional. The platform item reads "for this course". The accommodations item gained its missing 0 = N/A option.
- Final exam: 3 attempts, retake offered only after a failed attempt, 80% to pass. The exam intro, the Welcome page ("You will have 3 attempts to pass the assessment"), the course page ("(3 attempts)") and the syllabus PDF ("up to 3 attempts", revised December 5, 2026) now say so. The November 7 syllabus is kept in the course folder's Published Snapshots.
- Captions: all five case videos already carry burned-in open captions. Frames sampled in every video match the verbatim transcripts word for word. Each video's "Download Transcript Here" button resolves to its transcript PDF (HTTP 200). No separate caption track was added, because it would duplicate the on-screen text. A toggleable track remains optional.

No MailerLite item was created.
