'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface NavItem {
  label: string;
  href: string;
}
interface CtaButton {
  label: string;
  href: string;
  variant?: string;
}

interface NavbarStickyProps {
  logo: string;
  navItems: NavItem[];
  ctaButtons?: CtaButton[];
}

export default function NavbarSticky({
  logo = 'TaskFlow',
  navItems = [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  ctaButtons = [
    { label: 'Login', href: '/login', variant: 'ghost' },
    { label: 'Start Free Trial', href: '/signup', variant: 'primary' },
  ],
}: NavbarStickyProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-foreground">
          {logo}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          {ctaButtons &&
            ctaButtons.map((cta) =>
              cta.variant === 'ghost' ? (
                <Button asChild variant="ghost" key={cta.label}>
                  <Link href={cta.href}>{cta.label}</Link>
                </Button>
              ) : (
                <Button asChild variant="default" key={cta.label}>
                  <Link href={cta.href}>{cta.label}</Link>
                </Button>
              )
            )}
        </nav>
        <button
          className="p-2 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {mobileOpen && (
        <div className="border-t bg-background md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {ctaButtons &&
              ctaButtons.map((cta) =>
                cta.variant === 'ghost' ? (
                  <Button className="w-full" variant="ghost" asChild key={cta.label}>
                    <Link href={cta.href}>{cta.label}</Link>
                  </Button>
                ) : (
                  <Button className="w-full" variant="default" asChild key={cta.label}>
                    <Link href={cta.href}>{cta.label}</Link>
                  </Button>
                )
              )}
          </nav>
        </div>
      )}
    </header>
  );
}
