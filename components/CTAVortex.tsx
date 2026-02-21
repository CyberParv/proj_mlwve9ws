'use client';
import { Vortex } from '@/components/ui/backgrounds/vortex';
import { Button } from '@/components/ui/button';

interface CTAVortexProps {
  title: string;
  subtitle?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export default function CTAVortex({
  title = 'Ready for Your Next Performance Upgrade?',
  subtitle = 'Secure a consultation with our performance advisors and build a custom plan.',
  ctaLabel = 'Start Consultation',
  ctaHref = '#contact',
  secondaryCtaLabel = 'Explore Financing',
  secondaryCtaHref = '#financing-cta',
}: CTAVortexProps) {
  return (
    <section className="mx-auto h-[30rem] w-full overflow-hidden rounded-md" id="financing-cta">
      <Vortex backgroundColor="black" className="flex h-full w-full flex-col items-center justify-center px-2 py-4 md:px-10">
        <h2 className="text-center text-2xl font-bold text-white md:text-6xl">{title}</h2>
        {subtitle && <p className="mt-6 max-w-xl text-center text-sm text-white/70 md:text-xl">{subtitle}</p>}
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-white px-8 py-6 text-lg text-black hover:bg-white/90" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 px-8 py-6 text-lg text-white hover:bg-white/10"
              asChild
            >
              <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
            </Button>
          )}
        </div>
      </Vortex>
    </section>
  );
}
