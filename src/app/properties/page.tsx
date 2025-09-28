import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockProperties } from "@/lib/data";
import { PropertyCard } from "@/components/app/property-card";
import { BottomNav } from "@/components/app/bottom-nav";
import Link from "next/link";

export default function PropertyListingsPage() {
  return (
    <PhoneFrame>
      <PageHeader title="Properties" />
      <div className="flex-1 overflow-y-auto">
        <ScrollArea className="h-full">
          <div className="p-5">
            <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex w-max space-x-4 pb-4">
                <Card className="w-[200px] shrink-0 bg-gradient-to-br from-green-600 to-green-800 text-white">
                  <CardHeader className="p-3">
                    <h3 className="text-sm font-semibold">
                      🎉 Sarah & 24 families got their dream homes
                    </h3>
                  </CardHeader>
                  <CardContent className="p-3 pt-0">
                    <p className="text-xs opacity-90">
                      Saved IDR 3.2B together • Now living in Pancoran
                    </p>
                    <p className="text-right text-xs opacity-80 mt-2 hover:underline cursor-pointer">
                      Read story →
                    </p>
                  </CardContent>
                </Card>
                <Card className="w-[200px] shrink-0 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                   <CardHeader className="p-3">
                    <h3 className="text-sm font-semibold">
                       📚 Learn Co-Op & Property Sharing
                    </h3>
                  </CardHeader>
                  <CardContent className="p-3 pt-0">
                     <p className="text-xs opacity-90">
                      Jan 28, 7 PM • Free
                    </p>
                    <div className="text-right mt-2">
                      <Button size="sm" variant="secondary" className="h-auto px-3 py-1 text-xs">Join</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <div className="space-y-4 mt-2">
              {mockProperties.map((property) => (
                 <Link href={`/properties/${property.id}`} key={property.id}>
                    <PropertyCard property={property} />
                 </Link>
              ))}
            </div>
          </div>
        </ScrollArea>
      </div>
      <BottomNav activeTab="properties" />
    </PhoneFrame>
  );
}
