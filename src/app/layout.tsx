/* GADOORY Turnkey Store Engine | License Serial: GDR-WM-A17-0876A8B4AFFC | Unauthorized redistribution prohibited */
import type { Metadata } from 'next';
import './globals.css';
import { getStoreConfig } from '@/lib/data-engine';

export async function generateMetadata(): Promise<Metadata> {
  const config = await getStoreConfig();
  return {
    title: `${config.brand.name} | ${config.brand.slogan}`,
    description: config.brand.heroSubtitle,
    icons: config.brand.logoUrl
      ? {
          icon: config.brand.logoUrl,
          apple: config.brand.logoUrl,
        }
      : undefined,
    other: {
      'gadoory-license': 'GDR-WM-A17-0876A8B4AFFC',
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
