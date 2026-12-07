type NavItem = { label: string; hash: string; children?: { label: string; hash: string }[] }

// The main menu. Each "hash" is the id of a section on the home page.
export const nav: NavItem[] = [
  { label: 'Our Kaupapa', hash: 'kaupapa' },
  { label: 'Our Why', hash: 'why' },
  { label: 'Our Wants', hash: 'wants' },
  {
    label: 'The March',
    hash: 'march',
    children: [
      { label: 'March Details', hash: 'march-details' },
      { label: 'Local Marches', hash: 'local-marches' },
      { label: 'On the Day', hash: 'on-the-day' },
    ],
  },
  {
    label: 'Resources',
    hash: 'resources',
    children: [
      { label: 'Get Help Now', hash: 'get-help' },
      { label: 'Report a Concern', hash: 'report-concern' },
    ],
  },
  { label: 'Get Involved', hash: 'get-involved' },
]
