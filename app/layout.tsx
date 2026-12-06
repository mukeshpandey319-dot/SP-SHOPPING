import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SP-SHOPPING | Bharat Ka Marketplace",
  description: "India's multi-seller shopping marketplace",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
