import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cidadão Penha 360',
  description: 'Portal Oficial Integrado - Prefeitura de Penha',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect fill="%23003882" width="180" height="180"/><text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" font-size="60" font-weight="900" fill="%23F3C300">P</text></svg>',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
