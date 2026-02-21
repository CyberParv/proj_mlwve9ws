'use client';
import { CardContainer, CardBody, CardItem } from '@/components/ui/effects/3d-card-effect';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesCards3DProps {
  title: string;
  subtitle?: string;
  features: Feature[];
}

export default function FeaturesCards3D({
  title = 'Performance-First Advantages',
  subtitle = 'Premium detailing, expert diagnostics, and a curated inventory engineered for enthusiasts.',
  features = [
    {
      icon: '🏎️',
      title: 'Curated Inventory',
      description: 'Every vehicle is inspected, performance-certified, and road-tested by our specialists.',
    },
    {
      icon: '🧰',
      title: 'Precision Service',
      description: 'Advanced diagnostics and OEM-grade equipment keep your vehicle at peak output.',
    },
    {
      icon: '⚡',
      title: 'Tailored Upgrades',
      description: 'Custom tuning, exhaust, and suspension solutions built for your driving style.',
    },
  ],
}: FeaturesCards3DProps) {
  return (
    <section className="bg-muted/50 py-20 md:py-28" id="services">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            return (
              <CardContainer key={index} className="inter-var">
                <CardBody className="group/card relative h-auto w-auto rounded-xl border border-black/[0.1] bg-background p-6 dark:border-white/[0.2] dark:bg-black">
                  <CardItem translateZ="50" className="mb-4 text-3xl">
                    {feature.icon}
                  </CardItem>
                  <CardItem translateZ="60" className="text-xl font-bold text-foreground">
                    {feature.title}
                  </CardItem>
                  <CardItem as="p" translateZ="40" className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </CardItem>
                </CardBody>
              </CardContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
