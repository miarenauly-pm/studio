"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building,
  Calendar,
  CircleDollarSign,
  Loader2,
  MapPin,
  Ruler,
  User,
} from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { getSuggestions, saveRegistrationData } from "@/app/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const formSchema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  propertyPreference: z.enum(["Buy", "Long Lease"]),
  budget: z.string().min(1, "Budget is required."),
  preferredLocation: z.string().min(2, "Location is required."),
  moveInTimeline: z.enum([
    "6 months",
    "6-12 months",
    "1-2 years",
    "2+ years",
  ]),
  unitSize: z.string().min(1, "Unit size is required."),
});

type Suggestion = {
  name: string;
  compatibilityScore: number;
  reason: string;
};

export default function RegistrationPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [registrationSaved, setRegistrationSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      propertyPreference: "Buy",
      budget: "500000000",
      preferredLocation: "Jakarta Selatan",
      moveInTimeline: "6-12 months",
      unitSize: "120",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestions([]);
    setRegistrationSaved(false);
    setError(null);
    
    try {
      // First save the registration data
      const saveResult = await saveRegistrationData(values);
      if (saveResult.success) {
        setRegistrationSaved(true);
        console.log("Registration saved with ID:", saveResult.id);
      } else {
        console.error("Failed to save registration:", saveResult.error);
        setError(saveResult.error || "Failed to save registration");
        return;
      }

      // Then get suggestions
      const result = await getSuggestions({
        budget: values.budget,
        preferredLocation: values.preferredLocation,
        moveInTimeline: values.moveInTimeline,
      });
      if(result && result.suggestedMembers) {
        setSuggestions(result.suggestedMembers);
      }
    } catch (error) {
      console.error("Failed to process registration:", error);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <PhoneFrame>
      <PageHeader title="Registration" backLink="/" />
      <div className="flex-1 overflow-y-auto p-5">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your full name" {...field} />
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
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input 
                      type="email" 
                      placeholder="Enter your email address" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="propertyPreference"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Property Preference</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a preference" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Buy">Buy</SelectItem>
                      <SelectItem value="Long Lease">Long Lease</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget in IDR</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 500,000,000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="preferredLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Jakarta Selatan" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="moveInTimeline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Move-in Timeline</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a timeline" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="6 months">6 months</SelectItem>
                      <SelectItem value="6-12 months">6-12 months</SelectItem>
                      <SelectItem value="1-2 years">1-2 years</SelectItem>
                      <SelectItem value="2+ years">2+ years</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="unitSize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unit Size in sqm</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 120" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full font-bold"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {isLoading
                ? "Saving & Finding Members..."
                : "Create Account & Find Members"}
            </Button>
            {registrationSaved && (
              <p className="text-sm text-green-600 text-center mt-2">
                ✓ Registration saved successfully!
              </p>
            )}
            {error && (
              <p className="text-sm text-red-600 text-center mt-2">
                ✗ {error}
              </p>
            )}
          </form>
        </Form>
        {suggestions.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Suggested Group Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suggestions.map((member, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <Avatar>
                      <AvatarFallback>
                        {member.name.charAt(0)}
                        {member.name.split(" ")[1]?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-medium leading-none">
                          {member.name}
                        </p>
                        <div className="text-xs font-semibold text-primary">{member.compatibilityScore}%</div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {member.reason}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
               <Link href="/verify" className="w-full">
                <Button className="w-full mt-6">
                  Continue to Verification
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </PhoneFrame>
  );
}
