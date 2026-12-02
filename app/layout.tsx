import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { LocaleProvider } from "@/components/locale-provider";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Bruno Racobaldo — Full Stack Developer",
  description:
    "Portfolio — Bruno Racobaldo: full-stack development with React, Next.js, TypeScript, and Node.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${display.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Safari iOS auto-links phone numbers/addresses and breaks React hydration */}
        <meta
          name="format-detection"
          content="telephone=no, date=no, email=no, address=no"
        />
      </head>
      <body
        className="min-h-full bg-background text-foreground"
        suppressHydrationWarning
      >
        <MotionProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
