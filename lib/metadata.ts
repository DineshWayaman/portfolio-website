import type { Metadata } from "next";

const BASE_URL = "https://dineshwayaman.com";

export function buildMetadata(overrides?: Partial<Metadata>): Metadata {
  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: "Dinesh Wayaman — Flutter & React Native Engineer",
      template: "%s | Dinesh Wayaman",
    },
    description:
      "Flutter & React Native specialist and full-stack freelancer based in Colombo, Sri Lanka. 5+ years · 50+ apps · 10+ countries.",
    keywords: [
      "Flutter developer",
      "React Native developer",
      "mobile engineer",
      "freelance mobile developer",
      "Sri Lanka",
      "Colombo",
      "cross-platform app development",
      "iOS developer",
      "Android developer",
      "Next.js developer",
      "full stack developer",
      "Dinesh Wayaman",
    ],
    authors: [{ name: "Dinesh Wayaman", url: BASE_URL }],
    creator: "Dinesh Wayaman",
    openGraph: {
      type: "website",
      url: BASE_URL,
      siteName: "Dinesh Wayaman",
      title: "Dinesh Wayaman — Flutter & React Native Engineer",
      description:
        "Flutter & React Native specialist and full-stack freelancer based in Colombo, Sri Lanka. 5+ years · 50+ apps · 10+ countries.",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Dinesh Wayaman — Flutter & React Native Engineer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Dinesh Wayaman — Flutter & React Native Engineer",
      description:
        "Flutter & React Native specialist and full-stack freelancer based in Colombo, Sri Lanka.",
      images: ["/og-image.png"],
    },
    alternates: {
      canonical: BASE_URL,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    ...overrides,
  };
}
