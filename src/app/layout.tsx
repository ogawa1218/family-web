import type { Metadata } from "next";
import { Zen_Maru_Gothic, Potta_One } from "next/font/google";
import "./globals.css";

const zenMaru = Zen_Maru_Gothic({
  variable: "--font-zen-maru",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

const pottaOne = Potta_One({
  variable: "--font-potta-one",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Family Vibe",
  description: "The World's Warmest Design Home",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${zenMaru.variable} ${pottaOne.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
