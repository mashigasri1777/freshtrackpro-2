import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FreshTrack Pro — Inventory & Expiry Management',
  description: 'Secure inventory management system for convenience stores. Track products, monitor expiry dates, and receive real-time alerts to prevent losses.',
  keywords: 'inventory management, expiry tracking, store management, product alerts',
  robots: 'noindex, nofollow',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
