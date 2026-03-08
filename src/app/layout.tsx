import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VibeCode — Learn AI Coding Through Play",
  description:
    "A fun, gamified platform where kids aged 10–15 learn vibe coding: describe what you want, AI builds it, and you remix and level up!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-grid antialiased`}
      >
        <Navbar />
        <main className="min-h-screen pt-20 pb-24 md:pb-8">
          {children}
        </main>
      </body>
    </html>
  );
}
