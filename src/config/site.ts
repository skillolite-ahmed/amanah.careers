export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'Amanah Careers',
  tagline: 'Moving Your Career Forward.',
  website: 'https://www.amanahcareers.com',
  status: 'EARLY ACCESS',
  introLabel: 'PERSONALISED CAREER SUPPORT',
  description:
    'Personalised halal-focused career support for IT professionals with 3+ years of total professional work experience. Relevant opportunity research, strategic networking and career-search preparation. Open to everyone.',
  
  // Official Two Distinct Form Destinations
  forms: {
    client: 'https://forms.gle/TwFJn46dcSRjpyXh9',
    partnership: 'https://forms.gle/r735TNUF4Y8gwbf79',
  },

  // Official Verified Contact Channels
  contact: {
    email: 'founder@amanahcareers.com',
    phone: '+91 9707146758',
    phoneDisplay: '+91 9707146758',
    mailto: 'mailto:founder@amanahcareers.com',
    tel: 'tel:+919707146758',
    whatsapp: 'https://wa.me/message/GE5QSPZHDIGJL1',
  },

  social: {
    founderLinkedIn: 'https://www.linkedin.com/in/ahmed-suhail765',
    companyLinkedIn: 'https://www.linkedin.com/company/aagoi/',
  },

  // Navigation Links
  navItems: [
    { label: 'Explore Jobs', href: '/jobs' },
    { label: 'About Us', href: '/#purpose' },
    { label: 'Services', href: '/#approach' },
    { label: 'How It Works', href: '/#values' },
    { label: 'Payment Model', href: '/#payment-model' },
  ] as NavItem[],

  // Brand Color Palette (Hex Codes)
  colors: {
    deepNavy: '#152D46',
    primaryBlue: '#1269A8',
    brightBlue: '#1686D9',
    teal: '#17A6A0',
    offWhite: '#F7F9FC',
    white: '#FFFFFF',
    secondarySlate: '#526477',
    lightBorder: '#E5EAF0',
  },
} as const;
