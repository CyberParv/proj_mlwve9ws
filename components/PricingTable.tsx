'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

interface PricingTableProps {
  title: string;
  subtitle?: string;
  tiers: PricingTier[];
}

export default function PricingTable({
  title = 'Service Packages Built for Performance',
  subtitle = 'Choose a maintenance plan designed for daily drivers, weekend track builds, and full-scope protection.',
  tiers = [
    {
      name: 'Essential Care',
      price: '$149',
      period: 'visit',
      description: 'Routine maintenance for peak reliability.',
      features: ['Multi-point inspection', 'Synthetic oil service', 'Brake and tire assessment', 'Fluid top-off'],
      ctaLabel: 'Book Essential',
      ctaHref: '#contact',
    },
    {
      name: 'Performance Plus',
      price: '$299',
      period: 'visit',
      description: 'Advanced diagnostics and performance tuning.',
      features: [
        'All Essential Care services',
        'Battery + electrical diagnostics',
        'Performance ECU scan',
        'Alignment check',
      ],
      ctaLabel: 'Book Performance',
      ctaHref: '#contact',
      highlighted: true,
    },
    {
      name: 'Track Ready',
      price: '$499',
      period: 'visit',
      description: 'Complete prep for high-output builds.',
      features: ['Full performance inspection', 'Suspension calibration', 'Brake fluid flush', 'Track-day safety check'],
      ctaLabel: 'Book Track Ready',
      ctaHref: '#contact',
    },
  ],
}: PricingTableProps) {
  return (
    <section className="bg-muted/50 py-20 md:py-28" id="services">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {tiers.map(function (tier, i) {
            return (
              <Card
                key={i}
                className={'relative flex flex-col ' + (tier.highlighted ? 'border-primary ring-2 ring-primary scale-105' : 'border')}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge>Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">/{tier.period}</span>}
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map(function (feature, j) {
                      return (
                        <li key={j} className="flex items-start gap-2 text-sm">
                          <span className="mt-0.5 text-primary">&#10003;</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant={tier.highlighted ? 'default' : 'outline'} asChild>
                    <a href={tier.ctaHref}>{tier.ctaLabel}</a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
