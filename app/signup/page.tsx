import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Github, Chrome, CheckCircle2 } from 'lucide-react';

export default function SignupPage() {
  const benefits = [
    '14-day free trial of Pro features',
    'No credit card required',
    'Cancel anytime',
  ];

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-16">
      <Card className="w-full max-w-lg border-border/50 bg-card/70 p-8">
        <Badge className="mb-4">Start your free trial</Badge>
        <h1 className="text-2xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          No credit card required. Get started in 2 minutes.
        </p>
        <form className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" placeholder="John" />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" placeholder="Doe" />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Work Email</Label>
            <Input id="email" type="email" placeholder="john@company.com" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Min. 8 characters" />
            <div className="mt-2 space-y-1 text-xs text-muted-foreground">
              {['At least 8 characters', 'One uppercase letter', 'One number'].map((rule) => (
                <div key={rule} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3 w-3 text-cyan-400" />
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            <input type="checkbox" className="mr-2" />
            I agree to the Terms of Service and Privacy Policy
          </div>
          <Button type="submit" className="w-full">
            Create Account
          </Button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">Or sign up with</span>
          <Separator className="flex-1" />
        </div>

        <div className="grid gap-3">
          <Button variant="secondary" className="w-full">
            <Github className="mr-2 h-4 w-4" />
            Sign up with GitHub
          </Button>
          <Button variant="secondary" className="w-full">
            <Chrome className="mr-2 h-4 w-4" />
            Sign up with Google
          </Button>
        </div>

        <div className="mt-6 space-y-2 text-sm text-muted-foreground">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="text-cyan-400 hover:text-cyan-300">
            Sign in
          </Link>
        </p>
      </Card>
    </main>
  );
}
