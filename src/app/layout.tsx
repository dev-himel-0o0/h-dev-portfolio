import type { Metadata, Viewport } from "next";
import { Anybody, Geist_Mono, Public_Sans } from "next/font/google";
import "./globals.css";

const anybody = Anybody({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anybody",
  axes: ["wdth"],
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-public-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Shahadat Himel — Full-Stack Software Engineer",
  description:
    "Portfolio of Shahadat Himel, Full-Stack Software Engineer — professional experience, technical capabilities, developer tools, open-source projects, and engineering approach.",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anybody.variable} ${publicSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
