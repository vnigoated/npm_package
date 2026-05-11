import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ai-token-cost-meter — Real-time AI Token Cost Tracker",
  description:
    "Track AI token usage and costs across Claude, OpenAI, Gemini, and more. Drop-in two lines of code. Budget alerts, export, custom models.",
  keywords: ["AI", "token", "cost", "tracker", "Claude", "OpenAI", "Gemini", "npm", "JavaScript"],
  openGraph: {
    title: "ai-token-cost-meter",
    description: "Real-time AI token cost tracking across Claude, GPT, Gemini, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
