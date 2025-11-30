import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - The Friday Code | 9 Years of Digital Excellence',
  description: 'Founded in July 2016, The Friday Code is a Gen-Alpha organization powered by Millennial and Gen-Z masterminds. We work with India\'s top advertisers, breaking down marketing silos and transforming organizations for the digital age.',
  keywords: ['digital agency', 'marketing', 'advertising', 'brand transformation', 'Friday Code', 'Gen-Alpha', 'digital transformation'],
  openGraph: {
    title: 'About Us - The Friday Code',
    description: 'We\'re 9 years young — powered by Gen-Alpha with Millennial & Gen-Z minds.',
    type: 'website',
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
