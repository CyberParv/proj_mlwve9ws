import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import HeroAurora from '@/components/HeroAurora';
import FeaturesCards3D from '@/components/FeaturesCards3D';
import TestimonialsAnimated from '@/components/TestimonialsAnimated';
import PricingTable from '@/components/PricingTable';
import CTAVortex from '@/components/CTAVortex';
import StatsCounter from '@/components/StatsCounter';
import {
  KanbanSquare,
  Zap,
  Users,
  GitBranch,
  BarChart3,
  Shield,
  Globe,
  CheckCircle,
  Server,
  Rocket,
} from 'lucide-react';

export default function HomePage() {
  const featureItems = [
    {
      title: 'Smart Kanban Boards',
      description: 'Drag-and-drop task management with customizable columns, swimlanes, and WIP limits.',
      icon: KanbanSquare,
    },
    {
      title: 'AI-Powered Automation',
      description: 'Automate repetitive tasks, smart assignments, and predictive deadline alerts.',
      icon: Zap,
    },
    {
      title: 'Real-Time Collaboration',
      description: 'Live cursors, instant updates, threaded comments, and @mentions.',
      icon: Users,
    },
    {
      title: 'GitHub Integration',
      description: 'Sync PRs, commits, and issues directly to your tasks automatically.',
      icon: GitBranch,
    },
    {
      title: 'Advanced Analytics',
      description: 'Burndown charts, velocity tracking, and custom reporting dashboards.',
      icon: BarChart3,
    },
    {
      title: 'Enterprise Security',
      description: 'SSO, 2FA, audit logs, and SOC 2 Type II compliance built-in.',
      icon: Shield,
    },
  ];

  const stats = [
    { value: '2,500+', label: 'Teams Worldwide', icon: Globe },
    { value: '10M+', label: 'Tasks Completed', icon: CheckCircle },
    { value: '99.99%', label: 'Uptime SLA', icon: Server },
    { value: '40%', label: 'Faster Delivery', icon: Rocket },
  ];

  const testimonials = [
    {
      quote:
        'TaskFlow transformed how our engineering team operates. We shipped 40% more features last quarter with better quality.',
      name: 'Sarah Chen',
      designation: 'VP of Engineering, TechScale',
      src: '/images/team.jpg',
    },
    {
      quote:
        'We evaluated Linear, Jira, and Asana before choosing TaskFlow. The AI automation features made it an easy decision.',
      name: 'Marcus Rodriguez',
      designation: 'CTO, DevFlow Labs',
      src: '/images/team.jpg',
    },
    {
      quote:
        'Finally, a project management tool developers actually want to use. The keyboard shortcuts are game-changers.',
      name: 'Emily Watson',
      designation: 'Lead Developer, CloudNine',
      src: '/images/team.jpg',
    },
    {
      quote:
        'The real-time collaboration features are incredible. Our remote team feels more connected than ever.',
      name: 'David Park',
      designation: 'Engineering Manager, Nexus AI',
      src: '/images/team.jpg',
    },
  ];

  return (
    <main className="bg-background text-foreground">
      <HeroAurora
        title="Ship Products Faster with Intelligent Project Management"
        subtitle="TaskFlow combines AI-powered insights, real-time collaboration, and intuitive workflows to help tech teams deliver exceptional products on time, every time."
        ctaLabel="Start Free Trial"
        ctaHref="/signup"
      />

      <section className="py-10">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <Button asChild variant="secondary" className="bg-cyan-500 text-white hover:bg-cyan-400">
              <Link href="#demo">Watch Demo</Link>
            </Button>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
              {['Trusted by 2,500+ teams', '4.9/5 on G2', 'SOC 2 Certified'].map((badge) => (
                <Badge key={badge} variant="secondary">
                  {badge}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturesCards3D
        title="Everything You Need to Manage Projects Like a Pro"
        subtitle="Powerful features designed for modern development teams."
        features={featureItems}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-semibold md:text-5xl">See TaskFlow in Action</h2>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              A glimpse into your new project management experience.
            </p>
          </div>
          <div className="mt-12 relative overflow-hidden rounded-3xl border border-border/50">
            <Image
              src="/images/gallery.jpg"
              alt="TaskFlow dashboard"
              width={1600}
              height={900}
              className="w-full object-cover"
            />
            <div className="absolute left-6 top-6 rounded-full bg-background/80 px-4 py-2 text-sm">
              Sprint Progress: 87%
            </div>
            <div className="absolute right-6 top-10 rounded-full bg-background/80 px-4 py-2 text-sm">
              Sprint completed! 🎉
            </div>
            <div className="absolute bottom-6 left-6 rounded-full bg-background/80 px-4 py-2 text-sm">
              5 teammates active
            </div>
          </div>
        </div>
      </section>

      <StatsCounter items={stats} />

      <TestimonialsAnimated testimonials={testimonials} />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            Start free, scale as you grow. No hidden fees.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                name: 'Starter',
                price: '$0',
                description: 'Perfect for small teams getting started',
              },
              {
                name: 'Pro',
                price: '$12',
                description: 'For growing teams that need more power',
                badge: 'Most Popular',
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                description: 'For large organizations with custom needs',
              },
            ].map((tier) => (
              <Card key={tier.name} className="border-border/50 bg-card/70 p-8 text-left">
                {tier.badge ? <Badge className="mb-4">{tier.badge}</Badge> : null}
                <h3 className="text-xl font-semibold">{tier.name}</h3>
                <p className="mt-2 text-3xl font-bold text-indigo-400">{tier.price}</p>
                <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild variant="secondary">
              <Link href="/pricing">View Full Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      <CTAVortex
        title="Ready to Transform Your Team's Productivity?"
        subtitle="Join 2,500+ teams already shipping faster with TaskFlow. Start your free trial today—no credit card required."
        ctaLabel="Start Free Trial"
        ctaHref="/signup"
      />
    </main>
  );
}
