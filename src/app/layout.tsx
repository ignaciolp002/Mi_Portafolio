import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { CustomCursor } from "@/components/ui/CustomCursor";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Boris Lucuy | Software Developer & QA Engineer",
  description:
    "Portafolio profesional de Boris Ignacio Lucuy Peralta. Desarrollo Web Full-Stack (Next.js, React, TypeScript, Supabase) y QA / DevSecOps (Pruebas funcionales web y móviles, Docker, WildFly).",
  keywords: [
    "Boris Lucuy",
    "Software Developer",
    "QA Engineer",
    "Full-Stack",
    "Next.js",
    "React",
    "Flutter",
    "Supabase",
    "Docker",
    "WildFly",
    "DevSecOps",
    "Bolivia",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-canvas text-text-primary antialiased"
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
