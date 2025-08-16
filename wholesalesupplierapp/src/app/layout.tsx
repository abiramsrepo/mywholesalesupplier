import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MyWholesaleMarket",
  description: "Your one-stop wholesale market",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-gray-800 text-white p-4">
          <nav className="container mx-auto flex justify-between">
            <Link href="/" className="text-xl font-bold">
              MyWholesaleMarket
            </Link>
            <div>
              <Link href="/" className="px-4">
                Home
              </Link>
              <Link href="/directory" className="px-4">
                Directory
              </Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-800 text-white p-4 text-center">
          © 2024 MyWholesaleMarket.com
        </footer>
      </body>
    </html>
  );
}
