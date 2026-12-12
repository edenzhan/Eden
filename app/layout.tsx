import type { Metadata } from 'next';
import './globals.css';
import './editorial.css';
import './archive.css';
export const metadata: Metadata = { title: 'Yizhan Zhang — Landscape Portfolio', description: 'Landscape architecture and urban design by Yizhan Zhang (Eden). Explore professional projects, academic work and independent competitions.' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html> }
