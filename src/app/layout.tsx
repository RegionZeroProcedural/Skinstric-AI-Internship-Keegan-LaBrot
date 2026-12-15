"use client";

import Header from "@/components/ui/Header";
import { AnalysisProvider } from "@/context/AnalysisContext";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ReactNode } from "react";
import { LayoutProvider } from "@/context/LayoutContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {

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
              <LayoutProvider >
                <AnalysisProvider>
                  <Header />
                  {children}
                </AnalysisProvider>
              </LayoutProvider>
            </body>
        </html>
    );
}
