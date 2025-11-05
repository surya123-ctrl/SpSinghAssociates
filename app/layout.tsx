import type { Metadata } from "next";
import { Geist, Geist_Mono, Ruda } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "./_components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ruda = Ruda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"], // choose what you need
  variable: "--font-ruda",
});

export const metadata: Metadata = {
  title: "S.P. Singh & Associates",
  description: "Advocates & Legal Consultants",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ruda.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
