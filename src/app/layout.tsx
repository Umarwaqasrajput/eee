import React from "react";
import "./globals.css";

export const metadata = {
  title: "Stylish Project",
  description: "Next.js Stylish Project with cool design",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🌟 Stylish Project 🌟</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Stylish Project | Designed with ❤</footer>
      </body>
    </html>
  );
}
