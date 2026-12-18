// Helplines shown on the home page.
// Each number and website was checked against the organisation's own website on 9 December 2026.
// Check them again before launch.
import { links } from '../../links'

export type Helpline = { name: string; who: string; phone?: string; text?: string; url?: string }

export const helplines: Helpline[] = [
  {
    name: 'Tika',
    who: 'A new way to report sexual harm. Free legal support for adults aged 18 and over.',
    url: links.tika,
  },
  {
    name: 'Safe to Talk',
    who: 'Sexual harm helpline. Free and confidential, 24 hours a day.',
    phone: '0800 044 334',
    text: '4334',
  },
  {
    name: 'Tautoko Mai',
    who: 'Sexual harm support in the Bay of Plenty and Waikato. Free and confidential, 24 hours a day.',
    phone: '0800 227 233',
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
  {
    name: '0800 HEY BRO',
    who: 'Free, confidential, 24/7 support for people concerned they may harm a loved one or whānau member, or who need support to manage their behaviour.',
    phone: '0800 439 276',
    url: 'https://www.hewakatapu.org.nz/services/0800-hey-bro',
  },
  {
    name: 'Child Matters',
    who: 'Child abuse prevention charity. Information and advice. This is not a crisis line.',
    phone: '(07) 838 3370',
    url: 'https://www.childmatters.org.nz',
  },
  {
    name: 'Victim Support',
    who: 'Support for people affected by crime and trauma. Free, 24 hours a day.',
    phone: '0800 842 846',
  },
]

/** "0508 326 459" becomes "tel:0508326459". */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}
