import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Kipchimatt Supermarket | Fresh & Local in Kericho, Kenya",  description: "Your trusted local supermarket in Kericho, Kenya. Discover fresh produce, daily essentials, and unbeatable offers. Quality you can trust, prices you'll love. Karibu!",  keywords: ["Kipchimatt", "supermarket", "Kericho", "Kenya", "fresh produce", "groceries", "local", "offers", "deals", "shopping", "food"],
  metadataBase: new URL("/"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Kipchimatt Supermarket | Fresh & Local in Kericho, Kenya",    description: "Your trusted local supermarket in Kericho, Kenya. Discover fresh produce, daily essentials, and unbeatable offers. Quality you can trust, prices you'll love. Karibu!",    url: "/",    siteName: "Kipchimatt Supermarket",    images: [{
      url: "http://img.b2bpic.net/free-photo/supermarket-banner-with-food_23-2149500982.jpg",      alt: "A vibrant and clean supermarket aisle"
    }],
    type: "website"},
  twitter: {
    card: "summary_large_image",    title: "Kipchimatt Supermarket | Fresh & Local in Kericho, Kenya",    description: "Your trusted local supermarket in Kericho, Kenya. Discover fresh produce, daily essentials, and unbeatable offers. Quality you can trust, prices you'll love. Karibu!",    images: ["http://img.b2bpic.net/free-photo/supermarket-banner-with-food_23-2149500982.jpg"],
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
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${interTight.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}