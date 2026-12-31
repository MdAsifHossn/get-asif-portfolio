import "./globals.css";
import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Script from "next/script";
import PortfolioNavigation from "@/components/portfolio/portfolio-navigation";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import PortfolioFooter from "@/components/portfolio/portfolio-footer";
import MobileTabBar from "@/components/portfolio/mobile-tab-bar";
import WhatsAppButton from "@/components/portfolio/whatsapp";
import { SiteContentProvider } from "@/components/site-content-provider";
import { getSiteContent } from "@/lib/content-repository";
import { themeCss } from "@/lib/themes";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const siteUrl = "https://getasif.netlify.app";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Md. Asif Hossain | Web Developer in Dhaka", template: "%s | Md. Asif Hossain" },
  description: "Web developer in Dhaka building business websites, online shops and admin dashboards with Next.js, React and Wix.",
  keywords: ["Md. Asif Hossain", "Web Developer", "E-commerce Website", "React Developer", "Next.js Developer", "Bangladesh Web Developer"],
  authors: [{ name: "Md. Asif Hossain", url: siteUrl }],
  creator: "Md. Asif Hossain",
  viewport: { width: "device-width", initialScale: 1, viewportFit: "cover" },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  icons: { icon: [{ url: "/logo-mark.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "48x48" }], apple: "/apple-icon.png" },
  openGraph: {
    type: "website", locale: "en_US", url: siteUrl,
    title: "Md. Asif Hossain | Web Developer in Dhaka",
    description: "Websites, online shops and dashboards for growing businesses.",
    siteName: "Asif Hossain Portfolio",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Md. Asif Hossain portfolio" }],
  },
  twitter: { card: "summary_large_image", title: "Md. Asif Hossain | Web Developer in Dhaka", description: "Websites, online shops and dashboards for growing businesses.", images: ["/og-image.jpg"] },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: "Md. Asif Hossain", url: siteUrl,
  jobTitle: "Web Developer", email: "mailto:mdasif.hossain1996@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  sameAs: ["https://github.com/MdAsifHossn", "https://www.linkedin.com/in/mdasifin/", "https://www.facebook.com/mdasif.fb/"],
  knowsAbout: ["React", "Next.js", "Vue.js", "TypeScript", "E-commerce", "Wix"],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getSiteContent();
  return (
    <html lang="en" suppressHydrationWarning>
      <head><style id="site-theme" dangerouslySetInnerHTML={{ __html: themeCss(content.theme.preset) }} /></head>
      <body className={figtree.variable}>
        <Script id="person-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteContentProvider content={content}>
          <ThemeProvider attribute="class" defaultTheme={content.theme.mode === "dark" ? "dark" : "light"} enableSystem={false} disableTransitionOnChange>
            <PortfolioNavigation />
            {children}
            <PortfolioFooter />
            <WhatsAppButton />
            <MobileTabBar />
            <Toaster position="top-center" />
          </ThemeProvider>
        </SiteContentProvider>
      </body>
    </html>
  );
}
