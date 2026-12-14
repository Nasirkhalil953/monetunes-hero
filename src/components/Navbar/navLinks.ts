export interface NavLink {
  label: string;
  href: string;
}

export const primaryLinks: NavLink[] = [
  { label: 'Pricing', href: '/pricing' },
  { label: 'Partners', href: '/#partners' },
  { label: 'How it works', href: '/#how-it-works' },
];

export const useCaseLinks: NavLink[] = [
  { label: 'Independent artists', href: '/#use-cases-artists' },
  { label: 'Labels & publishers', href: '/#use-cases-labels' },
  { label: 'Managers', href: '/#use-cases-managers' },
];

export const trailingLinks: NavLink[] = [{ label: 'Blog', href: '/#blog' }];

export const calculatorLink: NavLink = {
  label: 'Free Royalty Calculator',
  href: '/#royalty-calculator',
};
