'use client';
import { AuroraBackground } from '@/components/ui/backgrounds/aurora-background';
import { TextGenerateEffect } from '@/components/ui/text/text-generate-effect';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface HeroAuroraProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export default function HeroAurora({
  title = 'Unleash Performance Engineering',
  subtitle = 'Discover premium vehicles, certified service, and bespoke upgrades designed for drivers who demand precision.',
  ctaLabel = 'Browse Inventory',
  ctaHref = '#inventory',
}: HeroAuroraProps) {
  return (
    <AuroraBackground className="bg-black text-white" showRadialGradient>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: 'easeInOut' }}
        className="relative flex flex-col items-center justify-center gap-4 px-4 py-24 md:py-36"
      >
        <TextGenerateEffect
          words={title}
          className="max-w-4xl text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        />
        <p className="mt-4 max-w-2xl text-center text-lg text-muted-foreground md:text-xl">{subtitle}</p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Button size="lg" className="px-8 py-6 text-lg" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>
      </motion.div>
    </AuroraBackground>
  );
}
