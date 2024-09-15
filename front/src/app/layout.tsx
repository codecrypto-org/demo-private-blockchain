'use client'
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { useState } from "react";
const inter = Inter({ subsets: ["latin"] });
import { ethers } from "ethers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WrapperAcountProvider } from "@/components/context";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const account = {
    wallet: null,
  };
  return (
    <WrapperAcountProvider>
      <html lang="en">
        <body className={`${inter.className} bg-gradient-to-br from-brandGreen to-brandBlue min-h-screen flex flex-col items-center justify-center`}>
        <div className="flex flex-col w-full max-w-2xl min-h-screen flex-grow"> {/* Restrict overall width */}
            <div className="mb-5 mt-12"> {/* Adjusted margin for the header */}
              <Header />
            </div>

            {/* Main Card */}
            <main className="bg-white rounded-xl shadow-lg w-full p-8 flex flex-col min-h-[600px]">
              {children}
            </main>
            {/* <main className="bg-white rounded-3xl shadow-lg w-full p-8 flex flex-col min-h-[600px]">
              <div className="flex-grow w-full">
               {children}
              </div>
            </main> */}
          </div>
        </body>
      </html>
    </WrapperAcountProvider>
  );
}
