import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import HeroAurora from '@/components/HeroAurora';
import StatsCounter from '@/components/StatsCounter';
import TeamGrid from '@/components/TeamGrid';
import CTAVortex from '@/components/CTAVortex';
import { Globe, Users, Rocket, Building2 } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { value: '50+', label: 'Team Members', icon: Users },
    { value: '2,500+', label: 'Teams Served', icon: Rocket },
    { value: '50+', label: 'Countries', icon: Globe },
    { value: '$22M', label: 'Total Funding', icon: Building2 },
  ];

  const team = [
    {
      name: 'Alex Rivera',
      role: 'Co-Founder & CEO',
      bio: 'Former Engineering Lead at Stripe. Stanford CS. Passionate about developer tools.',
      imageSrc: '/images/team.jpg',
      linkedin: 'https://linkedin.com/in/alexrivera',
      twitter: 'https://twitter.com/alexrivera',
    },
    {
      name: 'Jordan Kim',
      role: 'Co-Founder & CTO',
      bio: 'Ex-Vercel, built infrastructure serving billions of requests. MIT PhD.',
      imageSrc: '/images/team.jpg',
      linkedin: 'https://linkedin.com/in/jordankim',
      twitter: 'https://twitter.com/jordankim',
    },
    {
      name: 'Maya Patel',
      role: 'VP of Product',
      bio: 'Former PM at Linear and Notion. Obsessed with user experience.',
      imageSrc: '/images/team.jpg',
      linkedin: 'https://linkedin.com/in/mayapatel',
      twitter: 'https://twitter.com/mayapatel',
    },
    {
      name: 'Chris Thompson',
      role: 'VP of Engineering',
      bio: 'Built teams at GitHub and GitLab. Open source advocate.',
      imageSrc: '/images/team.jpg',
      linkedin: 'https://linkedin.com/in/christhompson',
      twitter: 'https://twitter.com/christhompson',
    },
    {
      name: 'Lisa Chen',
      role: 'Head of Design',
      bio: 'Ex-Figma designer. Believes great design is invisible.',
      imageSrc: '/images/team.jpg',
      linkedin: 'https://linkedin.com/in/lisachen',
      twitter: 'https://twitter.com/lisachen',
    },
    {
      name: 'David Okonkwo',
      role: 'Head of Customer Success',
      bio: 'Helped scale support at Intercom. Customer obsessed.',
      imageSrc: '/images/team.jpg',
      linkedin: 'https://linkedin.com/in/davidokonkwo',
      twitter: 'https://twitter.com/davidokonkwo',
    },
  ];

  return (
    <main className="bg-background text-foreground">
      <HeroAurora
        title="Building the Future of Team Collaboration"
        subtitle="We're on a mission to help development teams work smarter, ship faster, and build better products together."
        ctaLabel="Join Our Team"
        ctaHref="/careers"
      />

      <section className="py-24 md:py-32" id="story">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-2">
          <div>
            <Badge className="mb-4">Our Story</Badge>
            <h2 className="text-3xl font-semibold md:text-5xl">From Pain Points to Platform</h2>
            <p className="mt-6 text-base text-muted-foreground md:text-lg">
              TaskFlow was born in 2021 when our founders, frustrated with clunky project management tools,
              decided to build something better. As former engineering leads at companies like Stripe and Vercel,
              they knew exactly what developers needed: a tool that&apos;s powerful yet intuitive, feature-rich yet fast,
              and designed with the developer experience in mind.
            </p>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              What started as a side project quickly grew into something bigger. Within months, we had our first 100
              teams using TaskFlow. Today, we serve over 2,500 teams worldwide, from early-stage startups to Fortune 500
              companies.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border/50">
            <Image
              src="/images/about.jpg"
              alt="TaskFlow founders"
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <h3 className="text-2xl font-semibold">Milestones</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              { year: '2021', title: 'Founded', description: 'TaskFlow founded in San Francisco' },
              { year: '2022', title: 'Seed Round', description: '$4M raised from Sequoia & a16z' },
              { year: '2023', title: 'Series A', description: '$18M raised, 1,000+ teams' },
              { year: '2024', title: 'Global Expansion', description: '2,500+ teams, 50+ countries' },
            ].map((milestone) => (
              <Card key={milestone.year} className="border-border/50 bg-card/70 p-6">
                <p className="text-sm text-indigo-400">{milestone.year}</p>
                <h4 className="mt-2 text-xl font-semibold">{milestone.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{milestone.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <StatsCounter items={stats} />

      <TeamGrid headline="Meet the Team" subheadline="The passionate people building TaskFlow" members={team} />

      <CTAVortex
        title="Want to Join Our Mission?"
        subtitle="We're always looking for talented people who want to shape the future of work."
        ctaLabel="View Open Positions"
        ctaHref="/careers"
      />

      <section className="pb-24 text-center">
        <Button asChild variant="secondary">
          <Link href="/contact">Contact Us</Link>
        </Button>
      </section>
    </main>
  );
}
