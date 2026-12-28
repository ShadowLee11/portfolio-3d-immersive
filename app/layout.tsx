import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A D M Tanim Tasnam — Full-Stack & AI Engineer",
  description:
    "3D immersive portfolio of A D M Tanim Tasnam, a Seoul-based Full-Stack & AI Engineer building with Next.js and TypeScript. 18 real public projects.",
  openGraph: {
    title: "A D M Tanim Tasnam — Full-Stack & AI Engineer",
    description: "Immersive 3D portfolio · Next.js · TypeScript · AI · Seoul",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
