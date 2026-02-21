'use client';
import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  testimonials: TestimonialItem[];
  autoplay?: boolean;
}

export default function TestimonialsAnimated({
  testimonials = [
    {
      quote: 'My GT4 has never felt sharper. The diagnostics and suspension tuning were flawless.',
      name: 'Lena Hughes',
      designation: 'Track Day Member',
      src: '/images/testimonials/lena.jpg',
    },
    {
      quote: 'The team walked me through financing and found the perfect spec for my daily drive.',
      name: 'Marcus Lee',
      designation: 'Performance Owner',
      src: '/images/testimonials/marcus.jpg',
    },
    {
      quote: 'Fast, transparent service with a premium feel. Highly recommended.',
      name: 'Sofia Grant',
      designation: 'Service Client',
      src: '/images/testimonials/sofia.jpg',
    },
  ],
  autoplay = true,
}: TestimonialsAnimatedProps) {
  return (
    <section className="py-20 md:py-28" id="testimonials">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-8 mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Drivers Who Expect More
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real feedback from clients who trust our technicians and performance advisors.
          </p>
        </div>
        <AnimatedTestimonials testimonials={testimonials} autoplay={autoplay} />
      </div>
    </section>
  );
}
