type NavItem = { label: string; hash: string; children?: { label: string; hash: string }[] }

// The main menu. Each "hash" is the id of a section on the home page.
export const nav: NavItem[] = [
  {
    label: 'Our Kaupapa',
    hash: 'kaupapa',
    children: [
      { label: 'Our Kaupapa', hash: 'kaupapa' },
      { label: 'No Flags', hash: 'no-flags' },
    ],
  },
  {
    label: 'Our Why',
    hash: 'why',
    children: [
      { label: 'How It Started', hash: 'our-story' },
      { label: 'Our 7 Whys', hash: 'why' },
    ],
  },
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
    label: 'Get Involved',
    hash: 'get-involved',
    children: [
      { label: 'Different Voices', hash: 'voices' },
      { label: 'Ways to Help', hash: 'get-involved' },
    ],
  },
  {
    label: 'Support & Resources',
    hash: 'resources',
    children: [
      { label: 'Get Help Now', hash: 'get-help' },
      { label: 'Report a Concern', hash: 'report-concern' },
    ],
  },
]
