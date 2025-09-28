import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { BottomNav } from "@/components/app/bottom-nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { PostPurchaseServices } from "@/components/app/post-purchase-services";

export default function PostPurchasePage() {
  return (
    <PhoneFrame>
      <PageHeader title="Post-Purchase Services" backLink="/groups/1/status" />
      <ScrollArea className="flex-1">
        <div className="p-5">
          <h1 className="text-2xl font-bold font-headline">
            Continue Your Journey
          </h1>
          <p className="mt-1 text-sm text-muted-foreground mb-6">
            We're here to help you develop your property and maximize its
            potential.
          </p>

          <PostPurchaseServices />

          <div className="mt-6 space-y-2">
            <Button className="w-full">Explore Services</Button>
            <Button variant="secondary" className="w-full">
              Contact Support
            </Button>
          </div>
        </div>
      </ScrollArea>
      <BottomNav activeTab="profile" />
    </PhoneFrame>
  );
}
