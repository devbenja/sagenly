import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AXIOM Studio — Digital Engineering for Ambitious Teams",
  description:
    "AXIOM is a software engineering studio crafting high-performance web platforms, AI products, and design systems for ambitious teams. Strategy, design, and code under one roof.",
  keywords: [
    "software development agency",
    "web development studio",
    "AI product engineering",
    "design systems",
    "Next.js agency",
    "digital product studio",
    "AXIOM",
  ],
  authors: [{ name: "AXIOM Studio" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "AXIOM Studio — Digital Engineering for Ambitious Teams",
    description:
      "Strategy, design, and code under one roof. We build high-performance web platforms, AI products, and design systems.",
    url: "https://axiom.studio",
    siteName: "AXIOM Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AXIOM Studio — Digital Engineering for Ambitious Teams",
    description:
      "Strategy, design, and code under one roof. We build high-performance web platforms, AI products, and design systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${display.variable} antialiased bg-background text-foreground grain`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
