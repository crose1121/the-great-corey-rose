import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Great Corey Rose | React Developer & Full-Stack Engineer",
  description:
    "Full-Stack React Developer with 4+ years of experience delivering production-grade applications in the Fintech and Health Insurance industries.",
  keywords: ["React Developer", "Full-Stack Engineer", "TypeScript", "Next.js", "Corey Rose"],
  openGraph: {
    title: "The Great Corey Rose | React Developer & Full-Stack Engineer",
    description: "Full-Stack React Developer portfolio showcasing professional experience and projects.",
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
