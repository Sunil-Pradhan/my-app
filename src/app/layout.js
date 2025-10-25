import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/ui/Header';
import Providers from '@/store/Providers';

// Font definition
const interSans = Inter({
  variable: '--font-inter-sans',
  subsets: ['latin'],
});

// Metadata
export const metadata = {
  title: 'Store - CONNECT',
  description:
    'Download 3D garments for CLO, Marvelous Designer, Blender, Unity, and Unreal Engine. Available in FBX and GLTF — ready for design and real-time use.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${interSans.variable} antialiased`}>
        <Header />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
