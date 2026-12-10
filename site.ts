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
    'Personalised halal-focused career support for IT professionals with 5+ years of experience. Relevant opportunity research, strategic networking and career-search preparation. Open to everyone.',
  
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
  },

  // Navigation Links
  navItems: [
    { label: 'Our Purpose', href: '#purpose' },
    { label: 'Our Services', href: '#approach' },
    { label: 'Halal Screening', href: '#halal-screening' },
    { label: 'Our Process', href: '#values' },
    { label: 'Who We Help', href: '#audience' },
    { label: 'Right Fit', href: '#right-fit' },
    { label: 'Payment Model', href: '#payment-model' },
    { label: 'Our Principles', href: '#ethics' },
    { label: 'Contact', href: '#contact' },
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
