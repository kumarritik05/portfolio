"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Download, Code } from 'lucide-react';
import { profile } from '@/lib/data';

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline text-foreground hover:text-primary transition-colors">
            <Code className="h-6 w-6 text-primary" />
            <span>Ritik's Agilefolio</span>
          </Link>
          <nav className="flex items-center gap-4">
            <a href={profile.resumeUrl} download="Ritik_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button>
                <Download className="mr-2 h-4 w-4" />
                Resume
              </Button>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}