export interface PageData {
  title: string;
  subtitle: string;
  overview: string;
  paragraphs: string[];
  complianceFeature: string;
  complianceDetail: string;
}

export const pageContent: Record<string, PageData> = {
  // === COMPANY ===
  'about-us': {
    title: 'About Horizon Recovery',
    subtitle: 'The gold standard in financial infrastructure.',
    overview: 'Horizon Recovery Financial is the premier infrastructure provider for institutional debt recovery, asset tracking, and secure financial identity verification. We partner with the world\'s top banks to secure and process billions in protected assets.',
    paragraphs: [
      'Founded on the principles of absolute cryptographic security and aggressive asset recovery, our firm bridges the gap between modern financial technology and traditional fiduciary duty.',
      'Our team consists of former federal regulators, senior financial engineers, and elite cybersecurity experts who understand that in corporate finance, data integrity is paramount.'
    ],
    complianceFeature: 'Zero-Breach Guarantee',
    complianceDetail: 'We have maintained a flawless security record since inception, strictly adhering to SOC 2 Type II, ISO 27001, and global financial compliance frameworks.'
  },
  'leadership': {
    title: 'Executive Leadership',
    subtitle: 'Guided by industry veterans.',
    overview: 'Our executive committee is comprised of distinguished leaders from top-tier investment banks, global intelligence agencies, and leading enterprise software firms.',
    paragraphs: [
      'The board of directors provides strategic oversight to ensure our asset recovery algorithms and identity verification pipelines remain the most advanced in the industry.',
      'We believe that true security starts from the top down. Every decision made by our leadership is weighed against our core mandate: total client confidentiality and maximum recovery yield.'
    ],
    complianceFeature: 'Fiduciary Oversight',
    complianceDetail: 'Our leadership team operates under a strict fiduciary mandate, ensuring all company operations prioritize the financial and data security of our institutional clients.'
  },
  'careers': {
    title: 'Careers at Horizon',
    subtitle: 'Build the future of financial security.',
    overview: 'Join a team of elite engineers, analysts, and financial experts building the highest-security infrastructure in the financial sector.',
    paragraphs: [
      'We are actively seeking top-tier talent in cryptography, machine learning, financial compliance, and global asset tracking. At Horizon Recovery, you will work on systems that protect billions of dollars in critical infrastructure.',
      'We offer extremely competitive compensation packages, comprehensive equity, and a culture of uncompromising excellence.'
    ],
    complianceFeature: 'Cleared Personnel',
    complianceDetail: 'All employees undergo rigorous background checks, financial auditing, and continuous security clearance evaluations to ensure the absolute integrity of our workforce.'
  },
  'contact-us': {
    title: 'Global Communications',
    subtitle: 'Secure institutional contact portal.',
    overview: 'For enterprise deployments, institutional partnerships, or immediate crisis recovery operations, contact our dedicated executive liaison team.',
    paragraphs: [
      'Standard support is available 24/7/365 for all enterprise clients via the secure client portal. For new business inquiries, our global representatives will respond within one hour via encrypted channels.',
      'Please do not transmit sensitive financial data or PII through standard email. Use our PGP public key or request a secure TLS intake link.'
    ],
    complianceFeature: 'End-to-End Encrypted Communications',
    complianceDetail: 'All inbound and outbound communications are secured using military-grade encryption, ensuring your inquiry remains completely confidential from the moment of transmission.'
  },
  'global-offices': {
    title: 'Global Infrastructure',
    subtitle: 'Worldwide presence, localized compliance.',
    overview: 'Horizon Recovery operates highly secure, access-controlled data centers and corporate offices in key financial hubs across the globe.',
    paragraphs: [
      'Our primary headquarters are located in New York, London, Singapore, and Zurich, providing true \"follow-the-sun\" operational capabilities and localized regulatory expertise.',
      'Each facility is protected by military-grade physical security, biometric access controls, and multi-layered redundancy to guarantee 99.999% uptime for our verification networks.'
    ],
    complianceFeature: 'Jurisdictional Isolation',
    complianceDetail: 'Our global architecture ensures data remains strictly within its legally mandated jurisdiction, fully complying with GDPR, CCPA, and strict Swiss banking secrecy laws.'
  },

  // === SOLUTIONS ===
  'debt-recovery': {
    title: 'First-Party Debt Recovery',
    subtitle: 'Aggressive, compliant capital reclamation.',
    overview: 'Our first-party debt recovery solutions utilize advanced predictive analytics to maximize collection yields while strictly preserving your brand\'s reputation.',
    paragraphs: [
      'By integrating directly with your systems via our Enterprise API, we automate the delinquency workflow. Our AI analyzes borrower behavior to determine the optimal communication channels and recovery strategies.',
      'We handle millions of accounts seamlessly, treating every borrower with professional courtesy while employing highly effective, data-driven negotiation tactics to secure outstanding capital.'
    ],
    complianceFeature: 'FDCPA & CFPB Certified',
    complianceDetail: 'Every interaction and automated communication is strictly governed by the Fair Debt Collection Practices Act and overseen by our internal regulatory compliance AI.'
  },
  'asset-investigation': {
    title: 'Deep Asset Investigation',
    subtitle: 'Uncovering hidden liquidity globally.',
    overview: 'Our proprietary deep-search algorithms cross-reference global banking databases, property registries, and blockchain ledgers to identify hidden or obfuscated assets.',
    paragraphs: [
      'When high-net-worth borrowers attempt to conceal wealth across shell companies or international jurisdictions, our forensic financial team deploys automated tracing tools to map complex ownership webs.',
      'We provide actionable intelligence and legally admissible documentation to support aggressive litigation and immediate asset freezing operations.'
    ],
    complianceFeature: 'Forensic Audit Trails',
    complianceDetail: 'All intelligence gathering is conducted through legal, compliant channels, generating cryptographic audit trails that hold up to the highest standards of international courts.'
  },
  'litigation-support': {
    title: 'Strategic Litigation Support',
    subtitle: 'Bulletproof documentation for legal action.',
    overview: 'We provide top-tier law firms and institutional counsel with the irrefutable financial data required to win complex recovery cases.',
    paragraphs: [
      'Our systems automatically compile comprehensive dossiers, chain-of-custody logs, and verified identity documents into secure, encrypted packages ready for courtroom presentation.',
      'By eliminating manual data compilation, we allow legal teams to focus on strategy while we provide the mathematical and financial certainty required for summary judgments.'
    ],
    complianceFeature: 'Evidentiary Chain of Custody',
    complianceDetail: 'Every document generated is cryptographically hashed upon creation, proving mathematically that the evidence has not been tampered with since extraction.'
  },
  'skip-tracing': {
    title: 'Advanced Skip Tracing',
    subtitle: 'Locating high-value evasive targets.',
    overview: 'Horizon Recovery employs next-generation digital footprint analysis to locate individuals who have intentionally severed traditional financial ties.',
    paragraphs: [
      'We move beyond basic credit bureaus, utilizing alternative data streams, utility records, and advanced behavioral heuristics to pinpoint current addresses and active employment.',
      'Our systems update in real-time, instantly notifying recovery agents the moment an evasive target engages with the modern financial grid.'
    ],
    complianceFeature: 'GLBA Compliant Tracing',
    complianceDetail: 'All location data is acquired and processed in strict accordance with the Gramm-Leach-Bliley Act, ensuring consumer privacy rights are maintained during the tracing process.'
  },
  'institutional-onboarding': {
    title: 'Institutional Onboarding',
    subtitle: 'Frictionless, secure client intake.',
    overview: 'Transform your KYC and AML processes with our instant, highly secure identity verification portal.',
    paragraphs: [
      'We replace slow, manual paperwork with a sleek, encrypted digital gateway. High-net-worth clients can securely verify their financial identity in seconds using our zero-retention architecture.',
      'The system automatically screens against global watchlists, sanctions, and PEP databases, instantly clearing legitimate clients while flagging high-risk profiles for manual review.'
    ],
    complianceFeature: 'Automated KYC / AML',
    complianceDetail: 'Our onboarding pipeline meets the highest standards of the Bank Secrecy Act and international Anti-Money Laundering directives, providing absolute regulatory coverage.'
  },

  // === PLATFORM ===
  'horizon-verify': {
    title: 'HorizonVerify™',
    subtitle: 'The apex of identity assurance.',
    overview: 'HorizonVerify™ is our flagship cryptographic identity engine, used by top banks to guarantee the absolute authenticity of every client interaction.',
    paragraphs: [
      'Utilizing biometric analysis, document forensic scanning, and real-time bank account linking, the engine provides a 99.99% accuracy rate in detecting synthetic identities and deepfakes.',
      'Because it operates on a zero-retention framework, the personal data is destroyed the millisecond the verification hash is generated, completely eliminating your data liability.'
    ],
    complianceFeature: 'Zero-Retention Architecture',
    complianceDetail: 'The system writes verification results directly to secure memory without ever touching a hard drive, physically ensuring no personal data can be breached.'
  },
  'crypto-analytics': {
    title: 'Crypto-Asset Analytics',
    subtitle: 'Tracing wealth across the blockchain.',
    overview: 'As wealth migrates to decentralized networks, our Crypto-Asset Analytics engine provides total visibility into evasive on-chain capital.',
    paragraphs: [
      'We utilize advanced chain-analysis algorithms to track funds across Bitcoin, Ethereum, and privacy-centric ledgers, deanonymizing wallets associated with delinquent accounts.',
      'Our platform automatically maps decentralized finance (DeFi) positions, NFT holdings, and cross-chain bridge transfers to provide a complete picture of a target\'s true liquidity.'
    ],
    complianceFeature: 'RegTech Certified',
    complianceDetail: 'Our blockchain monitoring tools are certified by leading international regulatory bodies for use in tracing illicit funds and executing court-ordered digital asset seizures.'
  },
  'compliance-ai': {
    title: 'Compliance AI',
    subtitle: 'Automated regulatory enforcement.',
    overview: 'Never face a compliance violation again. Our proprietary AI actively monitors every interaction, communication, and data transfer across your enterprise.',
    paragraphs: [
      'The AI is continuously trained on the latest federal and international financial regulations. It reviews recovery communications in real-time to prevent aggressive language that could trigger FDCPA violations.',
      'It also automatically generates compliance audit reports for your risk management team, turning a massive operational overhead into an automated, foolproof process.'
    ],
    complianceFeature: 'Real-Time Intervention',
    complianceDetail: 'The AI has the authority to instantly halt any outbound communication or data transfer that it flags as a potential regulatory violation, protecting your firm from liability.'
  },
  'enterprise-api': {
    title: 'Enterprise API',
    subtitle: 'Seamless infrastructure integration.',
    overview: 'Connect your internal systems directly to the Horizon Recovery engine via our highly secure, low-latency REST and GraphQL APIs.',
    paragraphs: [
      'We provide robust SDKs and comprehensive documentation, allowing your engineering team to integrate our verification and recovery tools into your custom dashboards in a matter of days.',
      'The API is built for massive scale, easily handling millions of concurrent requests during peak financial processing hours without breaking a sweat.'
    ],
    complianceFeature: 'TLS 1.3 Transport Security',
    complianceDetail: 'All API traffic is secured using TLS 1.3 with strict mutual authentication (mTLS) requirements, ensuring that only your authorized servers can interface with our network.'
  },

  // === INDUSTRIES ===
  'banking-finance': {
    title: 'Banking & Finance',
    subtitle: 'Securing the core of global capital.',
    overview: 'We provide tier-1 banking institutions with the infrastructure needed to secure loan originations and aggressively recover defaulted capital.',
    paragraphs: [
      'In an era of sophisticated synthetic fraud, retail and commercial banks rely on Horizon Recovery to verify identities instantly, reducing fraud losses by up to 85%.',
      'Our recovery systems seamlessly plug into legacy core banking mainframes to modernize and accelerate the collection of non-performing loans.'
    ],
    complianceFeature: 'OCC & FDIC Aligned',
    complianceDetail: 'Our infrastructure is designed to exceed the stringent security and risk management guidelines set forth by the OCC, FDIC, and the Federal Reserve.'
  },
  'private-wealth': {
    title: 'Private Wealth Management',
    subtitle: 'Absolute discretion for high-net-worth individuals.',
    overview: 'Wealth management firms use our ultra-secure portals to onboard clients and process sensitive financial documents with guaranteed confidentiality.',
    paragraphs: [
      'When dealing with high-net-worth portfolios, data leaks are catastrophic. Our zero-retention intake forms ensure that tax documents, trust agreements, and KYC data are transmitted securely and instantly purged.',
      'We provide the digital white-glove experience your elite clients demand, combining frictionless UX with military-grade backend security.'
    ],
    complianceFeature: 'Fiduciary-Grade Security',
    complianceDetail: 'The platform enforces strict compartmented access controls, ensuring that only authorized wealth advisors can decrypt and view client financial documentation.'
  },
  'commercial-lending': {
    title: 'Commercial Lending',
    subtitle: 'Accelerating B2B credit approval.',
    overview: 'Commercial lenders utilize our API to verify corporate identities, analyze ultimate beneficial ownership (UBO), and assess institutional risk.',
    paragraphs: [
      'We automate the complex process of verifying corporate entities, instantly cross-referencing state registries, tax databases, and commercial credit bureaus.',
      'In the event of a commercial default, our asset investigation team deploys specialized tools to trace corporate capital and enforce swift recovery.'
    ],
    complianceFeature: 'KYB (Know Your Business)',
    complianceDetail: 'Our platform provides comprehensive KYB compliance, automatically unwinding complex corporate structures to identify and verify the ultimate beneficial owners.'
  },
  'real-estate': {
    title: 'Real Estate & Mortgages',
    subtitle: 'Securing high-stakes property transactions.',
    overview: 'Mortgage lenders and title companies rely on Horizon Recovery to verify buyer identities and secure sensitive closing documents.',
    paragraphs: [
      'Real estate transactions are prime targets for wire fraud and identity theft. Our cryptographic verification ensures that the buyer, seller, and escrow agents are exactly who they claim to be.',
      'We also provide powerful skip-tracing tools for property managers and landlords to recover outstanding commercial and residential rental debts.'
    ],
    complianceFeature: 'ALTA Best Practices',
    complianceDetail: 'Our document handling and verification pipelines strictly adhere to the American Land Title Association (ALTA) best practices for data security and privacy.'
  },
  'government': {
    title: 'Government & Municipalities',
    subtitle: 'Recovering public funds with absolute integrity.',
    overview: 'We partner with federal, state, and local governments to recover unpaid taxes, municipal fines, and public utility debts.',
    paragraphs: [
      'Government agencies require specialized recovery protocols that balance aggressive collection with public sensitivity. Our AI-driven communication ensures respectful, compliant outreach.',
      'We also provide highly secure identity verification gateways for citizens accessing sensitive government services, preventing benefit fraud.'
    ],
    complianceFeature: 'FedRAMP Authorized',
    complianceDetail: 'Our cloud infrastructure and data processing pipelines operate within FedRAMP authorized environments, ensuring total compliance with federal security mandates.'
  },

  // === RESOURCES ===
  'case-studies': {
    title: 'Enterprise Case Studies',
    subtitle: 'Proven results at scale.',
    overview: 'Explore detailed, anonymized case studies demonstrating how Horizon Recovery has transformed the operations of top financial institutions.',
    paragraphs: [
      'Read how a Top-5 commercial bank reduced their synthetic identity fraud by 92% within 30 days of deploying HorizonVerify™.',
      'Discover the forensic techniques our asset investigation team used to locate and freeze $45M in obfuscated crypto-assets for a major litigation firm.'
    ],
    complianceFeature: 'Verified ROI Metrics',
    complianceDetail: 'All performance metrics and recovery yields published in our case studies are independently audited and mathematically verified for accuracy.'
  },
  'faq': {
    title: 'Frequently Asked Questions',
    subtitle: 'Answers for enterprise integration.',
    overview: 'Access technical specifications, integration timelines, and compliance details regarding the Horizon Recovery platform.',
    paragraphs: [
      'Find answers to common questions about our zero-retention architecture, API rate limits, and custom machine learning model training.',
      'If your procurement or risk management team requires a detailed vendor assessment questionnaire, please contact our enterprise sales division.'
    ],
    complianceFeature: 'Continuous Documentation',
    complianceDetail: 'Our FAQ and technical documentation are continuously updated to reflect the latest software releases and regulatory compliance shifts.'
  }
};
