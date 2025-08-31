import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center p-0 overflow-hidden">
      <Image
        src="https://picsum.photos/1800/1200"
        alt="Community volunteers working together"
        data-ai-hint="community service kindness"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/30" />
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-white">
        <div className="max-w-3xl mx-auto drop-shadow-lg" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
          <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up">
            Together for a Better Future.
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-200 animate-fade-in-up animation-delay-300">
            Ummeed Foundation is dedicated to creating lasting change through community-driven projects. We believe that by empowering individuals and fostering collaboration, we can build a world where everyone has the opportunity to thrive.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6 animate-fade-in-up animation-delay-600">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-transform hover:scale-105">
              <Link href="#donate">Support Us</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white/10 shadow-lg transition-transform hover:scale-105">
              <Link href="#volunteer">Get Involved</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
