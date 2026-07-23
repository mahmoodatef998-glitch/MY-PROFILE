import { Plus_Jakarta_Sans } from "next/font/google";
import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Digital Transformation Consultant`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Premium digital transformation consulting — websites, CRM, ERP, AI automation, and marketing systems for modern businesses in the UAE.",
  keywords: [
    "digital transformation",
    "CRM development",
    "ERP consultant",
    "AI automation",
    "UAE",
    "Mahmoud Atef",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Digital Transformation Consultant`,
    description:
      "I don't build websites. I build business systems. Premium digital ecosystems for enterprise clients.",
    images: [{ url: "/images/projects/ata-crm.svg", width: 1600, height: 1000 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Digital Transformation Consultant`,
    description:
      "Websites, CRM, ERP, AI automation, and marketing systems for modern businesses.",
    images: ["/images/projects/ata-crm.svg"],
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
    <html lang="en" className={`${jakarta.variable} h-full`}>
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
