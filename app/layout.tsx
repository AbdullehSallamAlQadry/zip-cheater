import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zip Cheater",
  description: "a website that help generate a zip path",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" >
      <body className="w-full h-full flex flex-col bg-gray-100">
        {children}
      </body>
    </html>
  );
}
