import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import NavbarSticky from '@/components/NavbarSticky';
import FooterMultiColumn from '@/components/FooterMultiColumn';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TaskFlow - Intelligent Project Management for Dev Teams',
  description:
    'Ship products faster with TaskFlow. AI-powered project management with Kanban boards, GitHub integration, real-time collaboration, and advanced analytics.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const ctaButtons = [
    { label: 'Login', href: '/login', variant: 'ghost' },
    { label: 'Start Free Trial', href: '/signup', variant: 'primary' },
  ];

  const footerColumns = [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Integrations', href: '/features' },
        { label: 'Security', href: '/features' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' },
        { label: 'Press', href: '/about' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Docs', href: '/docs' },
        { label: 'Help Center', href: '/docs' },
        { label: 'Status', href: '/status' },
        { label: 'Changelog', href: '/changelog' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
        { label: 'Security', href: '/security' },
        { label: 'DPA', href: '/dpa' },
      ],
    },
  ];

  const socialLinks = [
    { label: 'Twitter', href: 'https://twitter.com/taskflow' },
    { label: 'GitHub', href: 'https://github.com/taskflow' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/taskflow' },
  ];

  return (
    <html lang="en" className={inter.className}>
      <body className="bg-background text-foreground">
        <NavbarSticky logo="TaskFlow" navItems={navItems} ctaButtons={ctaButtons} />
        {children}
        <FooterMultiColumn
          brand="TaskFlow"
          description="TaskFlow is the modern project management platform built for high-velocity engineering teams."
          columns={footerColumns}
          socialLinks={socialLinks}
          newsletter={{
            title: 'Stay in the loop',
            description: 'Get product updates, feature drops, and productivity tips.',
            placeholder: 'you@company.com',
            buttonLabel: 'Subscribe',
          }}
          copyright="© 2024 TaskFlow. All rights reserved."
        />
      </body>
    </html>
  );
}
