import {
  FiShield,
  FiUsers,
  FiFileText,
  FiBell,
  FiLock,
  FiPieChart,
} from 'react-icons/fi';

/**
 * Fictional/sample content for the landing page. Kept as data (not inline in
 * components) so copy can be edited in one place and later sourced from a CMS
 * or the backend without touching the presentation layer.
 */
export const features = [
  {
    icon: FiPieChart,
    title: 'Unified Asset Vault',
    description:
      'Organize bank accounts, investments, insurance, loans, wallets and subscriptions in one secure, structured place.',
  },
  {
    icon: FiFileText,
    title: 'Document Storage',
    description:
      'Upload statements, policies and wills to encrypted cloud storage, neatly linked to the assets they belong to.',
  },
  {
    icon: FiUsers,
    title: 'Trusted Beneficiaries',
    description:
      'Nominate the people you trust and define how your legacy is shared — clearly and in advance.',
  },
  {
    icon: FiBell,
    title: 'Reminders & Claim Guidance',
    description:
      'Timely reminders keep nominees and renewals up to date, and clear step-by-step guidance helps your family navigate claims during difficult moments.',
  },
  {
    icon: FiLock,
    title: 'Bank-Grade Security',
    description:
      'Encryption in transit and at rest, scoped access tokens, and strict authorization on every request.',
  },
  {
    icon: FiShield,
    title: 'Privacy by Design',
    description:
      'Your data is yours. Granular controls decide who sees what, and when — nothing is shared by default.',
  },
];

export const steps = [
  {
    number: '01',
    title: 'Create your vault',
    description: 'Sign up and set up your secure TrustNest workspace in minutes.',
  },
  {
    number: '02',
    title: 'Add assets & documents',
    description: 'Record financial assets and upload the documents that prove them.',
  },
  {
    number: '03',
    title: 'Nominate beneficiaries',
    description: 'Choose trusted people and define how access is shared.',
  },
  {
    number: '04',
    title: 'Rest assured',
    description: 'If the unexpected happens, loved ones get clear, step-by-step guided support.',
  },
];

export const securityHighlights = [
  {
    title: 'End-to-end encryption',
    description: 'Data is encrypted in transit (TLS) and at rest in managed cloud storage.',
  },
  {
    title: 'Firebase authentication',
    description: 'Industry-standard identity with JWT-protected API access.',
  },
  {
    title: 'Least-privilege access',
    description: 'Every request is authorized; beneficiaries see only what you allow.',
  },
  {
    title: 'Auditable by design',
    description: 'Structured logging and clear data ownership across the platform.',
  },
];

export const testimonials = [
  {
    name: 'Ava Whitfield',
    role: 'Product Designer',
    quote:
      'TrustNest gave me peace of mind. Everything my family would need is finally organized in one secure place.',
    initials: 'AW',
  },
  {
    name: 'Daniel Osei',
    role: 'Small Business Owner',
    quote:
      'Setting up nominees was effortless, and the claim guidance is genuinely thoughtful and reassuring.',
    initials: 'DO',
  },
  {
    name: 'Mei Tanaka',
    role: 'Financial Advisor',
    quote:
      'I recommend TrustNest to clients. It closes the gap families face when locating financial information.',
    initials: 'MT',
  },
];

export const faqs = [
  {
    question: 'Is my data safe with TrustNest?',
    answer:
      'Yes. Data is encrypted in transit and at rest, access is authenticated with Firebase and protected by JWTs, and every request is authorized against your permissions.',
  },
  {
    question: 'Does TrustNest use real financial data?',
    answer:
      'This hackathon version uses fictional sample data only. The architecture is production-ready, so real documents and data can be added later without changing the application.',
  },
  {
    question: 'How does claim guidance work?',
    answer:
      'TrustNest provides clear, empathetic, step-by-step guidance tailored to each asset type, helping your family know exactly what to do and which documents they need to file a claim.',
  },
  {
    question: 'Who can access my vault?',
    answer:
      'Only you, and the beneficiaries you explicitly nominate. Access is least-privilege by default, so nothing is shared unless you choose to share it.',
  },
  {
    question: 'Can I export or delete my data?',
    answer:
      'Absolutely. You own your data and can update, export or remove it at any time. Privacy and control are core to the product.',
  },
];

/** Capability indicators (not usage metrics) shown as trust chips in the hero. */
export const trustBadges = [
  { icon: FiLock, label: 'Bank-grade encryption' },
  { icon: FiUsers, label: 'Nominee ready' },
  { icon: FiBell, label: 'Smart reminders' },
  { icon: FiShield, label: 'You own your data' },
];
