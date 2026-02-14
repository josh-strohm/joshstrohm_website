import type { Metadata } from "next";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Josh Strohm | AI & Automation Specialist",
  description: "Entrepreneur, AI Specialist, and Automation Expert helping businesses transform with cutting-edge technology.",
  keywords: ["AI", "Automation", "Entrepreneur", "Software Development", "Consulting"],
  openGraph: {
    title: "Josh Strohm | AI & Automation Specialist",
    description: "Entrepreneur, AI Specialist, and Automation Expert helping businesses transform with cutting-edge technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="icon" href="/joshstrohm_logo.jpeg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/joshstrohm_logo.jpeg" />
      </head>
      <body className="antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
