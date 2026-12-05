export const states = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
];

export const licenseFamilies = [
  {
    key: "lpc-lpcc-lmhc",
    label: "LPC / LPCC / LMHC",
    publicLabel: "Counselor",
  },
  {
    key: "lmft",
    label: "LMFT",
    publicLabel: "Marriage and Family Therapist",
  },
  {
    key: "lcsw-lisw",
    label: "LCSW / LISW",
    publicLabel: "Clinical Social Worker",
  },
  {
    key: "psychologist",
    label: "Psychologist",
    publicLabel: "Psychologist",
  },
  {
    key: "bcba",
    label: "BCBA / BCBA-D",
    publicLabel: "Behavior Analyst",
  },
  {
    key: "bcaba",
    label: "BCaBA",
    publicLabel: "Assistant Behavior Analyst",
  },
];

const californiaBbsCategories = [
  {
    name: "Law and Ethics",
    hours: 6,
    recurrence: "Every renewal",
    countsTowardTotal: true,
    notes: "Must be completed during each renewal period.",
  },
  {
    name: "Suicide Risk Assessment and Intervention",
    hours: 6,
    recurrence: "One time",
    countsTowardTotal: true,
    notes:
      "Required for licensees who renew or reactivate after January 1, 2021, unless previously satisfied.",
  },
  {
    name: "Telehealth",
    hours: 3,
    recurrence: "One time",
    countsTowardTotal: true,
    notes:
      "Required for licensees who renew or reactivate after July 1, 2023, unless previously satisfied.",
  },
  {
    name: "HIV/AIDS",
    hours: 7,
    recurrence: "First renewal only",
    countsTowardTotal: true,
    notes:
      "Required for LMFT, LCSW, and LPCC licensees at first renewal when not previously satisfied.",
  },
];

const californiaBbsBase = {
  status: "verified",
  stateCode: "CA",
  board: "California Board of Behavioral Sciences",
  renewalCycle: "Every 2 years",
  totalHours: 36,
  unitLabel: "CE hours",
  categories: californiaBbsCategories,
  sourceUrls: [
    "https://www.bbs.ca.gov/licensees/cont_ed.html",
    "https://www.bbs.ca.gov/pdf/forms/cechart.pdf",
  ],
  lastReviewed: "2026-06-14",
};

export const verifiedRequirements = [
  {
    ...californiaBbsBase,
    id: "CA-lpc-lpcc-lmhc",
    licenseKey: "lpc-lpcc-lmhc",
    licenseLabel: "LPCC / LPC / LMHC",
  },
  {
    ...californiaBbsBase,
    id: "CA-lmft",
    licenseKey: "lmft",
    licenseLabel: "LMFT",
  },
  {
    ...californiaBbsBase,
    id: "CA-lcsw-lisw",
    licenseKey: "lcsw-lisw",
    licenseLabel: "LCSW / LISW",
  },
];

// Published courses only. Draft readiness details stay in the audit evidence.
export const educareCourses = [
  {
    "id": "nbcc-hipaa-ferpa-school-based",
    "title": "Navigating HIPAA and FERPA for School-Based Support Providers",
    "creditValue": 5,
    "creditUnit": "CE hours",
    "url": "https://educarecomplete.com/course/navigating-hipaa-and-ferpa-for-school-based-support-providers",
    "track": "NBCC",
    "status": "available",
    "approvalStatus": "approved",
    "providerStatement": "EduCare, LLC, NBCC ACEP No. 8109.",
    "matchType": "general",
    "categoryCredit": null,
    "lastReviewed": "2026-10-20"
  },
  {
    "id": "nbcc-counseling-systems",
    "title": "Counseling Systems for School-Based Practitioners",
    "creditValue": 3,
    "creditUnit": "CE hours",
    "url": "https://educarecomplete.com/course/counseling-systems-for-school-based-application",
    "track": "NBCC",
    "status": "available",
    "approvalStatus": "approved",
    "providerStatement": "EduCare, LLC, NBCC ACEP No. 8109.",
    "matchType": "general",
    "categoryCredit": null,
    "lastReviewed": "2026-10-21"
  },
  {
    "id": "nbcc-california-minor-consent",
    "title": "Applying Minor Consent Laws in California for School-Based Mental Health Services",
    "creditValue": 1,
    "creditUnit": "CE hour",
    "url": "https://educarecomplete.com/course/applying-minor-consent-laws-in-california-for-school-based-mental-health-services",
    "track": "NBCC",
    "status": "available",
    "approvalStatus": "approved",
    "providerStatement": "EduCare, LLC, NBCC ACEP No. 8109.",
    "matchType": "general",
    "categoryCredit": null,
    "lastReviewed": "2026-10-20"
  },
  {
    "id": "nbcc-crisis-assessment-schools",
    "title": "Crisis Assessment in Schools: Suicide Risk Assessment and Intervention for School-Based Clinicians",
    "creditValue": 6,
    "creditUnit": "CE hours",
    "url": "https://educarecomplete.com/course/suicidal-ideation-and-self-harm-in-school-settings",
    "track": "NBCC",
    "status": "available",
    "approvalStatus": "approved",
    "providerStatement": "EduCare, LLC, NBCC ACEP No. 8109.",
    "matchType": "general",
    "categoryCredit": null,
    "lastReviewed": "2026-12-05"
  },
  {
    "id": "nbcc-telehealth-in-schools",
    "title": "Telehealth in Schools: Legal, Ethical, and Clinical Standards",
    "creditValue": 3,
    "creditUnit": "CE hours",
    "url": "https://educarecomplete.com/course/telehealth-in-schools-legal-ethical-and-clinical-standards",
    "track": "NBCC",
    "status": "available",
    "approvalStatus": "approved",
    "providerStatement": "EduCare, LLC, NBCC ACEP No. 8109.",
    "matchType": "general",
    "categoryCredit": null,
    "lastReviewed": "2026-12-05"
  },
  {
    "id": "nbcc-counseling-theories",
    "title": "Counseling Theories for School-Based Practice",
    "creditValue": 4,
    "creditUnit": "CE hours",
    "url": "https://educarecomplete.com/course/advanced-counseling-theories-school-based-practice-application-ethics-diversity",
    "track": "NBCC",
    "status": "available",
    "approvalStatus": "approved",
    "providerStatement": "EduCare, LLC, NBCC ACEP No. 8109.",
    "matchType": "general",
    "categoryCredit": null,
    "lastReviewed": "2026-12-05"
  }
];
