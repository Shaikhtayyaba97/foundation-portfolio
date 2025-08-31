import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const stories = [
  {
    quote:
      "The clean water well in our village has changed everything. Our children are healthier, and we can now spend more time on farming and education instead of fetching water.",
    name: "Amina Yusuf",
    location: "Village Elder",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026707d",
  },
  {
    quote:
      "Thanks to the tutoring program, I was the first in my family to go to college. Ummeed Foundation gave me the confidence and resources I needed to pursue my dreams.",
    name: "David Chen",
    location: "Scholarship Recipient",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026708d",
  },
  {
    quote:
      "Volunteering for the reforestation project was an incredible experience. It's amazing to see how a small group of people can make a huge difference for our planet.",
    name: "Maria Garcia",
    location: "Volunteer",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026709d",
  },
];

export default function SuccessStories() {
  return (
    <section id="stories">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
            Stories of Change
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            The true measure of our success is in the lives we touch. Here are some of their stories.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {stories.map((story, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <p className="text-lg italic text-foreground mb-6">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={story.avatar} alt={story.name} />
                          <AvatarFallback>{story.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold">{story.name}</p>
                          <p className="text-sm text-muted-foreground">{story.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
