import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const causes = [
  {
    title: "Food Distribution",
    description: "Providing nutritious meals to underprivileged families and individuals, ensuring no one goes hungry.",
    imageUrl: "/food-distribution.jpg",
    aiHint: "food distribution",
  },
  {
    title: "Education Support",
    description: "Empowering children with access to quality education, school supplies, and a safe learning environment.",
    imageUrl: "/education-support.jpg",
    aiHint: "children studying",
  },
  {
    title: "Healthcare Assistance",
    description: "Offering essential medical aid, health check-ups, and support to patients in need.",
    imageUrl: "/healthcare-assistance.jpg",
    aiHint: "doctor patient",
  },
];

export default function OurCauses() {
  return (
    <section id="causes">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
            Our Causes
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We are dedicated to addressing key areas to uplift our community and create sustainable change.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {causes.map((cause, index) => (
            <Card key={index} className="overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl group">
              <CardHeader className="p-0">
                 <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={cause.imageUrl}
                      alt={cause.title}
                      data-ai-hint={cause.aiHint}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="mb-2 font-headline">{cause.title}</CardTitle>
                <CardDescription>{cause.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
