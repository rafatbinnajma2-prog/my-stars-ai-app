import type { Metadata } from 'next';
import { Literata, PT_Sans } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'واحتي الرقمية | مطور ومصمم مواقع',
  description: 'موقعي الشخصي لعرض أعمالي وخدماتي في مجال تطوير وتصميم المواقع.',
};

const literata = Literata({
  subsets: ['latin'],
  variable: '--font-literata',
  display: 'swap',
});

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
  display: 'swap',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cn(literata.variable, ptSans.variable)}>
      <body className={cn("font-body bg-background text-foreground antialiased min-h-screen flex flex-col")}>
        <Header />
        <main className="flex-grow">
            {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
