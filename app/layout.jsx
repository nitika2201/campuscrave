import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "CUCMS | Chandigarh University Cafeteria",
  description: "Order, pay, and pick up your food easily at CUCMS 🍔",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-red-600 via-blue-700  text-white shadow-lg">
        {/* 🔝 Navbar */}
        <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/60 shadow-sm border-b border-orange-200 flex justify-between items-center px-8 py-4">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="CU Logo"
              className="h-10 w-10"
            />
            <span className="text-2xl font-extrabold text-white">
              CUCMS
            </span>
          </Link>

          <div className="flex gap-6 text-lg font-medium">
            <Link href="/" className="hover:text-orange-700 transition-colors">Home</Link>
            <Link href="/menu" className="hover:text-orange-700 transition-colors">Menu</Link>
            <Link href="/cart" className="hover:text-orange-700 transition-colors">Cart</Link>
            <Link href="/token" className="hover:text-orange-700 transition-colors">Token</Link>
          </div>
        </nav>

        {/* 🌈 Page Content */}
        <main className="p-6 sm:p-10">{children}</main>

        {/* 🔻 Footer */}
        <footer className="text-center text-sm text-gray-600 py-6 mt-10 border-t border-orange-200 bg-white/60 backdrop-blur-sm">
          Chandigarh University Cafeteria Management System © {new Date().getFullYear()}. All rights reserved.

        </footer>
      </body>
    </html>
  );
}
