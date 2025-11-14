import 'mapbox-gl/dist/mapbox-gl.css';
import type { Metadata } from 'next';
import { Roboto_Flex as Roboto } from 'next/font/google';
import './globals.css';

export const metadata: Metadata = {
  title: 'LGDN Challenge',
  description: 'LGDN Challenge Application',
};

const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto'
});
export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Content-Security-Policy" content="upgrade-insecure-requests" />
      </head>
      <body className={`${roboto.variable}`}>
        <div className="m-0 p-0 h-full">{children}</div>
      </body>
    </html>
  );
}
