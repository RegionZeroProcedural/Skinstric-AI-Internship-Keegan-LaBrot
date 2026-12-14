import Header from "@/components/ui/Header";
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
  title: "Sophisticated Skincare | Skinstric",
  description: "Skinstric developed an A.I. that creates a highly-personalised routine tailored to what your skin needs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <head>
                <link
                  href="https://db.onlinewebfonts.com/c/0ab46e1b2f236c9fad58c1e34cdecdf1?family=Roobert+TRIAL"
                  rel="stylesheet"
                />
                <link 
                  href="https://db.onlinewebfonts.com/c/46c92bea1334e1dbe241565444d9e006?family=Roobert+TRIAL+Light" 
                  rel="stylesheet"
                />
            </head>

            <body>
              <Header />
              {children}
            </body>
        </html>
    );
}
