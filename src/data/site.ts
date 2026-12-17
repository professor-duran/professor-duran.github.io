// Single source for the public contact address. Change it here and every
// mailto link, the footer, and the structured data follow.
export const contactEmail = 'aduran@mines.edu';

export const mailto = (subject?: string) =>
  `mailto:${contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
