'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().optional(),
});

type Volunteer = z.infer<typeof formSchema>;

const LOCAL_STORAGE_KEY = 'ummeedfoundation_volunteers';

export default function VolunteerSignup() {
  const { toast } = useToast();

  const form = useForm<Volunteer>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: Volunteer) {
    try {
      const existingVolunteers: Volunteer[] = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
      existingVolunteers.push(values);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existingVolunteers));
      
      toast({
        title: "Registration Successful!",
        description: "Thank you for your interest. We've received your information.",
      });
      form.reset();
    } catch (error) {
       toast({
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your submission.",
        variant: "destructive"
      });
    }
  }

  function handleExport() {
    try {
      const volunteers: Volunteer[] = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
      if (volunteers.length === 0) {
        toast({ title: "No data to export." });
        return;
      }
      
      const headers = "Name,Email,Message\n";
      const csvContent = volunteers.map(v => `"${v.name}","${v.email}","${v.message || ''}"`).join("\n");
      const blob = new Blob([headers + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "volunteers.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
       toast({
        title: "Export Failed",
        description: "Could not export volunteer data.",
        variant: "destructive"
      });
    }
  }

  return (
    <section id="volunteer">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
              Become a Volunteer
            </h2>
            <p className="text-muted-foreground">
              Join our team of passionate individuals dedicated to making a difference. Whether you can give a few hours or a few days, your time and skills are invaluable to our cause. Fill out the form, and we'll be in touch with opportunities to get involved.
            </p>
            <div className="pt-4">
              <Button onClick={handleExport} variant="outline">
                Export Volunteer Data (Admin)
              </Button>
            </div>
          </div>
          <div>
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Sign Up Form</CardTitle>
                <CardDescription>Register your interest and we'll contact you.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Tell us about your skills or interests..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full">Register Interest</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
