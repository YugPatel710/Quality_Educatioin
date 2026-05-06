import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SDG 4 AI Learning Gap Assistant",
  description:
    "AI-powered assistant to identify learning gaps and support Quality Education (SDG 4)."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-soft-bg text-slate-50`}>
        {children}
      </body>
    </html>
  );
}

