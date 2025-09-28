import Link from "next/link";
import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Check, FileText, Download, ShieldCheck, Search, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/app/bottom-nav";

const CompletionStep = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="flex items-start gap-4">
    <Check className="h-5 w-5 mt-0.5 text-green-600 shrink-0" />
    <div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </div>
);

const DocumentButton = ({ children }: { children: React.ReactNode }) => (
    <Button variant="outline" className="w-full justify-start border-green-600 text-green-800 hover:bg-green-100 hover:text-green-900">
        <FileText className="h-4 w-4 mr-2" />
        {children}
    </Button>
)

export default function PurchaseStatusPage({ params }: { params: { id: string } }) {
  return (
    <PhoneFrame>
      <PageHeader title="Purchase Status" />
      <ScrollArea className="flex-1">
        <div className="p-5">
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-600 text-white">
              <Check size={40} />
            </div>
            <h1 className="mt-4 text-2xl font-bold font-headline">
              Purchase Completed!
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Congratulations! Your group has successfully purchased the property.
            </p>
          </div>

          <div className="my-6 space-y-4">
            <CompletionStep
              title="Sale & Purchase Agreement Signed"
              description="Legal entity created and registered"
            />
            <CompletionStep
              title="Payment Completed"
              description="All member contributions received"
            />
            <CompletionStep
              title="Land Purchase Executed"
              description="Property ownership transferred to co-op"
            />
            <CompletionStep
              title="Digital Certificate Issued"
              description="Secure digital proof of your ownership share"
            />
          </div>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <ShieldCheck className="text-primary"/> Digital Ownership Certificate
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="flex justify-between items-start">
                    <h4 className="font-semibold">Property Share Certificate</h4>
                    <Badge className="bg-green-600 hover:bg-green-700">Verified</Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                    <p>Certificate ID: MTH-001-08</p>
                    <p>Your Share: 1/8 (12.5% ownership)</p>
                </div>
                 <p className="text-xs text-muted-foreground italic">Secured by digital technology • Tamper-proof record</p>
                <div className="flex gap-2 pt-2">
                    <Button variant="secondary" className="flex-1"><Search className="h-4 w-4 mr-2" />Verify</Button>
                    <Button variant="outline" className="flex-1 text-accent border-accent hover:bg-accent/10 hover:text-accent"><Send className="h-4 w-4 mr-2" />Transfer</Button>
                </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
             <CardHeader><CardTitle className="text-base">Available Documents</CardTitle></CardHeader>
             <CardContent className="space-y-2">
                <DocumentButton>Download Land Ownership Certificate (SHM)</DocumentButton>
                <DocumentButton>Download Co-Op Membership Certificate</DocumentButton>
                <DocumentButton>Download Digital Certificate / Tokens</DocumentButton>
             </CardContent>
          </Card>

          <Link href="/profile/post-purchase" passHref>
            <Button className="w-full mt-6">View Post-Purchase Services</Button>
          </Link>
        </div>
      </ScrollArea>
      <BottomNav activeTab="groups" />
    </PhoneFrame>
  );
}
