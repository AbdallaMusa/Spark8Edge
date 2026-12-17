import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SiteHeader, SiteFooter } from "@/components/SiteShell";
import { SiteEffects } from "@/components/SiteEffects";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Spark8Edge | Creative Training and Project Talent in Nairobi", template: "%s | Spark8Edge" },
  description: siteConfig.description,
  openGraph: { siteName: "Spark8Edge", type: "website", locale: "en_KE" },
  twitter: { card: "summary_large_image" },
  ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  manifest: "/manifest.json",
};

// Mark scripting as available before first paint; if the app never hydrates, show every reveal after 2.5s.
const boot = "document.documentElement.classList.add('js');setTimeout(function(){if(!document.documentElement.dataset.fx)document.documentElement.classList.add('fx-fallback')},2500)";

// Free Vercel Web Analytics (cookieless) and Speed Insights, on the live site only so previews don’t use the Hobby quota.
const measure = process.env.VERCEL_ENV === "production";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-KE" suppressHydrationWarning>
    <head>
      <link rel="preload" href="/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      <script dangerouslySetInnerHTML={{ __html: boot }} />
    </head>
    <body><SiteHeader /><main id="main" tabIndex={-1}>{children}</main><SiteFooter /><SiteEffects />{measure && <><Analytics /><SpeedInsights /></>}</body>
  </html>;
}
