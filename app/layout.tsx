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
  title: "The Ochre Ash Collective",
  description: "The World's Premium Collection of High Quality Gurkha Pants and Linen Shirts. DM us for your order.",
  keywords: ["Gurkha Pants", "Linen Shirts", "Premium Fashion", "The Ochre Ash Collective"],
  authors: [{ name: "The Ochre Ash Collective", url: "https://ochreashcollective.vercel.app" }],
  creator: "The Ochre Ash Collective",
  publisher: "The Ochre Ash Collective",
  applicationName: "The Ochre Ash Collective",
  metadataBase: new URL("https://ochreashcollective.vercel.app"),
  openGraph: {
    title: "The Ochre Ash Collective",
    description: "The World's Premium Collection of High Quality Gurkha Pants and Linen Shirts. DM us for your order.",
    url: "https://ochreashcollective.vercel.app",
    siteName: "The Ochre Ash Collective",
    images: [
      {
        url: "https://ochreashcollective.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Ochre Ash Collective",
      },
    ],
    locale: "en_US",
    type: "website",
  },


};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
