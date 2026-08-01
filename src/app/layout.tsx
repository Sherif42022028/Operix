import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agency OS | Command Center",
  description: "Enterprise multi-tenant SaaS operating system powered by Vanna.ai, LlamaIndex, and CrewAI",
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Operix Agency OS",
        "operatingSystem": "Web",
        "applicationCategory": "BusinessApplication",
        "description": "Enterprise multi-tenant SaaS operating system powered by Vanna.ai, LlamaIndex, and CrewAI for project, CRM, finance, and AI workflow management.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      },
      {
        "@type": "Organization",
        "name": "Operix Systems",
        "url": "https://operix-alpha.vercel.app",
        "logo": "https://operix-alpha.vercel.app/icon.svg"
      }
    ]
  };

  return (
    <html lang="en" dir="ltr" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#09090b] text-zinc-100 min-h-screen antialiased font-sans selection:bg-zinc-800 selection:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
