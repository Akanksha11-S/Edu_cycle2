import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Header } from '@/components/layout/header';
import { WishlistProvider } from '@/context/wishlist-context';
import Link from 'next/link';
import { AuthProvider } from '@/context/auth-context';
import { ProductProvider } from '@/context/product-context';
import { CartProvider } from '@/context/cart-context';

export const metadata: Metadata = {
  title: 'EduCycle',
  description: 'A student marketplace for buying and selling used goods.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <ProductProvider>
            <WishlistProvider>
              <CartProvider>
                <div className="flex flex-col min-h-screen">
                  <Header />
                  <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {children}
                  </main>
                  <footer className="bg-secondary text-secondary-foreground py-6">
                    <div className="container mx-auto text-center text-sm">
                      <div className="flex justify-center gap-4 mb-2">
                        <Link href="/faq" className="hover:underline">FAQs</Link>
                        <Link href="/safety" className="hover:underline">Safety Measures</Link>
                      </div>
                      <p>&copy; {new Date().getFullYear()} EduCycle. All rights reserved.</p>
                    </div>
                  </footer>
                </div>
                <Toaster />
              </CartProvider>
            </WishlistProvider>
          </ProductProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
