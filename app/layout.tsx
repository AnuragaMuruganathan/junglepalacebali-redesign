import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// The Jungle Palace logo typeface, used across the whole site.
const logoFont = localFont({
  src: "./fonts/simple-michael.woff2",
  variable: "--font-logo",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jungle Palace Bali | Private-hire retreat venue in Tampaksiring",
  description:
    "An exclusive 12-bedroom private-hire retreat venue in Bali for retreats, masterminds and creative immersions. Music studio, dojo, sauna, ice bath and a designed jungle near Ubud.",
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    title: "Jungle Palace Bali",
    description: "A sanctuary for unforgettable retreats, 25 minutes north of Ubud.",
    images: ["/images/hero-poster-1280.webp"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f7f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={logoFont.variable} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint, so the hero intro's start state never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
