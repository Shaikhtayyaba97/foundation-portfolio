'use client';

import { Utensils, School, HeartPulse } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { AnimatedCounter } from '@/components/animated-counter';

const stats = [
  {
    icon: Utensils,
    value: 50000,
    label: 'Meals Served',
  },
  {
    icon: School,
    value: 1200,
    label: 'Children Educated',
  },
  {
    icon: HeartPulse,
    value: 3500,
    label: 'Patients Supported',
  },
];

export default function ImpactStatistics() {
  return (
    <section id="impact" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
            Our Tangible Impact
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Numbers tell a story of change. Here's a look at what we've achieved together with your support.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full w-fit">
                  <stat.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-4xl md:text-5xl font-bold text-foreground">
                  <AnimatedCounter targetValue={stat.value} />
                </p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
