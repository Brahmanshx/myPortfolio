import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brahmansh Rathore — Software Developer",
  description: "Backend and full-stack developer portfolio focused on scalable applications, cloud computing and system design.",
  openGraph: {
    title: "Brahmansh Rathore — Software Developer",
    description: "Backend and full-stack developer portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {`try{const theme=localStorage.getItem("theme")||"dark";document.documentElement.classList.toggle("light",theme==="light");document.documentElement.style.colorScheme=theme}catch{document.documentElement.style.colorScheme="dark"}`}
        </Script>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
