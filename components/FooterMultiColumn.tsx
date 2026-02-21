import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

interface SocialLink {
  label: string;
  href: string;
}

interface NewsletterConfig {
  title: string;
  description: string;
  placeholder: string;
  buttonLabel: string;
}

interface FooterMultiColumnProps {
  brand: string;
  description: string;
  columns: FooterColumn[];
  socialLinks?: SocialLink[];
  newsletter?: NewsletterConfig;
  copyright?: string;
}

export default function FooterMultiColumn({
  brand = 'TaskFlow',
  description = 'TaskFlow is the modern project management platform built for high-velocity engineering teams.',
  columns = [],
  socialLinks,
  newsletter,
  copyright,
}: FooterMultiColumnProps) {
  return (
    <footer className="bg-foreground text-background" id="footer">
      <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold">{brand}</h3>
            <p className="mt-3 text-sm text-background/70">{description}</p>
            {newsletter && (
              <form className="mt-5 flex flex-col gap-2">
                <label htmlFor="newsletter-email" className="text-xs font-medium">
                  {newsletter.title}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder={newsletter.placeholder}
                  className="rounded-md border border-background/30 px-3 py-2 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="mt-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80"
                >
                  {newsletter.buttonLabel}
                </button>
                <p className="mt-1 text-xs text-background/70">{newsletter.description}</p>
              </form>
            )}
            {socialLinks && (
              <div className="mt-6 flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-background/70 hover:text-background"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          {columns.map(function (col) {
            return (
              <div key={col.title}>
                <h4 className="text-sm font-semibold uppercase tracking-wider">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map(function (link) {
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-background/70 transition-colors hover:text-background"
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        <Separator className="my-8 bg-background/20" />
        <p className="text-center text-sm text-background/50">
          {copyright || '© ' + new Date().getFullYear() + ' ' + brand + '. All rights reserved.'}
        </p>
      </div>
    </footer>
  );
}
