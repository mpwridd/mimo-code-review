import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Code Assistant - Powered by Mimo V2.5 Pro",
  description:
    "AI-powered code review, generation, and explanation tool using Mimo V2.5 Pro",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-dark-900 text-dark-200 antialiased">
        {children}
      </body>
    </html>
  );
}
