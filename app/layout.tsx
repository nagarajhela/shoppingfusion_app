import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShopFusion | The Future of Hyperlocal Commerce",
  description: "Shop products, order food, track deliveries, and enjoy AI-powered shopping — all in one super app.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-background text-white`}>
        {children}
      </body>
    </html>
  );
}
