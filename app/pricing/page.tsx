import Link from 'next/link';
import { Button } from '@/components/ui/button';
import HeroAurora from '@/components/HeroAurora';
import PricingTable from '@/components/PricingTable';
import CTAVortex from '@/components/CTAVortex';

export default function PricingPage() {
  const tiers = [
    {
      name: 'Starter',
      description: 'Perfect for small teams and side projects',
      monthlyPrice: 0,
      annualPrice: 0,
      priceLabel: 'Free forever',
      highlighted: false,
      cta: { label: 'Get Started Free', href: '/signup?plan=starter' },
      features: [
        { text: 'Up to 5 team members', included: true },
        { text: '3 active projects', included: true },
        { text: 'Basic Kanban boards', included: true },
        { text: 'GitHub integration', included: true },
        { text: '7-day activity history', included: true },
        { text: 'Community support', included: true },
        { text: 'AI automation', included: false },
        { text: 'Advanced analytics', included: false },
        { text: 'Custom fields', included: false },
        { text: 'Priority support', included: false },
      ],
    },
    {
      name: 'Pro',
      description: 'For growing teams that need more power',
      monthlyPrice: 12,
      annualPrice: 10,
      priceLabel: 'per user/month',
      highlighted: true,
      badge: 'Most Popular',
      cta: { label: 'Start Free Trial', href: '/signup?plan=pro' },
      features: [
        { text: 'Unlimited team members', included: true },
        { text: 'Unlimited projects', included: true },
        { text: 'Advanced Kanban with swimlanes', included: true },
        { text: 'All integrations', included: true },
        { text: 'Unlimited activity history', included: true },
        { text: 'Email & chat support', included: true },
        { text: 'AI automation (100/month)', included: true },
        { text: 'Advanced analytics', included: true },
        { text: 'Custom fields', included: true },
        { text: 'Priority support', included: false },
      ],
    },
    {
      name: 'Enterprise',
      description: 'For large organizations with custom needs',
      monthlyPrice: null,
      annualPrice: null,
      priceLabel: 'Custom pricing',
      highlighted: false,
      cta: { label: 'Contact Sales', href: '/contact?type=enterprise' },
      features: [
        { text: 'Everything in Pro', included: true },
        { text: 'SSO with SAML/OIDC', included: true },
        { text: 'Advanced security controls', included: true },
        { text: 'Audit logs & compliance', included: true },
        { text: 'Unlimited AI automation', included: true },
        { text: 'Custom integrations', included: true },
        { text: 'Dedicated success manager', included: true },
        { text: '24/7 phone support', included: true },
        { text: 'Custom SLA', included: true },
        { text: 'On-premise deployment', included: true },
      ],
    },
  ];

  const faqs = [
    {
      question: 'Can I try TaskFlow before committing?',
      answer:
        'Absolutely! All paid plans come with a 14-day free trial. No credit card required to start.',
    },
    {
      question: 'What happens when my trial ends?',
      answer:
        'You will be prompted to choose a plan. If you do not upgrade, your account switches to the free Starter plan.',
    },
    {
      question: 'Can I change plans later?',
      answer:
        'Yes! You can upgrade, downgrade, or cancel at any time. When you upgrade, you will be prorated for the remainder of your billing cycle.',
    },
    {
      question: 'Do you offer discounts for startups or nonprofits?',
      answer:
        'Yes! We offer 50% off for verified startups (under $5M funding) and nonprofits. Contact our sales team to apply.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards and can arrange invoicing for Enterprise customers. All payments are processed securely through Stripe.',
    },
    {
      question: 'Is my data secure?',
      answer:
        'Security is our top priority. We are SOC 2 Type II certified, use encryption at rest and in transit, and never sell your data.',
    },
  ];

  return (
    <main className="bg-background text-foreground">
      <HeroAurora
        title="Simple, Transparent Pricing"
        subtitle="Start free, upgrade when you're ready. No hidden fees, no surprises."
        ctaLabel="Start Free Trial"
        ctaHref="/signup"
      />

      <PricingTable tiers={tiers} faqs={faqs} />

      <CTAVortex
        title="Still Have Questions?"
        subtitle="Our team is here to help you find the perfect plan for your needs."
        ctaLabel="Talk to Sales"
        ctaHref="/contact"
      />

      <section className="pb-24 text-center">
        <Button asChild variant="secondary">
          <Link href="/docs">View Documentation</Link>
        </Button>
      </section>
    </main>
  );
}
