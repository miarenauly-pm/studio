import Image from "next/image";
import { MapPin } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Property } from "@/lib/types";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PropertyCard({ property }: { property: Property }) {
  const progress = (property.fundedUnits / property.totalUnits) * 100;

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md hover:-translate-y-0.5">
      <div className="relative h-32 w-full">
        <Image
          src={property.imageUrl}
          alt={property.title}
          layout="fill"
          objectFit="cover"
          data-ai-hint={property.imageHint}
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold font-headline text-lg text-foreground">
          {property.title}
        </h3>
        <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
          <MapPin size={14} /> {property.location}
        </p>
        <p className="font-semibold text-primary mb-3">
          {formatCurrency(property.pricePerUnit)} per unit
        </p>
        <div className="flex justify-between items-center text-xs text-muted-foreground mb-1">
          <span>
            {property.fundedUnits}/{property.totalUnits} units
          </span>
          <span>{property.totalUnits - property.fundedUnits} spots left</span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </CardContent>
    </Card>
  );
}
