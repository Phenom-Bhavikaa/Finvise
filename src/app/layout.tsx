import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  variable: "--font-press-start",
  weight: "400",
});

const vt323 = VT323({
  subsets: ["latin"],
  variable: "--font-vt323",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Finvise — Arcade Wallet",
  description: "A personal finance tracker styled like a 16-bit arcade game.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-[#0f0a1f] text-[#fff3ce]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
