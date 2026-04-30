import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteContent } from "@/lib/content";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sobytes.com"),
  title: {
    default: "SoBytes | AI & Media Systems Wales",
    template: "%s | SoBytes",
  },
  description:
    "AI systems and media technology specialists based in Cardiff, South Wales. We build AI-powered workflows, streaming platforms, and custom software solutions for businesses across Wales and the UK.",
  applicationName: "SoBytes",
  authors: [{ name: "SoBytes", url: "https://sobytes.com" }],
  creator: "SoBytes",
  publisher: "SoBytes",
  keywords: [
    "AI systems Wales",
    "AI software Cardiff",
    "media technology South Wales",
    "AI streaming systems UK",
    "software development Cardiff",
    "web development Wales",
    "video streaming platform",
    "AI automation",
    "AWS cloud solutions",
    "Next.js development",
    "React developers Wales",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SoBytes | AI & Media Systems Wales",
    description: siteContent.longDescription,
    url: "https://sobytes.com",
    siteName: "SoBytes",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SoBytes | AI & Media Systems Wales",
    description: "AI systems and media technology specialists based in Cardiff, South Wales.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className="font-sans text-slate-950 antialiased">
        <div className="relative min-h-screen">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
