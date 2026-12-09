import type { Metadata } from "next";
import { Cormorant_Garamond, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const shipporiMincho = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TEA COLLECTION | THE WORLD OF FINE TEA — 世界のオンライン紅茶図鑑",
    template: "%s | TEA COLLECTION",
  },
  description:
    "世界中の紅茶を200種類以上収録するオンライン紅茶図鑑。歴史、産地、香り、味わい、抽出方法、世界のティー産地、資格情報まで気品ある余白とともにご紹介します。",
  keywords: [
    "紅茶",
    "紅茶図鑑",
    "世界の紅茶",
    "ダージリン",
    "アッサム",
    "セイロンティー",
    "和紅茶",
    "紅茶資格",
    "TEA COLLECTION",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${cormorant.variable} ${shipporiMincho.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[#F8F5EF] text-[#39332D]">
        <FavoritesProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </FavoritesProvider>
      </body>
    </html>
  );
}
