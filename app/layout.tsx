import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { STORE_INFO } from "@/data/store";
import { asset } from "@/lib/utils";
import { CartProvider } from "@/context/CartContext";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${STORE_INFO.name} (${STORE_INFO.handle}) — Customised Bags ₹600 & Buy 2 Get 1 Free`,
  description:
    "Shop Customised Embroidered & Crystal Name Tote Bags at ₹600, Buy 2 Get 1 Free (3 for ₹1,200), or BOGO ₹999! Pan India Prepaid UPI Orders Only (No COD).",
  openGraph: {
    title: `${STORE_INFO.name} — Customised Bags & Accessories`,
    description:
      "Single Custom Tote ₹600 (40% OFF) | Buy 2 Get 1 Free (3 for ₹1,200) | BOGO ₹999 | Pan India Prepaid Only.",
    images: [asset("/images/bags/bag-03.jpg")],
  },
  icons: { icon: asset("/favicon.svg") },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#9f2089",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
