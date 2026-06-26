import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Montserrat } from "next/font/google";
import { cn } from "@/lib/utils";
import { BridgeProvider } from "@/components/bridge-provider";
import { Toaster } from "@/components/ui/sonner";

const montserrat = Montserrat({
  subsets: ["cyrillic", "latin"],
  variable: "--font-sans",
});

const appName = "Летний слёт «Сола Скриптура»";

export const metadata: Metadata = {
  title: appName,
  description:
    "Летний слёт библейских христиан «Сола Скриптура» — время единения с природой, духовного роста и братского общения. 6–12 июля 2026, ст-ца Даховская, Майкоп.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={cn("font-sans", montserrat.variable)}>
      <body className="antialiased min-h-screen bg-background text-foreground flex flex-col">
        <BridgeProvider />
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-14 flex items-center">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-foreground"
            >
              {appName}
            </Link>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border/40">
          <div className="container mx-auto px-4 py-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} {appName}
          </div>
        </footer>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
