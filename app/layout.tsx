import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "./providers";
import { Footer } from "@/components/layout/Footer";
import { BuyMeACoffee } from "@/components/layout/BuyMeACoffee";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "PrimeStack — Male Optimization Hub",
    template: "%s | PrimeStack",
  },
  description:
    "150+ free tools & calculators for fitness, looksmaxxing, finance, self-improvement and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
          <Footer />
          <BuyMeACoffee />
        </ThemeProvider>
      </body>
    </html>
  );
}
