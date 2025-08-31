import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const projects = [
  {
    title: "Clean Water Initiative",
    description: "Bringing clean and safe drinking water to remote villages by building wells and water filtration systems.",
    imageUrl: "https://picsum.photos/600/400?random=1",
    aiHint: "water pump",
    progress: 75,
  },
  {
    title: "Youth Education Program",
    description: "Providing free tutoring, school supplies, and mentorship to underprivileged students to help them succeed academically.",
    imageUrl: "https://picsum.photos/600/400?random=2",
    aiHint: "children reading",
    progress: 60,
  },
  {
    title: "Reforestation Project",
    description: "Partnering with local communities to plant native trees, combat deforestation, and restore vital ecosystems.",
    imageUrl: "https://picsum.photos/600/400?random=3",
    aiHint: "planting trees",
    progress: 45,
  },
];

export default function OngoingProjects() {
  return (
    <section id="projects">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
            Our Ongoing Projects
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We are actively working on several fronts to make a tangible difference. Here are some of our key initiatives.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="p-0">
                 <div className="relative aspect-video">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      data-ai-hint={project.aiHint}
                      fill
                      className="object-cover"
                    />
                  </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="mb-2 font-headline">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
                <div className="mt-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-muted-foreground">Progress</span>
                    <span className="text-sm font-medium text-primary">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
