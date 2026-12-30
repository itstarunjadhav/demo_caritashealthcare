export const PRIMARY_NAV = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'About',
    to: '/about',
    children: [
      {
        label: 'Company Overview',
        to: '/about',
        description: 'Our story, vision, mission, and enhancing lives philosophy.',
      },
      {
        label: 'Our Journey',
        to: '/about#journey',
        description: 'Key global expansion milestones from 2012 to 2025.',
      },
      {
        label: 'Leadership Team',
        to: '/about#leadership',
        description: 'Executive governance and regulatory leadership.',
      },
      {
        label: 'CSR & Community',
        to: '/about#csr',
        description: 'Caritas Healthcare Foundation initiatives.',
      },
    ],
  },
  {
    label: 'Our Expertise',
    to: '/global-solutions',
    children: [
      {
        label: 'Global Pharma Solutions',
        to: '/global-solutions',
        description: 'Regional supply chains and hub-and-spoke infrastructure.',
      },
      {
        label: 'Therapeutic Segments',
        to: '/therapeutic-segments',
        description: '17 clinical categories across acute and chronic care.',
      },
      {
        label: 'Manufacturing Capabilities',
        to: '/manufacturing',
        description: 'Six partner manufacturing plants across India.',
      },
      {
        label: 'Regulatory Excellence',
        to: '/regulatory',
        description: 'WHO-GMP, EU-GMP, USFDA, MHRA-UK, ANVISA alignment.',
      },
    ],
  },
  {
    label: 'Products',
    to: '/products',
    children: [
      {
        label: 'Product Portfolio',
        to: '/products',
        description: 'Search and filter formulations by segment and dosage.',
      },
      {
        label: 'Therapeutic Areas',
        to: '/therapeutic-segments',
        description: 'Browse all 17 verified clinical categories.',
      },
      {
        label: 'Pharmacovigilance',
        to: '/regulatory#pharmacovigilance',
        description: 'Patient safety and adverse event reporting guidance.',
      },
    ],
  },
  {
    label: 'Global Presence',
    to: '/global-solutions#footprint',
  },
  {
    label: 'Insights',
    to: '/insights',
  },
];

export const FOOTER_LINKS = {
  company: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Our Journey', to: '/about#journey' },
    { label: 'Leadership Team', to: '/about#leadership' },
    { label: 'News & Events', to: '/insights' },
    { label: 'Contact & Offices', to: '/contact' },
  ],
  expertise: [
    { label: 'Global Pharma Solutions', to: '/global-solutions' },
    { label: 'Product Portfolio', to: '/products' },
    { label: 'Therapeutic Segments', to: '/therapeutic-segments' },
    { label: 'Manufacturing Capabilities', to: '/manufacturing' },
    { label: 'Regulatory Excellence', to: '/regulatory' },
    { label: 'Pharmacovigilance', to: '/regulatory#pharmacovigilance' },
  ],
};
