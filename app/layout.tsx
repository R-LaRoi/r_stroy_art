import type { Metadata } from "next";
import { Boldonse } from "next/font/google";
import "./globals.css";

const boldonse = Boldonse({
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Rachel Stroy",
  description: "Rachel Stroy Archive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${boldonse.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}