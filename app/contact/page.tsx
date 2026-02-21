import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import HeroAurora from '@/components/HeroAurora';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <HeroAurora
        title="Get in Touch"
        subtitle="Have questions? We’d love to hear from you. Our team typically responds within 24 hours."
        ctaLabel="Contact Sales"
        ctaHref="/contact?type=sales"
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 grid gap-10 lg:grid-cols-2">
          <Card className="border-border/50 bg-card/70 p-8">
            <h2 className="text-2xl font-semibold">Send us a message</h2>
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
                <Label htmlFor="company">Company</Label>
                <Input id="company" placeholder="Acme Inc." />
              </div>
              <div>
                <Label htmlFor="teamSize">Team Size</Label>
                <Select />
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Select />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Tell us how we can help..." rows={5} />
              </div>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>
          <div className="space-y-6">
            <Card className="border-border/50 bg-card/70 p-6">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-cyan-400" />
                <span>hello@taskflow.io</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Phone className="h-5 w-5 text-cyan-400" />
                <span>+1 (415) 555-0123</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <MapPin className="h-5 w-5 text-cyan-400" />
                <span>548 Market Street, Suite 95000, San Francisco, CA 94104</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Monday - Friday, 9am - 6pm PST</p>
            </Card>
            <div className="overflow-hidden rounded-3xl border border-border/50">
              <iframe
                title="TaskFlow Map"
                src="https://maps.google.com/maps?q=548%20Market%20Street%20San%20Francisco&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-80 w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
