import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mizutamari-no-hikari.netlify.app"),
  title: "みずたまりの ひかり",
  description: "みつばちがみずたまりの光に出会う、静かなオンライン絵本。",
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "みずたまりの ひかり",
    description: "みつばちがみずたまりの光に出会う、静かなオンライン絵本。",
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: "/book/story-01.jpg",
        width: 2816,
        height: 1536,
        alt: "みずたまりの ひかり"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "みずたまりの ひかり",
    description: "みつばちがみずたまりの光に出会う、静かなオンライン絵本。",
    images: ["/book/story-01.jpg"]
  },
  appleWebApp: {
    capable: true,
    title: "みずたまりの ひかり",
    statusBarStyle: "black-translucent"
  },
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1a1a1a"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
