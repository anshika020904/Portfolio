import type { Metadata } from "next";
import CursorGlow from "@/components/ui/CursorGlow";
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
  metadataBase: new URL(
    "https://your-portfolio.vercel.app"
  ),

  title: {
    default: "Anshika Dwivedi | Software Developer",
    template: "%s | Anshika Dwivedi",
  },

  description:
    "Portfolio of Anshika Dwivedi, Software Developer specializing in Full Stack Development, React, Next.js, TypeScript, Tailwind CSS and AI-based projects.",

  keywords: [
    "Anshika Dwivedi",
    "Software Developer",
    "Full Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Tailwind CSS",
    "JavaScript",
    "AI Projects",
    "Machine Learning",
    "Portfolio",
  ],

  authors: [
    {
      name: "Anshika Dwivedi",
    },
  ],

  creator: "Anshika Dwivedi",

  openGraph: {
    title: "Anshika Dwivedi | Software Developer",
    description:
      "Explore my projects, technical skills, certifications and development journey.",
    url: "https://your-portfolio.vercel.app",
    siteName: "Anshika Dwivedi Portfolio",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Anshika Dwivedi | Software Developer",
    description:
      "Software Developer portfolio showcasing projects and skills.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >

      <body
        className="
        min-h-screen
        bg-black
        text-white
        antialiased
        overflow-x-hidden
        "
      >

        <CursorGlow />

        {children}

      </body>

    </html>
  );
}