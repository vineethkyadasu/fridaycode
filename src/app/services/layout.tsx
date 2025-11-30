import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Services - The Friday Code | Strategy, Creativity, Media & Experiences',
  description: 'Crafting strategy, creativity, media & experiences that move brands forward. Discover our comprehensive range of services: Brand Strategy, Creative & Digital Solutions, Media & Distribution, and Experiential & Engagement.',
  keywords: ['digital services', 'brand strategy', 'creative solutions', 'media planning', 'experiential marketing', 'Friday Code services', 'agency services'],
  openGraph: {
    title: 'Our Services - The Friday Code',
    description: 'Crafting strategy, creativity, media & experiences that move brands forward.',
    type: 'website',
  },
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
