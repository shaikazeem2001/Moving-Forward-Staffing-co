export const SITE = {
  name: 'Moving Forward Solutions Co.',
  tagline: 'Innovative Solutions for a Better Workforce',
  phone: '251-724-3079',
  phoneHref: 'tel:2517243079',
  email: 'admin@mfscsolutions.com',
  address: ['601 Bel-Air Blvd, Suite 400', 'Mobile, AL 36606', 'Inside Bel-Air Business Solutions'],
  copyright: '© 2026 Moving Forward Solutions Company · Mobile, AL',
};

export const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/business', label: 'Business Solutions' },
  { to: '/individuals', label: 'Individual Solutions' },
  { to: '/resources', label: 'Resources' },
  { to: '/about', label: 'About' },
];

export const FOOTER_LINKS = [...NAV_LINKS, { to: '/assessment', label: 'Business Assessment' }];

// GoHighLevel form IDs (widget/form/<id>)
export const GHL = {
  host: 'https://link.poisemediaco.com',
  newsletterFormId: 's2dThVorv9LyvQNzfVzw',
  assessmentGateFormId: 'H7m62UZF4aMgDwEp61Sw',
};
