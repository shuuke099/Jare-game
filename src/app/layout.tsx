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
  title: "Jare-Oday",
  description:
    "Ciyaar istiraatiijiyeed Soomaaliyeed oo ku dhisan isku xariijinta 3 dhagax.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="so">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh flex flex-col`}
      >
        {/* Header */}
        <header className="w-full border-b border-white/10 bg-black/30 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="/" className="font-bold tracking-wide">Jare-Oday</a>
            <nav className="flex items-center gap-5 text-sm">
              <a href="/" className="hover:underline">Ciyaar</a>
              <a href="/instructions" className="hover:underline">Sharaxaad</a>
            </nav>
          </div>
        </header>

        {/* Main (centered content) */}
        <main className="flex-1 flex items-center justify-center p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
