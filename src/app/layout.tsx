import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://the-weeknight-table-dave-da3c.vercel.app"),
  title: {
    // Template is a pass-through: every page already sets its own full
    // title, and the old "%s | The Weeknight Table" template appended the
    // brand a second time on Home and About (which already name the brand)
    // and pushed all 25 titles past the ~60-character SERP display limit.
    default: "The Weeknight Table — Quick Recipes for Busy Home Cooks",
    template: "%s",
  },
  description:
    "Quick, dreamy recipes for busy home cooks — dinner in 30 minutes or less. 15-minute dinners, one-pot meals, air fryer favourites and easy desserts.",
  openGraph: {
    type: "website",
    siteName: "The Weeknight Table",
    images: [{ url: "/banner.jpg", width: 1200, height: 675, alt: "The Weeknight Table — quick, dreamy recipes for busy home cooks" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/banner.jpg"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Weeknight Table",
  url: "https://the-weeknight-table-dave-da3c.vercel.app",
  logo: "https://the-weeknight-table-dave-da3c.vercel.app/profile-picture.jpg",
  description:
    "Quick, dreamy recipes for busy home cooks — dinner in 30 minutes or less.",
  inLanguage: "en",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "The Weeknight Table",
  url: "https://the-weeknight-table-dave-da3c.vercel.app",
  description:
    "Quick, dreamy recipes for busy home cooks — dinner in 30 minutes or less.",
  inLanguage: "en",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      {/* min-h-dvh flex column + flex-1 main pins the footer to the bottom
          of the viewport on short pages (404, empty boards) instead of
          leaving a gap of bare cream below it. */}
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-3 focus:text-base focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <SiteHeader />
        <main id="main-content" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
