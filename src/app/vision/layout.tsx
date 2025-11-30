import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Vision - The Friday Code",
  description: "Our big picture: Being simple yet effective.",
};

export default function VisionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}



