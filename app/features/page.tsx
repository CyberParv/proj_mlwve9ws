import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import HeroAurora from '@/components/HeroAurora';
import FeaturesCards3D from '@/components/FeaturesCards3D';
import CTAVortex from '@/components/CTAVortex';
import {
  KanbanSquare,
  Zap,
  Users,
  GitBranch,
  BarChart3,
  Shield,
  CheckCircle2,
} from 'lucide-react';

export default function FeaturesPage() {
  const highlightFeatures = [
    {
      title: 'Intelligent Kanban Boards',
      description: 'Custom columns, swimlanes, WIP limits, and smooth drag-and-drop workflows.',
      icon: KanbanSquare,
    },
    {
      title: 'AI-Powered Automation',
      description: 'Smart task assignment, predictive deadlines, and auto-updates from GitHub activity.',
      icon: Zap,
    },
    {
      title: 'Real-Time Collaboration',
      description: 'Live cursors, instant updates, and threaded discussions with @mentions.',
      icon: Users,
    },
    {
      title: 'Deep GitHub Integration',
      description: 'Sync PRs, commits, and issues directly to your tasks in real-time.',
      icon: GitBranch,
    },
    {
      title: 'Advanced Analytics',
      description: 'Burndown charts, velocity tracking, and custom dashboards.',
      icon: BarChart3,
    },
    {
      title: 'Enterprise Security',
      description: 'SSO, 2FA, audit logs, and SOC 2 Type II compliance.',
      icon: Shield,
    },
  ];

  const detailedFeatures = [
    {
      title: 'Intelligent Kanban Boards',
      description:
        'Visualize your workflow with customizable boards that adapt to how your team works. Set WIP limits, create swimlanes, and automate card movements based on triggers.',
      image: '/images/gallery.jpg',
      bullets: [
        'Drag-and-drop interface with smooth animations',
        'Custom columns, labels, and priorities',
        'WIP limits to prevent bottlenecks',
        'Swimlanes for organizing by epic or assignee',
        'Quick filters and saved views',
        'Keyboard shortcuts for power users',
      ],
    },
    {
      title: 'AI-Powered Automation',
      description:
        'Let TaskFlow handle the repetitive work. Our AI learns your team’s patterns and suggests automations that save hours every week.',
      image: '/images/gallery.jpg',
      bullets: [
        'Smart task assignment based on workload',
        'Automatic status updates from GitHub activity',
        'Predictive deadline alerts before you miss them',
        'Custom automation rules with visual builder',
        'AI-generated task summaries and updates',
        'Intelligent duplicate detection',
      ],
    },
    {
      title: 'Real-Time Collaboration',
      description:
        'Work together seamlessly, whether your team is in the same room or spread across the globe. See changes instantly and never miss an update.',
      image: '/images/gallery.jpg',
      bullets: [
        'Live cursors show who’s viewing what',
        'Instant updates without page refresh',
        'Threaded comments with rich formatting',
        '@mentions with smart notifications',
        'Activity feed with granular filtering',
        'Video call integration with Zoom & Meet',
      ],
    },
  ];

  return (
    <main className="bg-background text-foreground">
      <HeroAurora
        title="Powerful Features for Modern Teams"
        subtitle="Everything you need to plan, track, and deliver exceptional products. Built for speed, designed for developers."
        ctaLabel="Start Free Trial"
        ctaHref="/signup"
      />

      <FeaturesCards3D
        title="A Complete Toolkit"
        subtitle="Everything you need to plan, track, and deliver exceptional products."
        features={highlightFeatures}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          {detailedFeatures.map((feature, index) => (
            <Card
              key={feature.title}
              className="grid gap-8 border-border/50 bg-card/70 p-8 md:grid-cols-2"
            >
              <div className={index % 2 === 0 ? 'order-1' : 'order-2'}>
                <h2 className="text-2xl font-semibold">{feature.title}</h2>
                <p className="mt-4 text-sm text-muted-foreground md:text-base">{feature.description}</p>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={index % 2 === 0 ? 'order-2' : 'order-1'}>
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={1600}
                  height={900}
                  className="h-full w-full rounded-2xl object-cover"
                />
              </div>
            </Card>
          ))}
        </div>
      </section>

      <CTAVortex
        title="Ready to Experience These Features?"
        subtitle="Start your free 14-day trial and see why teams love TaskFlow."
        ctaLabel="Start Free Trial"
        ctaHref="/signup"
      />

      <section className="pb-24 text-center">
        <Button asChild variant="secondary">
          <Link href="/contact">Talk to Sales</Link>
        </Button>
      </section>
    </main>
  );
}
