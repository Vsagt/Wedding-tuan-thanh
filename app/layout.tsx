import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Great_Vibes } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import MainLayout from "../components/MainLayout";
import { MusicProvider } from "../context/MusicContext";
import MusicToggle from "../components/ui/MusicToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
});

const carattereFont = localFont({
  src: "../public/fonts/Carattere-Regular.ttf",
  variable: "--font-carattere",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "A beautiful wedding invitation",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <MusicProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${greatVibes.variable} ${carattereFont.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <MainLayout>{children}</MainLayout>
          <MusicToggle />
        </body>
      </html>
    </MusicProvider>
  );
}
