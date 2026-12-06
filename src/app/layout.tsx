import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://promptforge-kohl-seven.vercel.app"),
  title: "PromptForge — Open-Source AI Prompt Studio",
  description:
    "A $0 open-source AI Prompt Studio with 105 zero-ambiguity blueprints, XML input isolation, live X-Ray anatomy, 3-Angle Lab, and free Gemini/Groq BYOK.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "PromptForge — Open-Source AI Prompt Studio",
    description:
      "Turn rough ideas into zero-ambiguity AI prompts with 105 engineered blueprints, live X-Ray anatomy, and AI-moderated Community sharing.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptForge — Open-Source AI Prompt Studio",
    description:
      "MIT open-source $0 AI Prompt Studio: 105 zero-ambiguity blueprints, X-Ray Detector, 3-Angle Lab & Community.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#08090a] text-[#f7f8f8] antialiased selection:bg-[#f7f8f8]/20 selection:text-[#f7f8f8]`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#f7f8f8] focus:px-3.5 focus:py-2 focus:text-sm focus:font-medium focus:text-[#08090a] focus:outline-none focus:ring-2 focus:ring-[#f7f8f8]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
