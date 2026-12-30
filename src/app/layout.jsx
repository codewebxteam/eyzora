import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '../context/AuthContext';
import { StoreProvider } from '../context/StoreContext';
import { getServerSession } from '../lib/dal';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cinzel',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
});

export const metadata = {
  title: {
    default: 'Eyzora International — Luxury Optical & Prescription Eyewear',
    template: '%s — Eyzora International',
  },
  description:
    'Eyzora International: Prescription eyeglasses, polarized sunglasses, blue-cut computer frames, contact lenses, Cash on Delivery & clinical eye exams.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Eyzora',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: '/icon-192.png',
    apple: '/icon-192.png',
  },
};

export const viewport = {
  themeColor: '#16261E',
};

export default async function RootLayout({ children }) {
  const initialUser = await getServerSession();

  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="bg-[#16261E] text-[#F3EADB] antialiased selection:bg-[#D4AF37]/30 selection:text-[#F3EADB]">
        <AuthProvider initialUser={initialUser}>
          <StoreProvider>{children}</StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
