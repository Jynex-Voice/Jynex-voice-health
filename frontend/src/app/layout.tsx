import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "JYNEX | AI-Powered Voice Virtual Clinic",
  description: "Your Health, Your Voice, Your AI Companion.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#F8F9FF] text-[#18213A] antialiased`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}