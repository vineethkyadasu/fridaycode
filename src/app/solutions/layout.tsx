import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Solutions | Friday',
  description: 'Discover our comprehensive brand solutions - from talk shows to music videos, we craft narratives that cut through and connect.',
}

export default function SolutionsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}



