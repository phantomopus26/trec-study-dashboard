/**
 * EXAM-ACCURACY CORRECTIONS
 * These corrections were identified during QC of study materials.
 * They override common misconceptions and incorrect study materials.
 * MUST be preserved and referenced in all content generation.
 */

export const CORRECTIONS = [
  {
    id: 'exam-structure',
    topic: 'Exam Structure',
    wrong: '40 scored state questions',
    correct: '30 scored state questions on the state portion',
    source: 'Champions Exam Prep book',
    priority: 'high',
  },
  {
    id: 'earnest-option-deadline',
    topic: 'Earnest Money / Option Fee',
    wrong: 'Due by 2nd working day',
    correct: 'Must be delivered within 3 days after the effective date',
    source: 'Promulgated Contract Forms textbook',
    priority: 'high',
  },
  {
    id: 'recovery-trust-limits',
    topic: 'Recovery Trust Account',
    wrong: 'Various incorrect limits',
    correct: '$125,000 per transaction / $250,000 per license number',
    source: 'Law of Agency textbook',
    priority: 'high',
  },
  {
    id: 'statute-of-frauds',
    topic: 'Statute of Frauds',
    wrong: 'A contract must be in writing to be valid',
    correct: 'A contract does NOT need to be in writing to be VALID — writing is required only for ENFORCEABILITY. This is a heavily tested distinction.',
    source: 'Law of Contracts textbook',
    priority: 'critical',
  },
  {
    id: 'bundle-of-rights',
    topic: 'Bundle of Rights',
    wrong: 'Five rights or varying lists',
    correct: 'Four specific rights per exam prep book: Right to Use, Right to Sell/Convey, Right to Pledge/Mortgage, Right to Give Away/Will',
    source: 'Champions Exam Prep',
    priority: 'high',
  },
  {
    id: 'community-property-income',
    topic: 'Community Property',
    wrong: 'All gains on separate property are separate property',
    correct: 'Income ON separate property = community property. However, appreciation in VALUE of separate property is NOT community property.',
    source: 'Law of Contracts textbook',
    priority: 'high',
  },
  {
    id: 'intermediary',
    topic: 'Intermediary Relationships',
    wrong: 'Any license holder can serve as intermediary',
    correct: 'ONLY a broker can serve as intermediary. A broker alone (without appointed associates) CANNOT give advice to either party.',
    source: 'Law of Agency textbook',
    priority: 'high',
  },
  {
    id: 'deed-of-trust',
    topic: 'Deed of Trust',
    wrong: 'Various party descriptions',
    correct: 'BLT mnemonic: Borrower (trustor), Lender (beneficiary), Trustee. Trustee has exactly two jobs: (1) release the lien when paid, (2) conduct foreclosure sale if default.',
    source: 'Principles of Real Estate 1 / Finance textbook',
    priority: 'high',
  },
  {
    id: 'highest-best-use',
    topic: 'Highest and Best Use',
    wrong: 'Not included in study materials',
    correct: 'The most profitable, legally permitted, physically possible, and economically feasible use of a property. Key appraisal concept — must be included in flashcards.',
    source: 'Principles of Real Estate 2 textbook',
    priority: 'high',
  },
  {
    id: 'sales-comparison',
    topic: 'Sales Comparison Approach',
    wrong: 'Various incorrect parameters',
    correct: 'Requires 3-5 arm\'s-length sales no more than 6 months old. Adjustments are always made TO the comparable, not the subject.',
    source: 'Principles of Real Estate 2 textbook',
    priority: 'high',
  },
  {
    id: 'joint-tenancy-unities',
    topic: 'Joint Tenancy — Four Unities',
    wrong: 'DUST with "D" for Divestiture',
    correct: 'The four unities are Time, Title, Interest, and Possession (TTIP). "Divestiture" is not a standard unity. All four must be present for joint tenancy to exist.',
    source: 'General real estate law / Cornell LII / Champions textbook',
    priority: 'high',
  },
  {
    id: 'recovery-trust-per-transaction',
    topic: 'Recovery Trust Account — Limit Terminology',
    wrong: '"$125,000 per lawsuit"',
    correct: 'Per Texas Occupations Code §1101.610: $125,000 per transaction (not per lawsuit). A single transaction may have multiple claimants, but total payout is capped at $125,000.',
    source: 'Texas Occupations Code §1101.610',
    priority: 'medium',
  },
];
