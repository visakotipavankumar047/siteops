import type { Metadata } from "next";
import { Figtree, Geist_Mono } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SiteOps — Construction Marketplace Operations",
  description:
    "The connected workspace for discovering, onboarding, verifying, matching, and managing subcontractors across every construction project.",
  openGraph: {
    title: "SiteOps — Building better. Working together.",
    description:
      "One connected workspace for construction marketplace operations, subcontractor verification, and project coordination.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-site-ivory text-site-ink font-sans selection:bg-site-forest selection:text-site-ivory">
        {children}
      </body>
    </html>
  );
}
