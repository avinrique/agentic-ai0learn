import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Workshop Visualiser",
  description: "Explore Foundations, API Basics, and Agents in an interactive AI workshop.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-navy-900 text-foreground min-h-screen">
        {children}
      </body>
    </html>
  );
}
