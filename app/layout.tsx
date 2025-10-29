import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar"; // pastikan path-nya sesuai

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rimba Resort",
  description: "Official website of Rimba Resort",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* ✅ Navbar muncul di semua halaman */}
        <Navbar />

        {/* ✅ Konten halaman */}
        {children}

        {/* ✅ Footer jika kamu punya */}
        {/* <Footer /> */}
      </body>
    </html>
  );
}
