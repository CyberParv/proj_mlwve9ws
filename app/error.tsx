'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-4 text-muted-foreground">
        We hit a snag while loading this page. Try again or head back home.
      </p>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row">
        <Button onClick={() => reset()}>Try Again</Button>
        <Button asChild variant="secondary">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}
