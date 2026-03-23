import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "XDeals Control - Painel Financeiro",
  description: "Sistema de gestão financeira, afiliados e controlo de comissões. Painel profissional para gestão de equipas e projetos.",
  keywords: ["XDeals", "Financeiro", "Afiliados", "Comissões", "Dashboard", "Gestão"],
  authors: [{ name: "XDeals Team" }],
  icons: {
    icon: "/logo-xdeals.png",
  },
  openGraph: {
    title: "XDeals Control",
    description: "Painel financeiro + gestão de afiliados + controlo de comissões",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "XDeals Control",
    description: "Painel financeiro + gestão de afiliados + controlo de comissões",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <QueryProvider>
            {children}
            <Toaster position="top-right" richColors />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
