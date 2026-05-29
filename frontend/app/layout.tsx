import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-fira-code" });



export const metadata: Metadata = {
  title: "CortexDB - Vector Database RAG Engine",
  description: "Modern vector database with semantic search, RAG capabilities, and advanced visualizations",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${firaCode.variable}`}
    >
      <body className="min-h-full flex flex-col bg-background">{children}</body>
    </html>
  );
}
