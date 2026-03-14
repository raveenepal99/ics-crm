import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/utils";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.siteName} | Intellectual Archive`,
    template: `%s | ${siteConfig.siteName}`
  },
  description: siteConfig.descriptor,
  openGraph: {
    title: `${siteConfig.siteName} | Intellectual Archive`,
    description: siteConfig.descriptor,
    url: siteConfig.siteUrl,
    siteName: siteConfig.siteName,
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable}`}>
        <Header />
        <main className="container page-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
