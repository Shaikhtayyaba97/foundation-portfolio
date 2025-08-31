import Image from "next/image";

const partners = [
  { name: "Eco Solutions", logoUrl: "https://placehold.co/150x60/f5f5dc/333333?text=Eco+Solutions&font=sans" },
  { name: "Global Health", logoUrl: "https://placehold.co/150x60/f5f5dc/333333?text=Global+Health&font=sans" },
  { name: "Community Builders", logoUrl: "https://placehold.co/150x60/f5f5dc/333333?text=Community+Builders&font=sans" },
  { name: "Future Forward", logoUrl: "https://placehold.co/150x60/f5f5dc/333333?text=Future+Forward&font=sans" },
  { name: "Tech for Good", logoUrl: "https://placehold.co/150x60/f5f5dc/333333?text=Tech+For+Good&font=sans" },
];

export default function Partners() {
  return (
    <section className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
            Our Valued Partners
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We are proud to collaborate with organizations that share our vision for a better world.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {partners.map((partner) => (
            <div key={partner.name} className="relative h-16 w-40 grayscale transition-all duration-300 hover:grayscale-0">
              <Image
                src={partner.logoUrl}
                alt={`${partner.name} Logo`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
