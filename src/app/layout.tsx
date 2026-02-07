import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FoosLife — Professional Foosball Tactics & Match Reports",
    template: "%s — FoosLife",
  },
  description:
    "Your source for professional foosball tactics, match analysis, strategy guides, and table football culture.",
  keywords: [
    "foosball",
    "table football",
    "tactics",
    "strategy",
    "professional matches",
    "match reports",
    "foosball techniques",
  ],
  openGraph: {
    type: "website",
    siteName: "FoosLife",
    title: "FoosLife — Professional Foosball Tactics & Match Reports",
    description:
      "Your source for professional foosball tactics, match analysis, strategy guides, and table football culture.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FoosLife — Professional Foosball Tactics & Match Reports",
    description:
      "Your source for professional foosball tactics, match analysis, strategy guides, and table football culture.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body style={{ fontFamily: "var(--font-body, Inter, sans-serif)" }}>
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
