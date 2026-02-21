interface Stat {
  value: string;
  label: string;
}

interface StatsCounterProps {
  stats: Stat[];
  bgColor?: string;
}

export default function StatsCounter({
  stats = [
    { value: '18K+', label: 'Vehicles Serviced' },
    { value: '14', label: 'Years in Business' },
    { value: '4.9/5', label: 'Average Rating' },
    { value: '2K+', label: 'Performance Builds' },
  ],
  bgColor,
}: StatsCounterProps) {
  return (
    <section className={'py-16 ' + (bgColor || 'bg-primary text-primary-foreground')} id="featured">
      <div className="container mx-auto max-w-7xl px-4">
        <div className={'grid gap-8 text-center ' + ('grid-cols-2 md:grid-cols-' + Math.min(stats.length, 4))}>
          {stats.map(function (stat, i) {
            return (
              <div key={i}>
                <p className="text-4xl font-bold md:text-5xl">{stat.value}</p>
                <p className="mt-2 text-sm uppercase tracking-wider opacity-80">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
