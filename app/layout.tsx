import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import "./refresh.css";

const restoreTheme = `
  try {
    if (localStorage.getItem('portfolio-theme') === 'light') {
      document.documentElement.dataset.theme = 'light';
    }
  } catch {}
`;

export const metadata: Metadata = {
  title: "Armaan Mathur — Hardware, robotics & software",
  description: "Nanotechnology Engineering at Waterloo. Hardware, computer architecture, robotics, and software. Selected projects and experience at OPG and UWASIC.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }}/>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

