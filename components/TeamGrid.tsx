import { Card, CardContent } from '@/components/ui/card';

interface TeamMember {
  name: string;
  title: string;
  imageSrc?: string;
  bio?: string;
}

interface TeamGridProps {
  title: string;
  subtitle?: string;
  members: TeamMember[];
}

export default function TeamGrid({
  title = 'Meet the Performance Specialists',
  subtitle = 'Certified technicians and performance advisors who live and breathe precision engineering.',
  members = [
    {
      name: 'Jordan Rivera',
      title: 'Master Technician',
      imageSrc: '/images/team/jordan.jpg',
      bio: 'ASE Master certified with 12 years of high-performance diagnostics.',
    },
    {
      name: 'Avery Chen',
      title: 'Performance Advisor',
      imageSrc: '/images/team/avery.jpg',
      bio: 'Guides builds from intake to track-ready delivery.',
    },
    {
      name: 'Mason Clarke',
      title: 'Service Manager',
      imageSrc: '/images/team/mason.jpg',
      bio: 'Leads quality control with a focus on precision and safety.',
    },
    {
      name: 'Sienna Patel',
      title: 'Financing Specialist',
      imageSrc: '/images/team/sienna.jpg',
      bio: 'Tailors financing solutions for every driver profile.',
    },
  ],
}: TeamGridProps) {
  return (
    <section className="bg-muted/50 py-20 md:py-28" id="team">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map(function (member, i) {
            return (
              <Card key={i} className="overflow-hidden border-0 bg-background text-center shadow-md">
                {member.imageSrc && (
                  <div className="aspect-square overflow-hidden">
                    <img src={member.imageSrc} alt={member.name} className="h-full w-full object-cover" />
                  </div>
                )}
                <CardContent className="p-5">
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary">{member.title}</p>
                  {member.bio && <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
