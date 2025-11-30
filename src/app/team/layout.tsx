import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team - The Friday Code",
  description: "Meet the masterminds behind The Friday Code.",
};

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}



