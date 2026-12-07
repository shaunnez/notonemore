import { links } from '../../links'

// Draft copy that every design shows. The organisers must confirm it before launch.

export const heroText =
  'Protecting children, supporting survivors, demanding justice and creating meaningful change across Aotearoa New Zealand.'

export const kaupapaIntro =
  'We are a peaceful movement led by the people of Aotearoa. We stand together so that not one more child is harmed.'

export const pillars = [
  {
    title: 'Community',
    text: 'Child safety is the work of every person. We bring neighbours, whānau and communities together.',
  },
  {
    title: 'Connection',
    text: 'Strong connections keep children safe. We link families to support and to each other.',
  },
  { title: 'Protection', text: 'Every child has the right to grow up safe, loved and heard.' },
  { title: 'Change', text: 'We ask for laws, systems and attitudes that put children first.' },
]

export const whyIntro =
  'Too many children in Aotearoa are harmed by the people and systems that must protect them. One child is too many.'

export const reasons = [
  {
    title: 'Children cannot fix this alone',
    text: 'Adults make the laws, run the systems and set the example. The duty to act is ours.',
  },
  {
    title: 'Survivors deserve to be heard',
    text: 'Many survivors wait years for a person to listen. We want them to be believed and supported.',
  },
  {
    title: 'Silence protects the wrong people',
    text: 'Harm continues when communities look away. We speak up so that children are safe.',
  },
]

export const wants = [
  {
    title: 'Stronger protection',
    text: 'Laws and practice that put the safety of the child first in every decision.',
  },
  { title: 'Faster action', text: 'A quick response to every report of concern, with clear accountability.' },
  { title: 'Support for survivors', text: 'Funded, long-term support for survivors and their whānau.' },
  { title: 'Justice', text: 'Sentences and court processes that match the harm done to children.' },
  { title: 'Prevention', text: 'Education and resources so that communities see the signs and act early.' },
]

export const marchIntro =
  'On one day, people in towns and cities across Aotearoa walk together for child safety. The march is peaceful. All communities and all whānau are welcome.'

export const onTheDay = [
  'Wear a white T-shirt.',
  'Bring water, a hat and sunscreen.',
  'Signs are welcome. Keep each message respectful.',
  'Keep tamariki close and stay with your group.',
  'Follow the directions of the march marshals.',
]

/** The ready-made message in the "Spread the Word" window. The march date and the page link are added to it. */
export const shareIntro =
  'I stand with Not 1 More, a peaceful movement for the safety of every child in Aotearoa New Zealand.'

export const donateIntro = 'Your gift helps to pay for the march, our resources and our advocacy for safer children.'

export const donateOptions = [
  {
    title: 'Donate by card',
    text: 'Pay with a credit or debit card on the secure Stripe page. You choose the amount.',
    button: 'Donate with Stripe',
    href: links.stripeDonate,
  },
  {
    title: 'Donate with Volley',
    text: 'Pay on the secure Volley page.',
    button: 'Donate with Volley',
    href: links.volleyDonate,
  },
]
