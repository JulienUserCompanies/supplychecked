// One place to rename the site, change the domain or add specialisms.
export const site = {
  name: 'SupplyChecked',
  // Working name only — not yet confirmed as a registered domain. Set SITE_URL to override.
  url: process.env.SITE_URL || 'https://supplychecked.com',
  tagline: 'Find an AEO-verified customs agent or freight forwarder in the UK and EU.',
  description:
    'An independent index of UK and EU customs agents and freight forwarders, built around Authorised Economic Operator (AEO) "trusted trader" status, with what each one offers and where the details came from.',
  locale: 'en-GB',
  // Enquiry form: set FORM_ENDPOINT (e.g. a Formspree form URL) in the host's environment
  // variables to turn on enquiries. Until then, listings link to the forwarder's own site.
  formEndpoint: process.env.FORM_ENDPOINT || '',
  contactEmail: process.env.CONTACT_EMAIL || 'hello@supplychecked.com',
  // Legal name of whoever runs the site (needed for the privacy notice before enquiries go live).
  operator: process.env.SITE_OPERATOR || 'User Companies Ltd',
  legal: 'User Companies Ltd, a private limited company incorporated in England, registered number 10069026, Crawley, UK.',
  // Our own lead inbox (worker/index.js + the shared D1 database). Set LEAD_INBOX=off to hide every lead form.
  inbox: process.env.LEAD_INBOX !== 'off',
  specialisms: [
    { slug: 'customs-clearance', name: 'Customs clearance', plural: 'customs clearance agents', blurb: 'Import and export declarations, classification and duty handling.' },
    { slug: 'air-freight', name: 'Air freight', plural: 'air freight forwarders', blurb: 'Airport-to-airport and door-to-door air cargo.' },
    { slug: 'sea-freight', name: 'Sea freight', plural: 'sea freight forwarders', blurb: 'Container and bulk ocean freight, import and export.' },
    { slug: 'road-freight', name: 'Road freight', plural: 'road freight forwarders', blurb: 'UK and European road haulage and groupage.' },
    { slug: 'warehousing', name: 'Warehousing and distribution', plural: 'warehousing and distribution providers', blurb: 'Bonded, port-centric and general storage and distribution.' },
  ],
  // AEO (Authorised Economic Operator) status types we recognise by name. Anything else is shown as written.
  aeoTypes: {
    AEOC: 'AEO Customs Simplification',
    AEOS: 'AEO Security and Safety',
    AEOF: 'AEO Full (both Customs Simplification and Security and Safety)',
  },
};
