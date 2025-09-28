import { getPropertyById } from "@/lib/data";
import { notFound } from "next/navigation";
import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Info } from "lucide-react";
import { PaymentOptions } from "@/components/app/payment-options";
import Link from "next/link";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

export default function PaymentPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id);

  if (!property) {
    notFound();
  }

  const depositAmount = property.details.landPrice * 0.05;

  return (
    <PhoneFrame>
      <PageHeader title="Payment Confirmation" backLink={`/properties/${property.id}`} />
      <ScrollArea className="flex-1">
        <div className="p-5">
          <h1 className="text-2xl font-bold font-headline">Pay Your Deposit</h1>
          <p className="text-muted-foreground mb-4">
            Secure your spot in the {property.title}
          </p>

          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-semibold">{property.title}</h3>
              <p className="text-sm text-muted-foreground">{property.location}</p>
            </CardContent>
          </Card>

          <Card className="mb-4 border-primary bg-primary/10">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-primary/80">Required Deposit</p>
              <p className="text-2xl font-bold text-primary my-1">{formatCurrency(depositAmount)}</p>
              <p className="text-xs text-primary/80">(5% of land price)</p>
            </CardContent>
          </Card>
          
          <Alert className="mb-4 border-orange-300 bg-orange-100 text-orange-900 [&>svg]:text-orange-900">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle className="font-semibold">Deposit Terms</AlertTitle>
            <AlertDescription>
                Refundable if group doesn't reach minimum members within 90 days.
            </AlertDescription>
          </Alert>

          <Link href={`/groups/1`} passHref>
            <Button className="w-full font-bold mb-6">Pay Deposit Now - {formatCurrency(depositAmount)}</Button>
          </Link>
          
          <div className="border-t pt-6">
            <h2 className="text-xl font-bold font-headline">Total Project Financing Plan</h2>
            <p className="text-muted-foreground mb-4 text-sm">How will you finance the complete property cost?</p>
            <PaymentOptions property={property} />
          </div>

        </div>
      </ScrollArea>
    </PhoneFrame>
  );
}
