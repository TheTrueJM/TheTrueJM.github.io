import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import SideNavigation from "@/components/SideNavigation";
import BackToTop from "@/components/BackToTop";

import { ThemeProvider } from "@/components/ThemeProvider";

import "./globals.css";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});


export const metadata: Metadata = {
  title: "Joshua Malinao - Portfolio",
  description: "Junior Software Engineer and Information Technology Graduate - Portfolio of Projects, Skills, and Experience.",
  openGraph: {
    title: "Joshua Malinao - Portfolio",
    description: "Junior Software Engineer and Information Technology Graduate - Portfolio of Projects, Skills, and Experience.",
    type: "website",
  },
};


export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
  ],
};


export default function RootLayout({children}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en" suppressHydrationWarning className="light">
      <body className={`${inter.variable} ${jetBrainsMono.variable} antialiased bg-background text-on-background font-body`}>
        <a href="#main" className="skip-link">Skip to Content</a>
        <ThemeProvider>
          <SideNavigation />
          <BackToTop />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}