import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ISBN Book Search",
  description: "Search for book information using ISBN numbers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
