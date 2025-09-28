import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getGroupById, getPropertyById } from "@/lib/data";
import { notFound } from "next/navigation";
import { BottomNav } from "@/components/app/bottom-nav";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

const CompletionStep = ({
  status,
  title,
  description,
}: {
  status: "done" | "pending";
  title: string;
  description: string;
}) => (
  <div className="flex items-start gap-4">
    {status === "done" ? (
      <Check className="h-5 w-5 mt-0.5 text-green-600" />
    ) : (
      <Clock className="h-5 w-5 mt-0.5 text-orange-500" />
    )}
    <div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </div>
);

export default function FinalPaymentPage({ params }: { params: { id: string } }) {
  const group = getGroupById(params.id);
  if (!group) notFound();

  const property = getPropertyById(group.propertyId);
  if (!property) notFound();

  const landPrice = property.details.landPrice;
  const depositPaid = landPrice * 0.05;
  const remainingBalance = landPrice - depositPaid;
  const otherCosts = property.details.constructionCost + property.details.legalCost;

  return (
    <PhoneFrame>
      <PageHeader title="Final Payment" />
      <ScrollArea className="flex-1">
        <div className="p-5">
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-3xl">
              🎉
            </div>
            <h1 className="mt-4 text-2xl font-bold font-headline">
              Group Formation Complete!
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              All {property.totalUnits} members have joined. Time to proceed with the final land payment.
            </p>
          </div>

          <div className="my-6 space-y-4">
            <CompletionStep
              status="done"
              title={`Group Formed (${property.totalUnits}/${property.totalUnits} members)`}
              description="All members confirmed and verified"
            />
            <CompletionStep
              status="done"
              title="Pre-Purchase Agreement Signed"
              description="All members have digitally signed"
            />
            <CompletionStep
              status="pending"
              title="Final Land Payment Pending"
              description="Land purchase balance due within 30 days"
            />
          </div>

          <Card className="mb-4">
            <CardHeader><CardTitle className="text-base">Land Purchase Payment</CardTitle></CardHeader>
            <CardContent className="text-sm space-y-1">
                <div className="flex justify-between"><span>Total Land Price:</span> <span>{formatCurrency(landPrice)}</span></div>
                <div className="flex justify-between text-green-600"><span>Deposit Paid:</span> <span>- {formatCurrency(depositPaid)}</span></div>
                <div className="border-t my-2"></div>
                <div className="flex justify-between font-bold text-primary"><span>Remaining Balance:</span> <span>{formatCurrency(remainingBalance)}</span></div>
                <p className="text-xs text-muted-foreground italic pt-2">*Construction & legal costs ({formatCurrency(otherCosts)}) to be arranged separately.</p>
            </CardContent>
          </Card>
          
          <Accordion type="single" collapsible className="w-full bg-secondary/30 rounded-lg px-2 border">
            <AccordionItem value="item-1" className="border-0">
              <AccordionTrigger className="text-sm font-semibold hover:no-underline">📋 Terms & Conditions</AccordionTrigger>
              <AccordionContent className="space-y-4 text-xs">
                <div>
                  <h4 className="font-bold text-foreground">🛡️ Group Formation Guarantee</h4>
                  <p className="text-muted-foreground">Groups are never cancelled, only postponed. New members assigned within 30-90 days if needed.</p>
                </div>
                <div>
                  <h4 className="font-bold text-orange-600">⏰ Payment Deadline</h4>
                  <p className="text-muted-foreground">Please wire the remaining balance of {formatCurrency(remainingBalance)} within 30 days (by March 15, 2025) to secure land ownership.</p>
                </div>
                 <div>
                  <h4 className="font-bold text-primary">💳 Payment Instructions</h4>
                  <p className="text-muted-foreground">Wire transfer details and payment instructions have been sent to your registered email address.</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>


          <div className="mt-6 space-y-2">
            <Link href={`/groups/${group.id}/status`} passHref>
              <Button className="w-full">View Wire Transfer Details</Button>
            </Link>
            <Button variant="secondary" className="w-full">Contact Agent for Payment Issues</Button>
          </div>

        </div>
      </ScrollArea>
      <BottomNav activeTab="groups" />
    </PhoneFrame>
  );
}
