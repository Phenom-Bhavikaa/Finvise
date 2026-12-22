import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { FinviseProvider } from "@/components/FinviseProvider";
import { Header } from "@/components/Header";
import { OceanBackdrop } from "@/components/OceanBackdrop";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Finvise — Ocean Money Tracker",
  description:
    "A calm personal money tracker that feels like looking into a quiet ocean.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col font-sans text-foam">
        <FinviseProvider>
          <OceanBackdrop />
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-3 pb-16 sm:px-6 sm:pt-5">
            {children}
          </main>
        </FinviseProvider>
      </body>
    </html>
  );
}
