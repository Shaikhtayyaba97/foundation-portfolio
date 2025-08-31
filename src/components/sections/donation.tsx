import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function DonationSection() {
  return (
    <section id="donate" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-2xl mx-auto shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">Make a Donation</CardTitle>
            <CardDescription>
              Your generosity fuels our mission. Every contribution, big or small, creates a ripple of positive change.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div>
                <Label className="text-lg font-semibold">Choose an amount</Label>
                <RadioGroup defaultValue="50" className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {['25', '50', '100', '250'].map((amount) => (
                    <div key={amount}>
                      <RadioGroupItem value={amount} id={`amount-${amount}`} className="sr-only" />
                      <Label
                        htmlFor={`amount-${amount}`}
                        className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        ${amount}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
              <div>
                <Label htmlFor="custom-amount" className="text-lg font-semibold">Or a custom amount</Label>
                <div className="relative mt-2">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                  <Input id="custom-amount" type="number" placeholder="Enter amount" className="pl-7" />
                </div>
              </div>
              <Button type="submit" size="lg" className="w-full">
                <Heart className="mr-2 h-4 w-4" /> Donate Now (Demo)
              </Button>
              <p className="text-xs text-center text-muted-foreground pt-2">
                This is a demonstration form. No actual transaction will be processed.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
