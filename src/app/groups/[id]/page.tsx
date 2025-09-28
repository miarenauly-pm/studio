import { getGroupById, getPropertyById } from "@/lib/data";
import { notFound } from "next/navigation";
import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { BottomNav } from "@/components/app/bottom-nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { MemberList } from "@/components/app/member-list";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function GroupProgressPage({ params }: { params: { id: string } }) {
    const group = getGroupById(params.id);
    if (!group) notFound();

    const property = getPropertyById(group.propertyId);
    if (!property) notFound();

    const progress = (group.members.length / property.totalUnits) * 100;
    const spotsLeft = property.totalUnits - group.members.length;

    return (
        <PhoneFrame>
            <PageHeader title="Group Progress" />
            <ScrollArea className="flex-1">
                <div className="p-5">
                    <h1 className="text-2xl font-bold font-headline">{property.title} Group</h1>
                    <p className="text-muted-foreground mb-3">{group.members.length} of {property.totalUnits} members • {spotsLeft} spots left</p>
                    <Progress value={progress} className="h-2 mb-4" />

                    <Alert>
                        <Info className="h-4 w-4" />
                        <AlertTitle>Next Steps</AlertTitle>
                        <AlertDescription>
                            Group formation will complete when we reach {property.totalUnits} members. Estimated completion: 1-2 weeks.
                        </AlertDescription>
                    </Alert>

                    <MemberList members={group.members} />

                    <div className="mt-6 space-y-2">
                        <Link href={`/groups/${group.id}/chat`} passHref>
                            <Button className="w-full">Join Group Chat</Button>
                        </Link>
                         <Link href={`/groups/${group.id}/final-payment`} passHref>
                            <Button variant="secondary" className="w-full">Sign Pre-Purchase Agreement</Button>
                        </Link>
                    </div>
                </div>
            </ScrollArea>
            <BottomNav activeTab="groups" />
        </PhoneFrame>
    )
}
