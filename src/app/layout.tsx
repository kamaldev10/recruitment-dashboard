import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inovtek Cipta Digital — Recruitment Dashboard",
  description: "Inovtek Cipta Digital recruitment management platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
