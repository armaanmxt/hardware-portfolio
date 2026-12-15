import type { Metadata } from "next";
import "./prototype.css";

const title = 'Armaan Mathur';
const description = 'Nanotechnology Engineering at Waterloo. Selected work and experience.';
export const metadata: Metadata = {
  metadataBase: new URL('https://armaanmathur.com'),
  title,
  description,
  openGraph: {
    title, description, url: '/', siteName: 'armaanmathur.com', type: 'website',
    images: [{ url: '/social-preview-v2.png', width: 1200, height: 630, alt: 'Armaan Mathur - armaanmathur.com' }],
  },
  twitter: {
    card: 'summary_large_image', title, description,
    images: ['/social-preview-v2.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg?v=3', type: 'image/svg+xml' },
      { url: '/favicon-32.png?v=3', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-96.png?v=3', type: 'image/png', sizes: '96x96' },
    ],
    shortcut: '/favicon.ico?v=3',
    apple: '/apple-touch-icon.png?v=3',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head><script dangerouslySetInnerHTML={{__html: `history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);`}}/></head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

