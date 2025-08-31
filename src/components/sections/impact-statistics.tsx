'use client';

import { useState } from 'react';
import { HandHelping, Target, Users, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedCounter } from '@/components/animated-counter';
import { getImpactSuggestions } from '@/app/actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Skeleton } from '../ui/skeleton';

const stats = [
  {
    icon: HandHelping,
    value: 1250000,
    label: 'Funds Raised',
    prefix: '$',
  },
  {
    icon: Users,
    value: 85000,
    label: 'People Helped',
  },
  {
    icon: Target,
    value: 450,
    label: 'Projects Completed',
  },
];

export default function ImpactStatistics() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSuggestions = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestions([]);
    
    const input = {
      raisedFunds: stats.find(s => s.label === 'Funds Raised')?.value || 0,
      peopleHelped: stats.find(s => s.label === 'People Helped')?.value || 0,
      projectsCompleted: stats.find(s => s.label === 'Projects Completed')?.value || 0,
    };

    const result = await getImpactSuggestions(input);
    
    if (result.success) {
      setSuggestions(result.suggestions);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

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
                  {stat.prefix}
                  <AnimatedCounter targetValue={stat.value} />
                </p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-headline font-bold">
            How to Share Our Story
          </h3>
          <p className="mt-2 text-muted-foreground">
            Want to help us communicate our impact effectively? Get AI-powered suggestions on how to best present these numbers to potential donors.
          </p>
          <Button onClick={handleGenerateSuggestions} disabled={isLoading} className="mt-6">
            <Bot className="mr-2 h-4 w-4" />
            {isLoading ? 'Generating...' : 'Get AI Suggestions'}
          </Button>
          
          <div className="mt-8 text-left">
            {isLoading && (
              <div className="space-y-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-10 w-full opacity-80" />
                <Skeleton className="h-10 w-full opacity-60" />
              </div>
            )}
            {error && <p className="text-destructive text-center">{error}</p>}
            {suggestions.length > 0 && (
               <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
                 {suggestions.map((suggestion, index) => (
                   <AccordionItem value={`item-${index}`} key={index}>
                     <AccordionTrigger>Suggestion #{index + 1}</AccordionTrigger>
                     <AccordionContent>
                       {suggestion}
                     </AccordionContent>
                   </AccordionItem>
                 ))}
               </Accordion>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
