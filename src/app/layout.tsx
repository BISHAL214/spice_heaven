import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Spice Haven | Authentic Indian Flavors",
  description: "Authentic Indian Flavors, Crafted Fresh Every Day. Experience the best Indian cuisine with our modern dining experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased dark",
        inter.variable,
        playfair.variable
      )}
    >
      <body className="min-h-full flex flex-col font-sans bg-zinc-950 text-zinc-50 overflow-x-hidden selection:bg-orange-500/30 selection:text-orange-200">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
