/**
 * TREC Sales Agent Pre-Licensing Course Structure
 * Source: Champions School of Real Estate 2025 (180-hour program)
 *
 * Each course is 30 hours. Chapter counts derived from the textbooks.
 */

export const COURSES = [
  {
    id: 'prin1',
    title: 'Principles of Real Estate 1',
    shortTitle: 'Principles 1',
    hours: 30,
    color: '#3b82f6', // blue
    chapters: [
      { id: 'prin1-ch1', title: 'Introduction to Real Estate' },
      { id: 'prin1-ch2', title: 'Real Property vs. Personal Property' },
      { id: 'prin1-ch3', title: 'Estates in Land' },
      { id: 'prin1-ch4', title: 'Ownership & Interests' },
      { id: 'prin1-ch5', title: 'Legal Descriptions' },
      { id: 'prin1-ch6', title: 'Encumbrances & Liens' },
      { id: 'prin1-ch7', title: 'Real Estate Contracts Intro' },
      { id: 'prin1-ch8', title: 'Financing Overview' },
      { id: 'prin1-ch9', title: 'Federal & State Legislation' },
      { id: 'prin1-ch10', title: 'Closing & Settlement' },
    ],
  },
  {
    id: 'prin2',
    title: 'Principles of Real Estate 2',
    shortTitle: 'Principles 2',
    hours: 30,
    color: '#8b5cf6', // purple
    chapters: [
      { id: 'prin2-ch1', title: 'Real Estate Appraisal' },
      { id: 'prin2-ch2', title: 'Real Estate Financing Principles' },
      { id: 'prin2-ch3', title: 'Government Powers & Land Use' },
      { id: 'prin2-ch4', title: 'Environmental Issues' },
      { id: 'prin2-ch5', title: 'Fair Housing & ADA' },
      { id: 'prin2-ch6', title: 'Property Management' },
      { id: 'prin2-ch7', title: 'Transfer of Title' },
      { id: 'prin2-ch8', title: 'Title Insurance & Closing' },
      { id: 'prin2-ch9', title: 'Real Estate Math' },
      { id: 'prin2-ch10', title: 'Investment & Taxation' },
    ],
  },
  {
    id: 'agency',
    title: 'Law of Agency',
    shortTitle: 'Agency',
    hours: 30,
    color: '#22c55e', // green
    chapters: [
      { id: 'agency-ch1', title: 'Agency Concepts' },
      { id: 'agency-ch2', title: 'Creation & Types of Agency' },
      { id: 'agency-ch3', title: 'Duties to Clients' },
      { id: 'agency-ch4', title: 'Duties & Disclosures to Third Parties' },
      { id: 'agency-ch5', title: 'Termination of Agency' },
      { id: 'agency-ch6', title: 'Broker Responsibilities' },
      { id: 'agency-ch7', title: 'TREC & Licensing' },
      { id: 'agency-ch8', title: 'Intermediary Relationships' },
      { id: 'agency-ch9', title: 'Property Management & Agency' },
      { id: 'agency-ch10', title: 'Agency, Ethics, and the Law' },
      { id: 'agency-ch11', title: 'DTPA & Consumer Protection' },
      { id: 'agency-ch12', title: 'Implementation & Presentation' },
    ],
  },
  {
    id: 'contracts',
    title: 'Law of Contracts',
    shortTitle: 'Contracts',
    hours: 30,
    color: '#f97316', // orange
    chapters: [
      { id: 'contracts-ch1', title: 'Nature of Contracts' },
      { id: 'contracts-ch2', title: 'Anti-Trust & Real Estate' },
      { id: 'contracts-ch3', title: 'Contract Basics' },
      { id: 'contracts-ch4', title: 'Community & Separate Property' },
      { id: 'contracts-ch5', title: 'Real Estate Contracts' },
      { id: 'contracts-ch6', title: 'Offer & Acceptance' },
      { id: 'contracts-ch7', title: 'Statute of Frauds & Remedies' },
      { id: 'contracts-ch8', title: 'Discharge & Performance' },
      { id: 'contracts-ch9', title: 'DTPA in Contract Context' },
      { id: 'contracts-ch10', title: 'Leases & Landlord-Tenant' },
      { id: 'contracts-ch11', title: 'Common Contract Mistakes' },
    ],
  },
  {
    id: 'forms',
    title: 'Promulgated Contract Forms',
    shortTitle: 'Forms',
    hours: 30,
    color: '#eab308', // yellow
    chapters: [
      { id: 'forms-ch1', title: 'TREC & Contract Forms Overview' },
      { id: 'forms-ch2', title: 'One to Four Family Contract' },
      { id: 'forms-ch3', title: 'Financing & Closing' },
      { id: 'forms-ch4', title: 'Covenants, Commitments & Notices' },
      { id: 'forms-ch5', title: 'Addenda & Amendments' },
      { id: 'forms-ch6', title: 'Other TREC Forms' },
      { id: 'forms-ch7', title: 'Special Provisions' },
      { id: 'forms-ch8', title: 'Broker & Agent Obligations' },
      { id: 'forms-ch9', title: 'Case Studies' },
    ],
  },
  {
    id: 'finance',
    title: 'Real Estate Finance',
    shortTitle: 'Finance',
    hours: 30,
    color: '#06b6d4', // cyan
    chapters: [
      { id: 'finance-ch1', title: 'Money & the Monetary System' },
      { id: 'finance-ch2', title: 'Lending Institutions' },
      { id: 'finance-ch3', title: 'Government Roles in Finance' },
      { id: 'finance-ch4', title: 'Secondary Mortgage Market' },
      { id: 'finance-ch5', title: 'Instruments of Real Estate Finance' },
      { id: 'finance-ch6', title: 'Conventional Loans' },
      { id: 'finance-ch7', title: 'Mortgage Loan Origination' },
      { id: 'finance-ch8', title: 'Government Loan Programs' },
      { id: 'finance-ch9', title: 'Closing the Real Estate Transaction' },
      { id: 'finance-ch10', title: 'Defaults & Foreclosures' },
    ],
  },
];

/** Chapter progress stages */
export const STAGES = {
  NOT_STARTED: 0,
  IN_PROGRESS: 1,
  COMPLETE: 2,
};

export const STAGE_LABELS = ['Not Started', 'In Progress', 'Complete'];
export const STAGE_COLORS = ['#475569', '#eab308', '#22c55e'];
