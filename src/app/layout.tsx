import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import CartDrawer from "@/components/ui/CartDrawer";
import MobileNav from "@/components/layout/MobileNav";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FitForge | Next-Gen Supplement Ecosystem",
  description: "Premium, futuristic, and highly interactive fitness platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-dark text-white selection:bg-primary selection:text-black">
        <div className="fixed inset-0 noise opacity-20 z-0" />
        <Navbar />
        <main className="flex-grow relative z-10">{children}</main>
        <CartDrawer />
        <MobileNav />
        <Footer />
      </body>
    </html>
  );
}
