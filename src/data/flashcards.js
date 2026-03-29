/**
 * TREC Exam Flashcards
 * QC'd against Champions School of Real Estate 2025 textbooks.
 * See corrections.js for exam-accuracy overrides.
 *
 * STATUS: QC complete — all corrections applied, content verified.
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
    back: 'Police Power — zoning, building codes, regulations. Eminent Domain — government takes private property for public use with just compensation. Taxation — ad valorem and special assessments. Escheat — property reverts to the state if the owner dies without heirs or a will.',
  },
  {
    id: 'fc-003',
    course: 'prin1',
    front: 'What is the MARIA test for fixtures?',
    back: 'Method of Attachment — how the item is affixed. Adaptability — whether the item is integral to the property. Relationship of the Parties — buyer/seller vs. landlord/tenant. Intention of the Parties — was it meant to be permanent? Agreement of the Parties — the most important factor; what the parties agree upon controls.',
  },
  {
    id: 'fc-004',
    course: 'prin1',
    front: 'What are the four unities required for Joint Tenancy? (TTIP)',
    back: 'Time — all owners acquire interest at the same time. Title — all owners receive title by the same instrument. Interest — all owners hold equal shares. Possession — all owners have equal right to possess the whole property.',
    examTip: 'All four unities must be present. If any unity is broken, joint tenancy converts to tenancy in common.',
  },
  {
    id: 'fc-005',
    course: 'prin1',
    front: 'What is the difference between real property and personal property?',
    back: 'Real property = land and everything permanently attached (improvements, fixtures, appurtenances). Personal property (chattel) = movable items not attached to land. When personal property is permanently attached to real property, it becomes a fixture (real property).',
  },
  {
    id: 'fc-006',
    course: 'prin1',
    front: 'What is an easement appurtenant?',
    back: 'An easement attached to a parcel of land that benefits one property (dominant estate) at the expense of another (servient estate). Runs with the land — transfers automatically when the property is sold.',
  },
  {
    id: 'fc-007',
    course: 'prin1',
    front: 'What are the three methods of legal description in Texas?',
    back: 'Metes and Bounds — begins at a Point of Beginning (POB), uses directions and distances, returns to POB. Lot and Block — references a recorded plat in county records. Government (Rectangular) Survey — uses principal meridians and baselines; not commonly used in Texas.',
  },
  {
    id: 'fc-008',
    course: 'prin1',
    front: 'What are freehold estates?',
    back: 'Estates of indefinite duration involving ownership. Fee Simple Absolute — highest form of ownership, inheritable, indefinite duration. Fee Simple Defeasible — ownership with conditions; can be lost if conditions are violated. Life Estate — ownership limited to the lifetime of a specified person.',
  },
  {
    id: 'fc-009',
    course: 'prin1',
    front: 'What are leasehold estates?',
    back: 'Estates involving possession but not ownership. Estate for Years — definite start and end date, no notice needed to terminate. Periodic Tenancy — renews automatically (e.g., month-to-month), requires notice to terminate. Estate at Will — no fixed term, either party can terminate. Estate at Sufferance — tenant stays after lease expires without permission.',
  },
  {
    id: 'fc-010',
    course: 'prin1',
    front: 'What is the difference between a lien and an encumbrance?',
    back: 'An encumbrance is any claim, interest, or right that limits the fee simple title. A lien is a specific type of encumbrance — a financial claim against property to secure payment of a debt. All liens are encumbrances, but not all encumbrances are liens (e.g., easements, deed restrictions).',
  },
  {
    id: 'fc-011',
    course: 'prin1',
    front: 'What is community property in Texas?',
    back: 'Texas is a community property state. Property acquired during marriage is presumed community property (owned equally). Separate property: owned before marriage, or received during marriage by gift, inheritance, or personal injury settlement. Income ON separate property = community property. Appreciation in VALUE of separate property = remains separate.',
    examTip: 'Income vs. appreciation distinction is heavily tested.',
  },

  // === PRINCIPLES OF REAL ESTATE 2 ===
  {
    id: 'fc-020',
    course: 'prin2',
    front: 'What are the three approaches to value in appraisal?',
    back: '(1) Sales Comparison (Market) Approach — compares subject to similar recently sold properties; most common for residential. (2) Cost Approach — land value + replacement cost minus depreciation; best for unique or new properties. (3) Income Approach — based on income the property generates; best for investment/commercial property.',
  },
  {
    id: 'fc-021',
    course: 'prin2',
    front: 'Sales Comparison Approach requirements?',
    back: 'Requires 3–5 arm\'s-length sales no more than 6 months old. Adjustments are always made TO the comparable, not the subject. If the comp is superior, subtract; if the comp is inferior, add (CBS — Comp Better Subtract).',
    examTip: 'Key distinction: adjust the COMP, not the subject.',
  },
  {
    id: 'fc-022',
    course: 'prin2',
    front: 'What is Highest and Best Use?',
    back: 'The use of a property that is: (1) Legally permitted, (2) Physically possible, (3) Financially feasible, and (4) Maximally productive. Must be considered in every appraisal.',
    examTip: 'Frequently tested. The four tests must be applied in order.',
  },
  {
    id: 'fc-023',
    course: 'prin2',
    front: 'What is ad valorem taxation?',
    back: '"According to value" — property taxes are assessed based on the appraised value of the property multiplied by the tax rate. Tax = Assessed Value × Tax Rate. In Texas, property is appraised by the county appraisal district.',
  },
  {
    id: 'fc-024',
    course: 'prin2',
    front: 'What is the difference between a general warranty deed and a special warranty deed?',
    back: 'General Warranty Deed: grantor warrants against ALL defects in title, even those that arose before their ownership. Provides the most protection to the grantee. Special Warranty Deed: grantor only warrants against defects arising DURING their period of ownership. Quitclaim Deed: no warranties at all — transfers whatever interest the grantor has, if any.',
  },
  {
    id: 'fc-025',
    course: 'prin2',
    front: 'What are the key real estate math formulas?',
    back: 'Interest: Principal × Rate = Annual Interest. Monthly payment: Payment − Interest = Principal reduction. Points: 1 point = 1% of loan amount. Prorations: Annual amount ÷ 365 (or 12) × days (or months) owed. Commission: Sales Price × Rate = Commission.',
  },
  {
    id: 'fc-026',
    course: 'prin2',
    front: 'What is depreciation in real estate appraisal?',
    back: 'Loss in value from any cause. Three types: (1) Physical deterioration — wear and tear (curable or incurable). (2) Functional obsolescence — outdated design or features (e.g., single bathroom in a 4-bedroom home). (3) External (economic) obsolescence — factors outside the property (e.g., highway noise); always incurable.',
  },

  // === LAW OF AGENCY ===
  {
    id: 'fc-040',
    course: 'agency',
    front: 'What are the fiduciary duties? (OLD CAR)',
    back: 'Obedience — follow lawful instructions. Loyalty — put the client\'s interests first. Disclosure — reveal all material facts. Confidentiality — protect the client\'s private information. Accountability — account for all money and property. Reasonable Care — exercise competence and diligence.',
  },
  {
    id: 'fc-041',
    course: 'agency',
    front: 'Who can serve as an intermediary in Texas?',
    back: 'ONLY a broker can serve as intermediary. A broker acting as intermediary without appointed associates CANNOT give advice or opinions to either party. A broker WITH appointed associates can have each associate advise their assigned party. Written consent from both parties is required.',
    examTip: 'Critical: ONLY a broker — never a sales agent. Without appointments = no advice.',
  },
  {
    id: 'fc-042',
    course: 'agency',
    front: 'What is the Recovery Trust Account?',
    back: 'A TREC-maintained fund to reimburse consumers harmed by license holder misconduct. Consumers must first obtain a court judgment. Limits: $125,000 per transaction / $250,000 per license holder (until reimbursed).',
    examTip: 'Know both limits. Per Texas Occupations Code §1101.610.',
  },
  {
    id: 'fc-043',
    course: 'agency',
    front: 'When must the IABS (Information About Brokerage Services) be provided?',
    back: 'At the first substantive dialogue — the first meaningful conversation about a specific property or about a specific buyer\'s needs. Not required for casual contact, open houses (unless substantive dialogue begins), or transactions where the license holder is a principal.',
  },
  {
    id: 'fc-044',
    course: 'agency',
    front: 'What is the difference between a client and a customer?',
    back: 'Client = principal; the represented party to whom full fiduciary duties (OLD CAR) are owed under an agency agreement. Customer = third party who receives honesty and fairness but NO agency relationship and NO fiduciary duties.',
  },
  {
    id: 'fc-045',
    course: 'agency',
    front: 'What are the types of agency relationships in Texas?',
    back: 'Single Agency — broker represents only one party (buyer OR seller). Intermediary — broker represents BOTH buyer and seller in the same transaction (with written consent). Subagency — a cooperating broker who represents the seller\'s interests (less common today).',
  },
  {
    id: 'fc-046',
    course: 'agency',
    front: 'What must be disclosed to all parties regardless of representation?',
    back: 'Material facts that affect the value or desirability of the property. This includes known defects, environmental hazards, and any facts that a reasonable person would want to know. An agent cannot lie or mislead ANY party — even a customer.',
  },

  // === LAW OF CONTRACTS ===
  {
    id: 'fc-060',
    course: 'contracts',
    front: 'What are the essential elements of a valid contract?',
    back: 'Competent Parties — legal capacity to contract. Offer and Acceptance (mutual assent) — a meeting of the minds. Legal Purpose — the contract must be for a lawful objective. Consideration — something of value exchanged. For real estate: also requires a legal description of the property.',
  },
  {
    id: 'fc-061',
    course: 'contracts',
    front: 'Statute of Frauds — does a contract need to be in writing to be valid?',
    back: 'NO. A contract does NOT need to be in writing to be VALID. Writing is required only for ENFORCEABILITY. An oral real estate contract is valid but unenforceable in court. The Statute of Frauds requires certain contracts to be in writing to be enforceable, including real estate contracts, leases over one year, and contracts that cannot be performed within one year.',
    examTip: 'CRITICAL distinction. Heavily tested. Valid ≠ Enforceable.',
  },
  {
    id: 'fc-062',
    course: 'contracts',
    front: 'Community Property — is income earned on separate property community or separate?',
    back: 'Income ON separate property = COMMUNITY property (e.g., rent from a property owned before marriage). However, appreciation in VALUE of separate property remains SEPARATE property. Separate property: owned before marriage, gifts, inheritance, or personal injury settlements.',
    examTip: 'Income vs. appreciation — know the difference.',
  },
  {
    id: 'fc-063',
    course: 'contracts',
    front: 'What are the four contract classifications by enforceability?',
    back: 'Valid — binding and enforceable; all essential elements present. Void — no legal effect from the beginning (e.g., illegal purpose). Voidable — one party has the power to disaffirm (e.g., contract with a minor). Unenforceable — valid but cannot be enforced in court (e.g., oral real estate contract).',
  },
  {
    id: 'fc-064',
    course: 'contracts',
    front: 'What is the Deceptive Trade Practices Act (DTPA)?',
    back: 'Texas consumer protection law prohibiting false, misleading, or deceptive acts in trade or commerce. Consumers can recover: actual damages, court costs, and attorney\'s fees. For knowing violations: up to 3× actual damages. For intentional violations: up to 3× actual damages. Two-year statute of limitations from discovery.',
  },
  {
    id: 'fc-065',
    course: 'contracts',
    front: 'What are the remedies for breach of contract?',
    back: 'Rescission — cancel the contract and restore parties to original position. Specific Performance — court orders the breaching party to perform (common in real estate because every property is unique). Liquidated Damages — predetermined amount agreed upon in the contract. Compensatory Damages — money to cover actual losses.',
  },
  {
    id: 'fc-066',
    course: 'contracts',
    front: 'What is the difference between assignment and novation?',
    back: 'Assignment — transfer of rights/obligations to a third party; original party remains liable unless released. Novation — substitution of a new party for an original party; original party is completely released from liability. Novation requires agreement of all parties.',
  },

  // === PROMULGATED CONTRACT FORMS ===
  {
    id: 'fc-080',
    course: 'forms',
    front: 'When must earnest money and the option fee be delivered?',
    back: 'Within 3 days after the effective date of the contract. If the deadline falls on a weekend or legal holiday, it extends to the next business day.',
    examTip: 'NOT "2nd working day" — that is a common wrong answer.',
  },
  {
    id: 'fc-081',
    course: 'forms',
    front: 'What happens to the option fee at closing?',
    back: 'The option fee is credited to the sales price at closing. It is paid directly to the seller (not the title company) and is non-refundable. If the buyer terminates during the option period, the seller keeps the option fee.',
  },
  {
    id: 'fc-082',
    course: 'forms',
    front: 'What is the purpose of the option period?',
    back: 'Gives the buyer an unrestricted right to terminate the contract for ANY reason during the option period. The buyer pays a non-refundable option fee for this right. Typically used for inspections and due diligence, but termination reason does not have to be disclosed.',
  },
  {
    id: 'fc-083',
    course: 'forms',
    front: 'Who promulgates contract forms in Texas?',
    back: 'The Texas Real Estate Commission (TREC) promulgates (officially approves and publishes) the forms. The Broker-Lawyer Committee — composed of 6 brokers, 6 lawyers, and 1 public member — drafts and revises the forms. License holders must use promulgated forms when they exist for a transaction type.',
  },
  {
    id: 'fc-084',
    course: 'forms',
    front: 'Can a sales agent write in Special Provisions (Paragraph 11)?',
    back: 'Only factual statements and business details (e.g., "Seller to leave refrigerator"). Agents must NOT insert legal language, complex clauses, or anything requiring legal interpretation. If legal language is needed, refer the parties to an attorney.',
  },
  {
    id: 'fc-085',
    course: 'forms',
    front: 'What is the effective date of a contract?',
    back: 'The date the last party to accept communicates acceptance back to the other party (or their agent). The effective date is the date of final acceptance, and all deadlines in the contract are calculated from this date.',
  },
  {
    id: 'fc-086',
    course: 'forms',
    front: 'What are the key addenda to the TREC residential contract?',
    back: 'Third Party Financing Addendum — terms for buyer\'s loan. Seller Financing Addendum — when seller carries the note. Loan Assumption Addendum — buyer assumes seller\'s existing loan. Non-Realty Items Addendum — personal property included in the sale. Property Subject to Mandatory Membership in a POA.',
  },

  // === REAL ESTATE FINANCE ===
  {
    id: 'fc-100',
    course: 'finance',
    front: 'What are the parties in a Deed of Trust? (BLT)',
    back: 'Borrower (Trustor) — the person who borrows money. Lender (Beneficiary) — the entity that lends money. Trustee — holds bare legal title and has exactly 2 jobs: (1) release the lien when the loan is paid off, and (2) conduct the foreclosure sale if the borrower defaults.',
    examTip: 'BLT mnemonic. Trustee = exactly 2 jobs.',
  },
  {
    id: 'fc-101',
    course: 'finance',
    front: 'What is the difference between the primary and secondary mortgage markets?',
    back: 'Primary Market: where borrowers and lenders originate loans directly. Secondary Market: where existing loans are bought and sold as investments. Key players: Fannie Mae (FNMA) — buys conventional loans. Freddie Mac (FHLMC) — buys conventional loans. Ginnie Mae (GNMA) — guarantees FHA/VA loan pools.',
  },
  {
    id: 'fc-102',
    course: 'finance',
    front: 'FHA loan key features?',
    back: 'Government-insured (not government-made). Low down payment: 3.5% minimum. Requires MIP (Mortgage Insurance Premium) — both upfront (1.75% of loan) and annual. Property must meet FHA minimum property standards. Assumable with lender approval. No prepayment penalty.',
  },
  {
    id: 'fc-103',
    course: 'finance',
    front: 'VA loan key features?',
    back: 'Government-guaranteed for eligible veterans, active military, and surviving spouses. Zero down payment. No monthly mortgage insurance. Requires a funding fee (can be financed into the loan; waived for disabled veterans). Certificate of Eligibility (COE) required. No prepayment penalty. Assumable.',
  },
  {
    id: 'fc-104',
    course: 'finance',
    front: 'What is RESPA?',
    back: 'Real Estate Settlement Procedures Act — federal law governing residential mortgage transactions. Requires: Loan Estimate within 3 business days of application. Closing Disclosure at least 3 business days before closing. Prohibits: kickbacks and unearned referral fees between settlement service providers.',
  },
  {
    id: 'fc-105',
    course: 'finance',
    front: 'What is an alienation (due-on-sale) clause?',
    back: 'A clause in the mortgage/deed of trust that allows the lender to demand full repayment of the loan balance if the property is sold or transferred without lender approval. Prevents loan assumption without the lender\'s consent. Most conventional loans contain this clause.',
  },
  {
    id: 'fc-106',
    course: 'finance',
    front: 'What is TILA (Truth in Lending Act)?',
    back: 'Federal law (Regulation Z) requiring lenders to disclose the true cost of credit to borrowers. Key disclosures: APR (Annual Percentage Rate), total finance charge, and total of payments. Gives borrowers a 3-day right of rescission for refinances (not purchases). Regulates advertising — if one trigger term is used (e.g., specific rate), all terms must be disclosed.',
  },
  {
    id: 'fc-107',
    course: 'finance',
    front: 'How does foreclosure work in Texas?',
    back: 'Texas uses non-judicial foreclosure (power of sale in the deed of trust). Process: (1) Lender sends notice of default. (2) Trustee posts notice at least 21 days before sale. (3) Sale occurs on the first Tuesday of the month at the county courthouse. (4) Borrower has NO statutory right of redemption after a non-judicial foreclosure in Texas.',
    examTip: 'Texas = non-judicial, no redemption right. First Tuesday sales.',
  },
  {
    id: 'fc-108',
    course: 'finance',
    front: 'What is the difference between conventional and government loans?',
    back: 'Conventional loans: not government-backed; typically require 20% down or PMI (Private Mortgage Insurance); conforming loans meet Fannie Mae/Freddie Mac guidelines. Government loans: backed by a government agency (FHA = insured, VA = guaranteed, USDA = guaranteed); generally have lower down payment requirements and more flexible qualifying criteria.',
  },
];
