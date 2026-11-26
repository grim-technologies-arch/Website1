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
  title: "PulseNote — Meeting Notes & Action Items for Modern Teams",
  description:
    "Automatic meeting transcripts, structured summaries, and Slack-synced action items across Zoom, Google Meet, and Microsoft Teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#0B0F19] font-sans text-slate-100 selection:bg-slate-700/70 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
