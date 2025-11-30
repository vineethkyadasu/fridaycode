import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Mission - The Friday Code",
  description: "Our everyday drive to democratize the digital ad ecosystem.",
};

export default function MissionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}



