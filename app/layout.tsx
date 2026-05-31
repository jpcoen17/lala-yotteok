import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Lala Yotteok – 100% Korean Flavors in Jogja 🇰🇷",
    template: "%s | Lala Yotteok Jogja",
  },
  description: "Tteokbokki, Rabokki, Ttangkong Ppang, dan minuman Korea terlezat di Jogja. Happy moments with Lala ᕱ ᕱ. Order via GoFood, GrabFood, ShopeeFood, atau WhatsApp!",
  keywords: [
    "korean food jogja", "tteokbokki jogja", "rabokki jogja",
    "korean street food jogja", "ttangkong ppang jogja",
    "lala yotteok", "makanan korea jogja", "korean cafe jogja",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://lalayotteok.com",
    siteName: "Lala Yotteok",
    title: "Lala Yotteok – 100% Korean Flavors in Jogja 🇰🇷",
    description: "Tteokbokki, Rabokki, Ttangkong Ppang terlezat di Jogja! Happy moments with Lala ᕱ ᕱ",
    images: [{ url: "/images/logo.jpeg", width: 800, height: 800, alt: "Lala Yotteok Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lala Yotteok – Korean Food Jogja 🇰🇷",
    description: "100% Korean Flavors in Jogja! Tteokbokki, Rabokki, Ttangkong Ppang.",
    images: ["/images/logo.jpeg"],
  },
  icons: {
    icon: "/images/logo.jpeg",
    apple: "/images/logo.jpeg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Nunito:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-brand-cream antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
