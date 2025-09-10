import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Revanth's Portfolio",
  description: 'Software Engineer & Data Scientist Portfolio',
  metadataBase: new URL('https://revanthg-portfolio.vercel.app/'),
  openGraph: {
    title: "Revanth Gudimetla | Portfolio",
    description: "Full Stack Developer & Designer specializing in creating innovative web experiences with modern technologies.",
    url: "https://revanthg-portfolio.vercel.app/",
    siteName: "Revanth Gudimetla Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Revanth Gudimetla | Portfolio",
    description: "Software Developer specializing in creating innovative web experiences with modern technologies.",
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
