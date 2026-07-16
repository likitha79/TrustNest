/**
 * Brand-level configuration for TrustNest. Centralized so copy and navigation
 * are defined once and reused across the app.
 */
export const siteConfig = {
  name: 'TrustNest',
  tagline: 'Protect Today. Support Tomorrow.',
  description:
    'A secure AI-powered digital vault to organize financial assets, store important documents, nominate beneficiaries, and guide loved ones when it matters most.',
  navLinks: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Security', href: '#security' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ],
  social: [
    { label: 'Twitter', href: 'https://example.com/trustnest' },
    { label: 'LinkedIn', href: 'https://example.com/trustnest' },
    { label: 'GitHub', href: 'https://example.com/trustnest' },
  ],
  footerColumns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '#features' },
        { label: 'Security', href: '#security' },
        { label: 'How It Works', href: '#how-it-works' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Contact', href: '#' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '#' },
        { label: 'Terms', href: '#' },
        { label: 'Compliance', href: '#security' },
      ],
    },
  ],
};
