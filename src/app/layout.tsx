import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SEO Checker by Spinah — Free Website SEO Analysis Tool',
  description:
    "Analyze your website's SEO performance with Spinah's free SEO checker. Get detailed reports on meta data, page quality, link structure, server configuration, and actionable recommendations.",
  keywords: 'SEO checker, SEO analysis, website analyzer, free SEO tool, Spinah, site audit',
  openGraph: {
    title: 'SEO Checker by Spinah — Free Website SEO Analysis Tool',
    description: "Get a comprehensive SEO audit with actionable insights. Powered by Spinah.",
    url: 'https://spinah.com/',
    siteName: 'Spinah SEO Checker',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO Checker by Spinah',
    description: "Free comprehensive SEO analysis for any website. Powered by Spinah.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
      </head>
      <body className="bg-navy-950 text-gray-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
