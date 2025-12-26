import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#003DA5",
};

export const metadata: Metadata = {
  title: "Vadodara City Bus - Live Tracking & Schedule",
  description: "Official bus tracking application for Vadodara city. Track buses live, check routes, fares, and file grievances.",
  keywords: ["Vadodara", "bus", "GSRTC", "public transport", "live tracking", "route schedule"],
  authors: [{ name: "Vadodara City Bus" }],
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Vadodara City Bus",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
