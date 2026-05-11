import type { Metadata, Viewport } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SunOrbit — Building the Future of Real Estate",
  description:
    "SunOrbit delivers innovative real estate experiences powered by technology, design, and intelligent digital solutions.",
  keywords: [
    "SunOrbit",
    "Real Estate",
    "Property Technology",
    "Smart Infrastructure",
    "Luxury Architecture",
  ],
  authors: [{ name: "SunOrbit" }],
  openGraph: {
    title: "SunOrbit — Building the Future of Real Estate",
    description:
      "Immersive 3D real estate experiences powered by technology and design.",
    type: "website",
  },
  icons: {
    icon: "/sunorbit-logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="bg-space-deep text-navy-900 antialiased">{children}</body>
    </html>
  );
}
