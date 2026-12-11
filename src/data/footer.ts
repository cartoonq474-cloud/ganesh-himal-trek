// Replace these temporary contact destinations when the social profiles are ready.
export const footerSocialLinks = [
  { name: 'Facebook', icon: 'facebook', href: '/contact-us/' },
  { name: 'Instagram', icon: 'instagram', href: '/contact-us/' },
  { name: 'Pinterest', icon: 'pinterest', href: '/contact-us/' },
  { name: 'LinkedIn', icon: 'linkedin', href: '/contact-us/' },
] as const;

// Read from the certificates published on the company's legal-documents page.
// Checked 2026-12-11. These belong to Nepal Intrepid, not Ganesh Himal Trek.
// The incorporation certificate says 145190/072/073; the TAAN directory has
// a conflicting 145190/073/073 entry. Prefer the certificate itself.
export const footerCompany = {
  name: 'Nepal Intrepid Treks & Expedition Pvt. Ltd.',
  documentsUrl: 'https://www.nepalintrepidtreks.com/legal-documents',
  credentials: [
    { label: 'TAAN member', value: '2016-1599', source: 'https://media.nepalintrepidtreks.com/taan-certificate.webp' },
    { label: 'Reg. no.', value: '145190/072/073', source: 'https://media.nepalintrepidtreks.com/company-registration.webp' },
    { label: 'PAN no.', value: '603933314', source: 'https://media.nepalintrepidtreks.com/pan.webp' },
    { label: 'Tourism licence', value: '2102', source: 'https://media.nepalintrepidtreks.com/tourisum.webp' },
  ],
};
