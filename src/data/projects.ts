import clearpath from '../assets/images/clear2.mp4'
import slackAi from '../assets/images/slack4.mp4'
import aiMarketingTool from '../assets/images/cloud2.mp4'
import sleepy from '../assets/images/sleep.mp4'
import scribblePet from '../assets/images/scribble2.mp4'
import makey from '../assets/images/makey.avif'
import storykia from '../assets/images/storykia.gif'

export type Category = 'ai' | 'accessibility' | 'edtech' | 'wellness' | 'voice'

export const categories: { id: Category; label: string }[] = [
  { id: 'ai', label: 'AI' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'edtech', label: 'EdTech' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'voice', label: 'Voice Interaction' },
]

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface Project {
  /** URL slug. A future case-study route would be /projects/:slug */
  slug: string
  category: Category
  tag: string
  title: string
  role: string
  description: string
  /** Omit while the image is missing; a placeholder box is shown instead. */
  image?: ProjectImage
  /** Mirror the layout (image left, text right on desktop). */
  flip?: boolean
  ctaLabel: string
  /** PLACEHOLDER: set to a route or URL once the case study exists. */
  href?: string
}

export const projects: Project[] = [
  {
    slug: 'clearpath',
    category: 'accessibility',
    tag: 'Accessibility by Design · Mobile App Case Study',
    title: 'ClearPath',
    role: 'Role: UX Designer, UX Researcher',
    description:
      'A navigation app that helps individuals with autism and learning disabilities travel safely through town. Coursework project from my second semester of grad school.',
    image: { src: clearpath, alt: 'ClearPath accessible AR navigation app demo', width: 1920, height: 1080 },
    ctaLabel: 'Read more',
    href: `${import.meta.env.BASE_URL}projects/clearpath/`,
  },
  {
    slug: 'safety-in-slack-ai',
    category: 'ai',
    tag: 'Safety by Design · Sponsored by Salesforce',
    title: 'Safety in Slack AI',
    role: 'Role: UX Designer, UX Researcher',
    description:
      'Speculative design exploring privacy challenges in Slack AI for students, an important but overlooked user group, with privacy-conscious, trustworthy solutions.',
    image: { src: slackAi, alt: 'Safety in Slack AI privacy and trust concepts for students', width: 1920, height: 1080 },
    ctaLabel: 'Read more',
    href: `${import.meta.env.BASE_URL}projects/safety-in-slack-ai/`,
  },
  {
    slug: 'ai-marketing-tool',
    category: 'ai',
    tag: 'Generative AI Design · Live Project',
    title: 'AI Marketing Tool',
    role: 'Role: UX Designer, UI Designer, Product Owner',
    description:
      'A creator-first AI platform that lets Gen Z users generate images, video and text for social and marketing posts in one unified workflow.',
    image: {
      src: aiMarketingTool,
      alt: 'BrewContent generative AI marketing workspace demo',
      width: 1920,
      height: 1080,
    },
    flip: true,
    ctaLabel: 'Read more',
    href: `${import.meta.env.BASE_URL}projects/ai-marketing-tool/`,
  },
  {
    slug: 'scribble-pet',
    category: 'edtech',
    tag: 'Educational Game Design · Interactive Game',
    title: 'Scribble Pet',
    role: 'Role: UX Designer, UX Researcher',
    description:
      'An interactive game that helps artists learn a Wacom tablet, building muscle memory so the move into digital art feels less awkward.',
    image: { src: scribblePet, alt: 'Scribble Pet educational drawing game demo', width: 1920, height: 1080 },
    ctaLabel: 'Read more',
    href: `${import.meta.env.BASE_URL}projects/scribble-pet/`,
  },
  {
    slug: 'promisepath',
    category: 'edtech',
    tag: 'EdTech · E-learning Platform · Live Project',
    title: 'PromisePath',
    role: 'Role: Product Designer, Product Owner',
    description:
      'PromisePath is an accessible K–12 e-learning platform for inclusive digital learning, empowering students experiencing homelessness with academic education and social-emotional learning (SEL) opportunities, regardless of their circumstances.',
    flip: true,
    ctaLabel: 'Read more',
  },
  {
    slug: 'sleepy',
    category: 'wellness',
    tag: 'Wellness by Design · Mobile App Case Study',
    title: 'Sleepy',
    role: 'Role: UX Designer, UX Researcher',
    description:
      'A mobile app that helps users ease their body and mind for bedtime with calming melodies, guided meditations and exercises. An individual case study done before grad school.',
    image: { src: sleepy, alt: 'Sleepy sleep and wellness app demo', width: 1920, height: 1080 },
    ctaLabel: 'Read more',
    href: `${import.meta.env.BASE_URL}projects/sleepy/`,
  },
  {
    slug: 'storykia',
    category: 'voice',
    tag: 'Voice Interaction Design · Voice-Based Kiosk Case Study',
    title: 'VUI Museum Kiosk',
    role: 'Role: UX Designer, UX Researcher',
    description:
      'An interactive kiosk for an art museum that blends holographic and voice-activated design into an immersive experience. Coursework project from my first semester of grad school.',
    image: { src: storykia, alt: 'Storykia voice-based museum kiosk demo', width: 1194, height: 834 },
    ctaLabel: 'Read more',
    href: `${import.meta.env.BASE_URL}projects/storykia/`,
  },
  {
    slug: 'makey-makey-interactive-clothing',
    category: 'voice',
    tag: 'Voice Interaction Design · Prototype',
    title: 'Makey Makey Interactive Clothing',
    role: 'Role: UX Designer, UX Researcher',
    description:
      'Using Makey Makey as a prototyping tool, we built an interactive cardigan that plays music when its buttons are pressed, so the tunes are stitched into the fabric itself.',
    image: { src: makey, alt: 'Makey Makey interactive cardigan', width: 894, height: 898 },
    flip: true,
    ctaLabel: 'See more',
  },
]
