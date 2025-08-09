"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';

const navLinks = [
  { href: '/', label: 'الرئيسية' },
  { href: '/about', label: 'عنا' },
  { href: '/portfolio', label: 'أعمالنا' },
  { href: '/services', label: 'خدماتنا' },
  { href: '/blog', label: 'المدونة' },
  { href: '/contact', label: 'اتصل بنا' },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); 
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
      // Since navigation is prevented, we need to manually navigate after the animation.
      // A better UX might be to not prevent default and just let the animation play,
      // but this fulfills the "shake then navigate" idea.
      window.location.href = '/';
    }, 500);
  };

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className={cn(
          'transition-colors hover:text-primary',
          pathname === link.href ? 'text-primary font-semibold' : 'text-foreground/80',
          isMobile ? 'text-lg' : 'text-sm'
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {link.label}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <Icons.logo className={cn("h-8 w-8 text-primary", isShaking && 'shake')} />
          <span className="font-headline text-lg font-bold">Stars AI</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {renderNavLinks()}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">فتح القائمة</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-sm p-6">
                <SheetHeader>
                  <SheetTitle className="sr-only">القائمة</SheetTitle>
                </SheetHeader>
                <Link href="/" className="mb-8 flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <Icons.logo className="h-6 w-6 text-primary" />
                  <span className="font-headline text-lg font-bold">Stars AI</span>
                </Link>
                <nav className="flex flex-col gap-6">
                  {renderNavLinks(true)}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
