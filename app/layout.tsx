import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ATransportation - Safe and Comfortable Transportation Services",
  description: "Airport transfer, corporate transportation, VIP chauffeur and 24/7 taxi services. We are always with you with our professional drivers and luxury vehicle fleet.",
  keywords: ["transportation", "transfer", "taxi", "airport transfer", "corporate transportation", "VIP chauffeur", "car service"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
