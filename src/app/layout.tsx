import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AOSProvider } from "@/components/ui";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MedVision - Medical Image Analysis Software",
  description: "Advanced clinical medical image analysis and diagnostic software",
  icons: {
    icon: [
      { url: "/logo/favicon.ico" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/logo/favicon.ico",
    apple: "/logo/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip font-sans bg-[#F2F6F4] text-[#373435] selection:bg-[#009966]/20 selection:text-[#007A52]">
        {children}
        <AOSProvider />
      </body>
    </html>
  );
}
