import { Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Contact() {
  return (
    <section id="contact" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We'd love to hear from you. Whether you have a question, a suggestion, or want to partner with us, feel free to reach out.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full w-fit">
                <MessageCircle className="h-8 w-8" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-xl mb-2">WhatsApp</CardTitle>
              <CardDescription>
                <Link href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  +1 (555) 123-4567
                </Link>
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full w-fit">
                <Mail className="h-8 w-8" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-xl mb-2">Email</CardTitle>
              <CardDescription>
                 <a href="mailto:contact@ummeedfoundation.org" className="hover:text-primary transition-colors">
                  contact@ummeedfoundation.org
                </a>
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full w-fit">
                <MapPin className="h-8 w-8" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-xl mb-2">Location</CardTitle>
              <CardDescription>
                123 Hope Street, Community City, 12345
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
