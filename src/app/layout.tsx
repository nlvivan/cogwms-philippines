import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Crimson_Pro } from "next/font/google";
import "./globals.css";

const display = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const body = Crimson_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Church of God — World Mission, Philippines",
  description:
    "Church of God World Mission, Philippines in New Camiling, Carmen, Davao del Norte. A Christ-centered, Spirit-filled family of believers who exalt Jesus, love the Word, and care for one another. Everyone is welcome.",
  keywords: [
    "Church of God",
    "New Camiling",
    "Davao",
    "Christian church",
    "We Exalt You Jesus",
  ],
  icons: {
    icon: "/brand/logo-64.png",
    apple: "/brand/logo-64.png",
  },
  openGraph: {
    title: "Church of God — World Mission, Philippines",
    description:
      "A Christ-centered family of believers in New Camiling, Carmen, Davao del Norte. Everyone is welcome.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${heading.variable} ${body.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy-deep focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
