import { User } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CheckCircle2, Clock } from "lucide-react";

export function MemberList({ members }: { members: User[] }) {
    return (
        <div className="mt-6">
            <h3 className="font-semibold mb-2 text-foreground">Group Members</h3>
            <div className="divide-y rounded-lg border">
                {members.map(member => (
                    <div key={member.id} className="flex items-center gap-3 p-3">
                        <Avatar>
                            <AvatarFallback>{member.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="font-medium">{member.name}</p>
                            <div className="flex items-center gap-1.5 text-xs">
                                {member.status === 'Deposit Paid' 
                                    ? <CheckCircle2 className="h-3 w-3 text-green-600" /> 
                                    : <Clock className="h-3 w-3 text-yellow-600" />
                                }
                                <span className={member.status === 'Deposit Paid' ? 'text-green-700' : 'text-yellow-700'}>{member.status}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
