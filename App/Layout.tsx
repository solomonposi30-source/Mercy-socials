import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mercy Social",
  description: "Connect with the world through short videos.",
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
