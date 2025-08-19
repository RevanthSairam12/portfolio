import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Revanth's Portfolio",
  description: 'Software Engineer & Data Scientist Portfolio',
  metadataBase: new URL('https://zanjeel-portfolio.netlify.app'),
  openGraph: {
    title: "Revanth Tariq | Portfolio",
    description: "Full Stack Developer & Designer specializing in creating innovative web experiences with modern technologies.",
    url: "https://zanjeel-portfolio.netlify.app",
    siteName: "Revanth Tariq Portfolio",
    images: [
      {
        url: "/proj-portfolio1.jpeg",
        width: 1200,
        height: 630,
        alt: "Revanth Tariq Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Revanth Tariq | Portfolio",
    description: "Software Developer specializing in creating innovative web experiences with modern technologies.",
    creator: "@zanjeeltariq",
    images: ["/proj-portfolio1.jpeg"],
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
