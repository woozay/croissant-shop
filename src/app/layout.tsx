import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";
import { Provider as JotaiProvider } from "jotai";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "La Boulangerie — Artisan Croissants",
  description: "Freshly baked artisan croissants, made with love.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${geist.className} min-h-full flex flex-col`}>
        <JotaiProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Toaster richColors position="top-right" />
        </JotaiProvider>
      </body>
    </html>
  );
}
