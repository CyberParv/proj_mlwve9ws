'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Select } from '@/components/ui/select';

interface ContactInfo {
  icon?: string;
  label: string;
  value: string;
}

interface ContactFormProps {
  title: string;
  subtitle?: string;
  contactInfo?: ContactInfo[];
}

export default function ContactForm({
  title = 'Schedule Your Service Appointment',
  subtitle = 'Tell us about your vehicle and preferred service date. Our advisors will confirm within one business day.',
  contactInfo = [
    { icon: '📍', label: 'Showroom', value: '2850 Apex Drive, Los Angeles, CA' },
    { icon: '📞', label: 'Phone', value: '(310) 555-0198' },
    { icon: '✉️', label: 'Email', value: 'service@velocityautohaus.com' },
  ],
}: ContactFormProps) {
  return (
    <section className="bg-muted/50 py-20 md:py-28" id="contact">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="border bg-background">
            <CardContent className="p-6">
              <form className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your@email.com" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="vehicle">Vehicle</Label>
                    <Input id="vehicle" placeholder="Make & model" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">Service Type</Label>
                    <Select id="service">
                      <option>Routine Maintenance</option>
                      <option>Performance Diagnostics</option>
                      <option>Brake & Suspension</option>
                      <option>Track Prep</option>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="appointment">Preferred Appointment Date</Label>
                  <Input id="appointment" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Tell us about your request..." rows={5} />
                </div>
                <Button type="submit" className="w-full">
                  Send Request
                </Button>
              </form>
            </CardContent>
          </Card>
          {contactInfo && contactInfo.length > 0 && (
            <div className="flex flex-col justify-center space-y-8">
              {contactInfo.map(function (info, i) {
                return (
                  <div key={i} className="flex items-start gap-4">
                    {info.icon && <span className="text-2xl">{info.icon}</span>}
                    <div>
                      <p className="font-semibold text-foreground">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
