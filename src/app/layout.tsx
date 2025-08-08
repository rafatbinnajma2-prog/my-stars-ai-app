import type { Metadata } from 'next';
import { Literata, PT_Sans } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: 'Stars AI | تصميم المواقع، الألعاب، والمتاجر الإلكترونية بالذكاء الاصطناعي',
  description: 'نستخدم أقوى وأحدث محركات الذكاء الاصطناعي لتصميم وتطوير مواقع ويب، ألعاب، ومتاجر إلكترونية مبتكرة.',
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
    <html lang="ar" dir="rtl" className={cn(literata.variable, ptSans.variable)} suppressHydrationWarning>
      <body className={cn("font-body bg-background text-foreground antialiased min-h-screen flex flex-col")}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-grow">
              {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
