import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, AlertTriangle } from "lucide-react";
import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";

const VerificationStep = ({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) => (
  <div className="flex items-center gap-4 rounded-lg border bg-secondary/30 p-4">
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
      {step}
    </div>
    <div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </div>
);

export default function VerificationPage() {
  return (
    <PhoneFrame>
      <PageHeader title="Verification" backLink="/register" />
      <div className="flex-1 overflow-y-auto p-5 text-center">
        <h1 className="text-2xl font-bold font-headline text-foreground">
          Complete Your Verification
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Identity verification helps you get better bank financing rates and
          shows you're a serious member.
        </p>

        <Badge variant="secondary" className="my-4">
          <Shield className="mr-1.5 h-3 w-3" /> Regulated by OJK Indonesia
        </Badge>

        <div className="space-y-3 text-left">
          <VerificationStep
            step={1}
            title="Upload National ID"
            description="Take a photo of your KTP"
          />
          <VerificationStep
            step={2}
            title="Identity Verification"
            description="We verify with government database"
          />
          <VerificationStep
            step={3}
            title="Face Verification"
            description="Take a selfie to confirm identity"
          />
        </div>

        <Accordion
          type="single"
          collapsible
          className="my-5 w-full rounded-lg border border-accent/50 bg-accent/10 px-3"
        >
          <AccordionItem value="item-1" className="border-b-0">
            <AccordionTrigger className="py-3 font-semibold text-accent hover:no-underline">
              ✅ Why verify? Tap to learn
            </AccordionTrigger>
            <AccordionContent className="pb-3 text-accent/90">
              • Better rates • Priority access • Build trust • Fast approvals
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="space-y-2">
          <Link href="/properties" className="w-full">
            <Button className="w-full font-bold">Start Verification</Button>
          </Link>
          <Link href="/properties" className="w-full">
            <Button variant="secondary" className="w-full font-bold">
              Skip for Now
            </Button>
          </Link>
        </div>

        <Alert variant="destructive" className="mt-5 bg-orange-100 border-orange-300 text-orange-800 [&>svg]:text-orange-800 text-left">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle className="font-semibold">Warning</AlertTitle>
          <AlertDescription>
            Without verification, you can only browse properties and express
            interest.
          </AlertDescription>
        </Alert>
      </div>
    </PhoneFrame>
  );
}
