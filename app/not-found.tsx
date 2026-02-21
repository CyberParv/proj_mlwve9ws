import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-semibold">Page Not Found</h1>
      <p className="mt-4 text-muted-foreground">
        The page you are looking for doesn&apos;t exist. Let&apos;s get you back to TaskFlow.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  );
}
