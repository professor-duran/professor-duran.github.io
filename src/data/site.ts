// Single source for the public contact address. Change it here and every
// mailto link and the footer follow.
//
// This is a forwarding alias on the site's own domain. Never replace it with a
// personal mailbox address: this repository is public.
export const contactEmail = 'email@adamwduran.com';

export const mailto = (subject?: string) =>
  `mailto:${contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
