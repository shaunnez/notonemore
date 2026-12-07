// Helplines shown on the home page.
// Numbers were checked against each organisation's own website on 7 December 2026.
// Check them again before launch.
export type Helpline = { name: string; who: string; phone: string; text?: string }

export const helplines: Helpline[] = [
  {
    name: 'Oranga Tamariki',
    who: 'If you are worried about a child or young person. Free, 24 hours a day.',
    phone: '0508 326 459',
  },
  {
    name: 'Safe to Talk',
    who: 'Sexual harm helpline. Free and confidential, 24 hours a day.',
    phone: '0800 044 334',
    text: '4334',
  },
  {
    name: '1737, Need to Talk?',
    who: 'Talk to a trained counsellor at any time. Free call or text.',
    phone: '1737',
    text: '1737',
  },
  {
    name: 'Youthline',
    who: 'Support for young people aged 12 to 24.',
    phone: '0800 376 633',
    text: '234',
  },
  {
    name: "Women's Refuge",
    who: 'Crisis line for women and children who live with family violence.',
    phone: '0800 733 843',
  },
]

/** "0508 326 459" becomes "tel:0508326459". */
export function telHref(phone: string): string {
  return `tel:${phone.replaceAll(' ', '')}`
}
