import { Banknote, Phone, MessageCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";
import Link from "next/link";

export default function DonationSection() {
  return (
    <section id="donate" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">Support Our Cause</CardTitle>
            <CardDescription>
              Your generosity fuels our mission. Here’s how you can contribute and make a difference.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
              <div className="space-y-4">
                <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full w-fit">
                  <Banknote className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">Bank Transfer</h3>
                <p className="text-muted-foreground">
                  Account Number: <span className="font-semibold text-foreground">123-456-7890</span>
                </p>
                <p className="text-muted-foreground">
                  Bank Name: Community First Bank
                </p>
              </div>
              <div className="space-y-4">
                <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full w-fit">
                  <Phone className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">Contact Us</h3>
                 <p className="text-muted-foreground">
                  For inquiries, you can reach us at:
                </p>
                <p className="text-muted-foreground">
                  Phone: <span className="font-semibold text-foreground">+1 (555) 123-4567</span>
                </p>
              </div>
            </div>
            <div className="mt-10 text-center">
              <Button asChild size="lg">
                <Link href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" /> Chat on WhatsApp
                </Link>
              </Button>
              <p className="text-xs text-muted-foreground mt-4">
                Click to chat with us for donation details or any inquiries.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
