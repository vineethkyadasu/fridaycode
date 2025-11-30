import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Us - The Friday Code",
  description: "We're different, let's tell you why! Discover what makes us unique.",
};

export default function WhyUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}



