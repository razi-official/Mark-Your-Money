import "./globals.css";
import type { Metadata } from "next";
import { Bebas_Neue, Space_Grotesk } from "next/font/google";

const displayFont = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display"
});

const bodyFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "MARK YOUR MONEY!",
  description: "MARK YOUR MONEY! budgeting game"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ms" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
