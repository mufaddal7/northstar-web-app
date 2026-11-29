import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Back office",
  robots: { index: false, follow: false },
};

export default function BackOfficeRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
