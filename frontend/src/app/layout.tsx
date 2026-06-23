import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers"; 

export const metadata: Metadata = {
  title: "LuxeEstate AI | Premium Real Estate",
  description: "Discover your next masterpiece with our AI-powered real estate concierge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container">
        <Providers> 
          {/* We removed the Navbar from here! */}
          {children}
        </Providers>
      </body>
    </html>
  );
}