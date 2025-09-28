import Image from "next/image";
import Link from "next/link";
import { Heart, CheckCircle2, XCircle, Clock } from "lucide-react";
import { getPropertyById } from "@/lib/data";
import { notFound } from "next/navigation";
import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

const InfoItem = ({ label, value }: { label: string; value: string | React.ReactNode }) => (
    <div className="flex flex-col">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="font-semibold text-foreground">{value}</span>
    </div>
);

export default function PropertyDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const property = getPropertyById(params.id);

  if (!property) {
    notFound();
  }

  const progress = (property.fundedUnits / property.totalUnits) * 100;
  const spotsRemaining = property.totalUnits - property.fundedUnits;
  const totalCost = property.details.landPrice + property.details.constructionCost + property.details.legalCost;

  return (
    <PhoneFrame>
      <PageHeader title="Property Details" backLink="/properties" />
      <ScrollArea className="flex-1">
        <div className="p-5">
          <div className="relative h-48 w-full overflow-hidden rounded-lg mb-4">
            <Image
              src={property.imageUrl}
              alt={property.title}
              layout="fill"
              objectFit="cover"
              data-ai-hint={property.imageHint}
            />
          </div>

          <h1 className="text-2xl font-bold font-headline">{property.title}</h1>
          <p className="text-muted-foreground mb-4">{property.location}</p>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">Price Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
                <div className="flex justify-between"><span>Land Purchase Price:</span> <span>{formatCurrency(property.details.landPrice)}</span></div>
                <div className="flex justify-between"><span>Construction Cost (est.):</span> <span>{formatCurrency(property.details.constructionCost)}</span></div>
                <div className="flex justify-between"><span>Legal Cost:</span> <span>{formatCurrency(property.details.legalCost)}</span></div>
                <div className="border-t my-2"></div>
                <div className="flex justify-between font-bold text-primary"><span>Total per Unit:</span> <span>{formatCurrency(totalCost)}</span></div>
            </CardContent>
          </Card>

           <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">Group Progress</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-2">{property.fundedUnits}/{property.totalUnits} units filled</p>
                <Progress value={progress} className="h-2 mb-2" />
                <p className="font-semibold text-accent">{spotsRemaining} spots remaining</p>
            </CardContent>
          </Card>

          <div className="my-6">
            <h3 className="text-lg font-semibold font-headline mb-3">Property Information</h3>
            <div className="grid grid-cols-2 gap-4">
                <InfoItem label="Land Size" value={`${property.details.landSize} sqm`} />
                <InfoItem label="Building Size" value={`${property.details.buildingSize} sqm`} />
                <InfoItem label="Stories" value={`${property.details.stories} floors`} />
                <InfoItem label="Certificate" value={property.details.certificate} />
                 <InfoItem label="Building Permits" value={property.details.buildingPermits ? <CheckCircle2 className="text-green-600" /> : <XCircle className="text-destructive" />} />
                <InfoItem label="Utilities" value={property.details.utilities ? <CheckCircle2 className="text-green-600" /> : <Clock className="text-yellow-600" />} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button variant="outline"><Heart className="mr-2 h-4 w-4" /> Add to Wishlist</Button>
            <Link href={`/payment/${property.id}`} className="w-full">
                <Button className="w-full font-bold">Join Queue - Pay {formatCurrency(property.details.landPrice * 0.05)}</Button>
            </Link>
          </div>
        </div>
      </ScrollArea>
    </PhoneFrame>
  );
}
