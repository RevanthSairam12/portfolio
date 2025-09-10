import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Revanth's Portfolio",
  description: 'Web Development, UI/UX Design, and AI',
  metadataBase: new URL('https://revanthg-portfolio.vercel.app/'),
  openGraph: {
    title: "Revanth Gudimetla | Portfolio",
    description: "expertise in Web Development, UI/UX Design, and AI. Passionate about building scalable solutions, crafting intuitive user experiences, and developing impactful technology that drives innovation",
    url: "https://revanthg-portfolio.vercel.app/",
    siteName: "Revanth Gudimetla Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    title: "Revanth Gudimetla | Portfolio",
    creator: "@revanth_1289",
  },
  icons: {
    icon: '/revanth.png',
    shortcut: '/revanth.png',
    apple: '/revanth.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/revanth.svg" sizes="any" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
