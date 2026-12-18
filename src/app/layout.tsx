import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SiteProvider } from "@/components/SiteProvider";
import { getSiteSettings } from "@/lib/public-data";
import { site } from "@/lib/site";
import "./globals.css";

const heading = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live domain when deploying.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${site.name} | Nepal Treks, Tours & Kailash Mansarovar Yatra`,
    template: `%s | ${site.name}`,
  },
  description:
    "Trekking in Nepal, Nepal tour packages and the Kailash Mansarovar Yatra in Tibet, planned end-to-end by local experts, with visa assistance and international air tickets.",
  openGraph: {
    title: site.name,
    description: site.tagline,
    images: ["/images/hero-poster.webp"],
    type: "website",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} antialiased`}>
      <body suppressHydrationWarning className="min-h-screen bg-white text-foreground">
        <SiteProvider value={await getSiteSettings()}>{children}</SiteProvider>
      </body>
    </html>
  );
}
