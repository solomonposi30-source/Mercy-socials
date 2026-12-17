
import "./globals.css";

export const metadata = {
  title: "Mercy Socials",
  description: "Connect, share and discover creators."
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
