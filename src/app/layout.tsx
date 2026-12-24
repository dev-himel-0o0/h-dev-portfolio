import type { Metadata, Viewport } from "next";
import { Anybody, Geist_Mono, Public_Sans } from "next/font/google";
import SiteHeader from "@/components/navigation/site-header";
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
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-[clamp(20px,4.2vw,64px)] focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:bg-foreground focus:px-4 focus:font-sans focus:text-sm focus:font-semibold focus:text-background focus:no-underline"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div
          id="main-content"
          tabIndex={-1}
          className="flex flex-1 scroll-mt-14 flex-col lg:scroll-mt-16"
        >
          {children}
        </div>
      </body>
    </html>
  );
}
