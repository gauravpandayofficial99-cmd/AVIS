import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AVIS Construction | Building Nepal's Future with Excellence",
  description:
    "AVIS Construction - Nepal's premier construction company delivering innovative engineering, architecture, infrastructure solutions with uncompromising quality. Based in Koteshwor, Kathmandu.",
  keywords: [
    "AVIS Construction",
    "Nepal construction",
    "Kathmandu construction company",
    "civil engineering Nepal",
    "residential construction",
    "commercial buildings Nepal",
    "infrastructure development",
    "architecture Nepal",
    "project management",
  ],
  authors: [{ name: "AVIS Construction" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "AVIS Construction | Building Nepal's Future with Excellence",
    description:
      "Delivering innovative construction, engineering, architecture, and infrastructure solutions with uncompromising quality and trust.",
    url: "https://avisconstruction.com.np",
    siteName: "AVIS Construction",
    type: "website",
    locale: "en_NP",
  },
  twitter: {
    card: "summary_large_image",
    title: "AVIS Construction | Building Nepal's Future",
    description:
      "Delivering innovative construction, engineering, and infrastructure solutions in Nepal.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}