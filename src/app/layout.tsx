import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// Only these weights: light 300, regular 400, medium 500, bold 700, black 900.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Tevico v2 — Wireframes",
  description: "Low-fidelity agentic UI for Tevico",
  robots: { index: false, follow: false },
  verification: { google: "1zy-39oXX_e51WejDLIzGFT4Qkxyvgp3kBQC0ai3UEo" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
