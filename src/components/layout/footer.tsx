import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { Icons } from '@/components/icons';

export function Footer() {
  return (
    <footer className="border-t bg-secondary/30">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-2">
           <Icons.logo className="h-6 w-6 text-primary" />
          <p className="font-headline text-lg font-bold">Stars AI</p>
        </div>
        <p className="text-center text-sm text-muted-foreground sm:text-left">
          © {new Date().getFullYear()} Stars AI. All Rights Reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link href="#" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
            <Twitter className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
          </Link>
          <Link href="#" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <Github className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
          </Link>
          <Link href="#" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <Linkedin className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
