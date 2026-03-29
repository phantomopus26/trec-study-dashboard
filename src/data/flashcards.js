/**
 * TREC Exam Flashcards
 * QC'd against Champions School of Real Estate 2025 textbooks.
 * See corrections.js for exam-accuracy overrides.
 *
 * STATUS: QC in progress — corrections identified so far have been applied.
 */

export const FLASHCARDS = [
  // === PRINCIPLES OF REAL ESTATE 1 ===
  {
    id: 'fc-001',
    course: 'prin1',
    front: 'What is the Bundle of Rights?',
    back: 'Four rights of property ownership: (1) Right to Use, (2) Right to Sell/Convey, (3) Right to Pledge/Mortgage, (4) Right to Give Away/Will.',
    examTip: 'Exam uses 4 rights per Champions prep book — not 5.',
  },
  {
    id: 'fc-002',
    course: 'prin1',
    front: 'What are the four government powers over real property? (PETE)',
    back: 'Police Power, Eminent Domain, Taxation, Escheat.',
  },
  {
    id: 'fc-003',
    course: 'prin1',
    front: 'What is the MARIA test for fixtures?',
    back: 'Method of attachment, Adaptability, Relationship of parties, Intention of parties, Agreement of parties.',
  },
  {
    id: 'fc-004',
    course: 'prin1',
    front: 'What are the four unities required for Joint Tenancy? (DUST)',
    back: 'Divestiture (same instrument), Unity of Interest (equal shares), Simultaneous (same time), Title (same title).',
  },
  {
    id: 'fc-005',
    course: 'prin1',
    front: 'What is the difference between real property and personal property?',
    back: 'Real property = land and everything permanently attached. Personal property (chattel) = movable items not attached to land.',
  },
  {
    id: 'fc-006',
    course: 'prin1',
    front: 'What is an easement appurtenant?',
    back: 'An easement attached to a parcel of land that benefits one property (dominant estate) at the expense of another (servient estate). Runs with the land.',
  },
  {
    id: 'fc-007',
    course: 'prin1',
    front: 'What are the three methods of legal description in Texas?',
    back: 'Metes and Bounds, Lot and Block (recorded plat), Government/Rectangular Survey (not common in TX).',
  },

  // === PRINCIPLES OF REAL ESTATE 2 ===
  {
    id: 'fc-020',
    course: 'prin2',
    front: 'What are the three approaches to value in appraisal?',
    back: '(1) Sales Comparison (market), (2) Cost Approach, (3) Income Approach. Sales Comparison is most common for residential.',
  },
  {
    id: 'fc-021',
    course: 'prin2',
    front: 'Sales Comparison Approach requirements?',
    back: 'Requires 3-5 arm\'s-length sales no more than 6 months old. Adjustments are always made TO the comparable, not the subject.',
    examTip: 'Key distinction: adjust the COMP, not the subject.',
  },
  {
    id: 'fc-022',
    course: 'prin2',
    front: 'What is Highest and Best Use?',
    back: 'The most profitable use that is: Legally permitted, Physically possible, Financially feasible, and Economically feasible (FLEP).',
    examTip: 'Added during QC — frequently tested.',
  },
  {
    id: 'fc-023',
    course: 'prin2',
    front: 'What is ad valorem taxation?',
    back: '"According to value" — property taxes are assessed based on the assessed/appraised value of the property multiplied by the tax rate.',
  },
  {
    id: 'fc-024',
    course: 'prin2',
    front: 'What is the difference between a general warranty deed and a special warranty deed?',
    back: 'General warranty: grantor warrants against ALL defects in title, even those that arose before ownership. Special warranty: grantor only warrants against defects arising DURING their ownership.',
  },

  // === LAW OF AGENCY ===
  {
    id: 'fc-040',
    course: 'agency',
    front: 'What are the fiduciary duties? (OLD CAR)',
    back: 'Obedience, Loyalty, Disclosure, Confidentiality, Accountability, Reasonable Care.',
  },
  {
    id: 'fc-041',
    course: 'agency',
    front: 'Who can serve as an intermediary in Texas?',
    back: 'ONLY a broker. A broker acting as intermediary (without appointed associates) CANNOT give advice to either party.',
    examTip: 'Critical: ONLY broker, not sales agent. Without appointments = no advice.',
  },
  {
    id: 'fc-042',
    course: 'agency',
    front: 'What is the Recovery Trust Account?',
    back: 'A TREC-maintained fund to reimburse consumers harmed by license holder misconduct. Limits: $125,000 per lawsuit / $250,000 per license number.',
    examTip: 'Know both limits. Frequently tested.',
  },
  {
    id: 'fc-043',
    course: 'agency',
    front: 'When must the IABS (Information About Brokerage Services) be provided?',
    back: 'At the first substantive dialogue — the first meaningful conversation about a specific property, not just casual contact.',
  },
  {
    id: 'fc-044',
    course: 'agency',
    front: 'What is the difference between a client and a customer?',
    back: 'Client = principal, represented party with fiduciary duties owed. Customer = third party who receives limited services but NO agency relationship.',
  },

  // === LAW OF CONTRACTS ===
  {
    id: 'fc-060',
    course: 'contracts',
    front: 'What are the essential elements of a valid contract?',
    back: 'Competent parties, Offer and acceptance (mutual assent), Legal purpose, Consideration. For real estate: also requires a legal description.',
  },
  {
    id: 'fc-061',
    course: 'contracts',
    front: 'Statute of Frauds — does a contract need to be in writing to be valid?',
    back: 'NO. A contract does NOT need to be in writing to be VALID. Writing is required only for ENFORCEABILITY. An oral real estate contract is valid but unenforceable.',
    examTip: 'CRITICAL distinction. Heavily tested. Valid ≠ Enforceable.',
  },
  {
    id: 'fc-062',
    course: 'contracts',
    front: 'Community Property — is income earned on separate property community or separate?',
    back: 'Income ON separate property = COMMUNITY property. However, appreciation in VALUE of separate property remains separate.',
    examTip: 'Income vs. appreciation — know the difference.',
  },
  {
    id: 'fc-063',
    course: 'contracts',
    front: 'What are the four contract classifications by enforceability?',
    back: 'Valid (binding & enforceable), Void (no legal effect), Voidable (one party can disaffirm), Unenforceable (valid but cannot be enforced, e.g., oral RE contract).',
  },
  {
    id: 'fc-064',
    course: 'contracts',
    front: 'What is the Deceptive Trade Practices Act (DTPA)?',
    back: 'Texas consumer protection law. Provides remedies for false, misleading, or deceptive acts. Consumers can recover actual damages, and up to 3x damages for knowing violations.',
  },

  // === PROMULGATED CONTRACT FORMS ===
  {
    id: 'fc-080',
    course: 'forms',
    front: 'When must earnest money and the option fee be delivered?',
    back: 'Within 3 days after the effective date of the contract.',
    examTip: 'NOT "2nd working day" — that is a common wrong answer.',
  },
  {
    id: 'fc-081',
    course: 'forms',
    front: 'What happens to the option fee at closing?',
    back: 'The option fee is credited to the sales price at closing (per contract terms).',
  },
  {
    id: 'fc-082',
    course: 'forms',
    front: 'What is the purpose of the option period?',
    back: 'Gives the buyer an unrestricted right to terminate the contract for ANY reason during the option period. Buyer pays a non-refundable option fee for this right.',
  },
  {
    id: 'fc-083',
    course: 'forms',
    front: 'Who promulgates contract forms in Texas?',
    back: 'The Texas Real Estate Commission (TREC). The Broker-Lawyer Committee drafts and revises forms, but TREC promulgates (officially approves and publishes) them.',
  },
  {
    id: 'fc-084',
    course: 'forms',
    front: 'Can a sales agent write in Special Provisions (Paragraph 11)?',
    back: 'Only factual statements and business details. Agents must NOT insert legal language. If legal language is needed, refer the parties to an attorney.',
  },

  // === REAL ESTATE FINANCE ===
  {
    id: 'fc-100',
    course: 'finance',
    front: 'What are the parties in a Deed of Trust? (BLT)',
    back: 'Borrower (Trustor), Lender (Beneficiary), Trustee. Trustee has 2 jobs: (1) release lien when paid off, (2) conduct foreclosure sale if default.',
    examTip: 'BLT mnemonic. Trustee = 2 jobs only.',
  },
  {
    id: 'fc-101',
    course: 'finance',
    front: 'What is the difference between the primary and secondary mortgage markets?',
    back: 'Primary: where borrowers and lenders create loans. Secondary: where existing loans are bought and sold (Fannie Mae, Freddie Mac, Ginnie Mae).',
  },
  {
    id: 'fc-102',
    course: 'finance',
    front: 'FHA loan key features?',
    back: 'Government-insured (not made by gov). Low down payment (3.5% min). Requires MIP (mortgage insurance premium) — both upfront and annual. Property must meet minimum standards.',
  },
  {
    id: 'fc-103',
    course: 'finance',
    front: 'VA loan key features?',
    back: 'Government-guaranteed for eligible veterans. Zero down payment. No monthly mortgage insurance. Requires a funding fee (can be financed). Certificate of Eligibility required.',
  },
  {
    id: 'fc-104',
    course: 'finance',
    front: 'What is RESPA?',
    back: 'Real Estate Settlement Procedures Act — federal law requiring disclosure of closing costs. Prohibits kickbacks and unearned fees. Requires Loan Estimate within 3 business days of application.',
  },
  {
    id: 'fc-105',
    course: 'finance',
    front: 'What is an alienation (due-on-sale) clause?',
    back: 'A clause that allows the lender to demand full repayment of the loan if the property is sold or transferred. Prevents assumption without lender approval.',
  },
];
