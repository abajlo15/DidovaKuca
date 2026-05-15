import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Providers } from "@/components/Providers";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "Didova Kuća Arbanasi Zadar";
const siteDescription =
  "Apartman Didova Kuća u Arbanasima, Zadar – 120 m², privatno dvorište, parking i 2 minute hoda do mora.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VacationRental",
  name: siteName,
  url: "https://didova-kuca.com",
  image: "https://didova-kuca.com/logo.png",
  description: siteDescription,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Arbanasi",
    addressLocality: "Zadar",
    addressCountry: "HR",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://didova-kuca.com"),
  title: {
    default: siteName,
    absolute: siteName,
  },
  description: siteDescription,
  applicationName: siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteName,
    description: siteDescription,
    siteName,
    url: "/",
    type: "website",
    locale: "hr_HR",
    images: [
      {
        url: "/logo.png",
        width: 2752,
        height: 1536,
        alt: `${siteName} – logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/DSC_1011.JPG')" }}
        />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-white/85"
        />
        <Providers>
          <LanguageSwitcher />
          {children}
        </Providers>
      </body>
    </html>
  );
}
