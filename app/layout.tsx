import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { buildMetadata } from "@/lib/metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = buildMetadata();

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://dineshwayaman.com/#person",
      name: "Dinesh Wayaman",
      jobTitle: "Mobile Engineer — Flutter & React Native",
      url: "https://dineshwayaman.com",
      email: "hello@dineshwayaman.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colombo",
        addressCountry: "LK",
      },
      sameAs: [
        "https://github.com/dineshwayaman",
        "https://linkedin.com/in/dineshwayaman",
        "https://speedicode.com",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://dineshwayaman.com/#website",
      url: "https://dineshwayaman.com",
      name: "Dinesh Wayaman",
      description:
        "Flutter & React Native specialist and full-stack freelancer based in Colombo, Sri Lanka.",
      author: { "@id": "https://dineshwayaman.com/#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-text flex flex-col">
        {children}
      </body>
    </html>
  );
}

