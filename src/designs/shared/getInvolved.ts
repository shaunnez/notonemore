import { HandHeart, Handshake, Heart, Laptop, Megaphone, Send, Sprout, Video, type LucideIcon } from 'lucide-react'

/** Where a card sends the visitor: the contact email, the donate page, or the Facebook page. */
export type Action = 'contact' | 'donate' | 'share'

export type InvolveCard = { title: string; text: string; icon: LucideIcon; action: Action }

// The "Get Involved" cards. Every design shows these.
export const involveCards: InvolveCard[] = [
  {
    title: 'Become an Ambassador',
    text: 'Use your voice and network to champion child safety and help drive change.',
    icon: Megaphone,
    action: 'contact',
  },
  {
    title: 'Offer Your Professional Skills',
    text: 'Contribute your expertise, time or services to support our work and create greater impact.',
    icon: Laptop,
    action: 'contact',
  },
  {
    title: 'Partner With Us',
    text: 'Collaborate on campaigns, initiatives or events to create lasting change together.',
    icon: Handshake,
    action: 'contact',
  },
  {
    title: 'Become a Sponsor',
    text: 'Invest in our movement and help us grow our reach, resources and real-world impact.',
    icon: Sprout,
    action: 'contact',
  },
  {
    title: 'Help Raise Funds',
    text: 'Get involved in fundraising or host your own event to support our kaupapa.',
    icon: Heart,
    action: 'contact',
  },
  {
    title: 'Donate Now',
    text: 'Make a direct contribution to help fund our campaigns, resources and advocacy for safer children.',
    icon: HandHeart,
    action: 'donate',
  },
  {
    title: 'Media & Publicity',
    text: 'Help us share our message with a wider audience through media, coverage and storytelling.',
    icon: Video,
    action: 'contact',
  },
  {
    title: 'Spread the Word',
    text: 'Share our campaigns, resources and updates with your whānau, friends and community.',
    icon: Send,
    action: 'share',
  },
]

export const foundingSupporter = {
  title: 'Become a Founding Supporter',
  text: 'Be part of the core group that helps launch, grow and sustain the movement, and leave a lasting legacy for safer children in Aotearoa.',
}
