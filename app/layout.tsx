import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Gianna's Bracelets | Handmade Beaded Bracelets",
  description: "Beautiful handmade beaded bracelets by Gianna. Personalized name bracelets, colorful designs, and magical charms. Shop now!",
  keywords: "handmade bracelets, beaded bracelets, personalized bracelets, kids jewelry, custom bracelets",
  authors: [{ name: "Gianna" }],
  openGraph: {
    title: "Gianna's Bracelets",
    description: "Beautiful handmade beaded bracelets by Gianna",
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
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
