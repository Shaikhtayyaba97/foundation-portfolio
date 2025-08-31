import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const teamMembers = [
  { name: "Jane Doe", role: "Founder & CEO", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  { name: "John Smith", role: "Director of Operations", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d" },
  { name: "Emily White", role: "Community Outreach Lead", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d" },
];

export default function AboutUs() {
  return (
    <section id="about" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
              Our Story
            </h2>
            <p className="text-muted-foreground">
              Founded in 2010, Ummeed Foundation started with a simple yet powerful idea: that collective action can solve our communities' most pressing challenges. From a small group of passionate volunteers, we've grown into a thriving non-profit that has touched thousands of lives.
            </p>
            <p className="text-muted-foreground">
              Our mission is to provide sustainable solutions for education, healthcare, and environmental conservation. We work hand-in-hand with local communities, ensuring our projects are culturally sensitive and create long-term, positive impact.
            </p>
          </div>
          <div className="relative h-64 lg:h-auto rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/our-story.jpg"
              alt="Team of volunteers"
              data-ai-hint="diverse team"
              width={800}
              height={600}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl mb-8">
            Meet Our Team
          </h3>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
            {teamMembers.map((member) => (
              <div key={member.name} className="flex flex-col items-center gap-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <h4 className="text-lg font-bold">{member.name}</h4>
                  <p className="text-primary">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
