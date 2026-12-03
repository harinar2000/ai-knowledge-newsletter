export const BRIEF = {
  id: 'tldr',
  heading: 'This week in 30 seconds',
} as const;

export const TOOLS = {
  id: 'tools',
  heading: 'Tools worth trying',
} as const;

export const SOURCES = {
  id: 'sources',
  heading: 'Sources',
} as const;

export const SECTIONS = [
  { key: 'top', id: 'top', heading: 'Top stories' },
  { key: 'models', id: 'models', heading: 'Models & products' },
  { key: 'research', id: 'research', heading: 'Research' },
  { key: 'business', id: 'business', heading: 'Business & funding' },
  { key: 'policy', id: 'policy', heading: 'Policy & regulation' },
  { key: 'health', id: 'health', heading: 'AI in healthcare & pharma' },
] as const;

export type SectionKey = (typeof SECTIONS)[number]['key'];
