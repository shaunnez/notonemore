type NavItem = { label: string; hash: string; children?: { label: string; hash: string }[] }

// The main menu. Each "hash" is the id of a section on the home page.
export const nav: NavItem[] = [
  {
    label: 'Our Kaupapa',
    hash: 'kaupapa',
    children: [
      { label: 'Our Kaupapa', hash: 'kaupapa' },
      { label: 'No Agendas, No Flags', hash: 'no-flags' },
    ],
  },
  { label: 'Our Wants', hash: 'wants' },
  {
    label: 'Our Message',
    hash: 'message',
    children: [
      { label: 'Our Message', hash: 'message' },
      { label: 'How NOT 1 MORE Began', hash: 'our-story' },
      { label: 'Petitions', hash: 'petitions' },
    ],
  },
  {
    label: 'The March',
    hash: 'march',
    children: [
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
