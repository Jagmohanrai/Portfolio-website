import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jagmohan Rai — Modernmonk",
  description:
    "Jagmohan Rai is a software developer and content creator building useful products and sharing what he learns as Modernmonk.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
