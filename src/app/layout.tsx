import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Finvise — Personal Finance",
  description: "A clear view of your money and spending.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-[#faf6f5] text-[#1c1c1c]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
