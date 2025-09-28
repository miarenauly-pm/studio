"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

const contractors = [
  { name: "PT Graha Prima Builder", tier: "Premium", price: "IDR 2.2M/sqm", total: "IDR 198M", rating: 4.8, projects: 45 },
  { name: "CV Karya Mandiri", tier: "Standard", price: "IDR 1.8M/sqm", total: "IDR 162M", rating: 4.5, projects: 32 },
  { name: "PT Bangun Hemat", tier: "Budget", price: "IDR 1.5M/sqm", total: "IDR 135M", rating: 4.2, projects: 28 },
];

const p2pLenders = [
  { name: "Modalku", rate: "12.5% p.a.", details: "Fast approval • Up to IDR 2B" },
  { name: "Investree", rate: "13.2% p.a.", details: "Flexible terms • Up to IDR 1.5B" },
  { name: "Amartha", rate: "14.8% p.a.", details: "Quick disbursement • Up to IDR 1B" },
];

const bankLenders = [
    { name: "BCA", rate: "8.5% p.a.", details: "Prime rate • Up to IDR 5B" },
    { name: "Bank Mandiri", rate: "8.75% p.a.", details: "Government backed • Up to IDR 10B" },
    { name: "BNI", rate: "8.25% p.a.", details: "Competitive rate • Up to IDR 8B" },
    { name: "BRI", rate: "8.5% p.a.", details: "Rural specialist • Up to IDR 6B" },
];


const ServiceOptionCard = ({
  children, isSelected, onClick
}: { children: React.ReactNode, isSelected: boolean, onClick: () => void}) => (
    <div onClick={onClick} className={cn("rounded-lg border p-3 cursor-pointer transition-colors", isSelected ? "bg-primary/10 border-primary" : "bg-secondary/30 hover:bg-secondary")}>
        {children}
    </div>
)

export function PostPurchaseServices() {
    const [selectedContractor, setSelectedContractor] = useState<string | null>(null);
    const [lendingType, setLendingType] = useState<string>("");
    const [selectedLender, setSelectedLender] = useState<string | null>(null);

    return (
        <Accordion type="multiple" className="w-full space-y-3">
        <AccordionItem value="construction" className="border rounded-lg">
          <AccordionTrigger className="p-4 font-semibold text-base hover:no-underline">
            <span className="mr-2">🏗️</span> Construction Partners
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 space-y-3">
            {contractors.map(c => (
                <ServiceOptionCard key={c.name} isSelected={selectedContractor === c.name} onClick={() => setSelectedContractor(c.name)}>
                    <h4 className="font-semibold">{c.name}</h4>
                    <p className="text-xs text-muted-foreground">{c.tier} • {c.price} • Total {c.total}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-500" />
                        <span>{c.rating} ({c.projects} projects)</span>
                    </div>
                </ServiceOptionCard>
            ))}
            <div className="pt-2 space-y-2">
                <Button className="w-full" disabled={!selectedContractor}>{selectedContractor ? `Contact ${selectedContractor}` : 'Select a contractor'}</Button>
                <Button variant="secondary" className="w-full">Request Detailed Quotes</Button>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="lending" className="border rounded-lg">
          <AccordionTrigger className="p-4 font-semibold text-base hover:no-underline">
            <span className="mr-2">💰</span> Construction Lending
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 space-y-4">
             <Select value={lendingType} onValueChange={(value) => {setLendingType(value); setSelectedLender(null);}}>
                <SelectTrigger>
                    <SelectValue placeholder="Select lending type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="p2p">P2P Lending</SelectItem>
                    <SelectItem value="bank">Bank Partners</SelectItem>
                </SelectContent>
            </Select>

            {lendingType === 'p2p' && (
                <div className="space-y-2">
                     {p2pLenders.map(l => (
                        <ServiceOptionCard key={l.name} isSelected={selectedLender === l.name} onClick={() => setSelectedLender(l.name)}>
                             <h4 className="font-semibold">{l.name}</h4>
                             <p className="text-xs text-muted-foreground">{l.rate} • {l.details}</p>
                        </ServiceOptionCard>
                     ))}
                </div>
            )}
            {lendingType === 'bank' && (
                <div className="space-y-2">
                     {bankLenders.map(l => (
                        <ServiceOptionCard key={l.name} isSelected={selectedLender === l.name} onClick={() => setSelectedLender(l.name)}>
                             <h4 className="font-semibold">{l.name}</h4>
                             <p className="text-xs text-muted-foreground">{l.rate} • {l.details}</p>
                        </ServiceOptionCard>
                     ))}
                </div>
            )}

            {lendingType && (
                 <div className="pt-2 space-y-2">
                    <Button className="w-full" disabled={!selectedLender}>{selectedLender ? `Apply with ${selectedLender}`: 'Select a lender'}</Button>
                    <Button variant="secondary" className="w-full">Compare All Options</Button>
                 </div>
            )}

          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="title" className="border rounded-lg">
          <AccordionTrigger className="p-4 font-semibold text-base hover:no-underline">
            <span className="mr-2">📋</span> Title Certificate Upgrade
          </AccordionTrigger>
        </AccordionItem>
        <AccordionItem value="management" className="border rounded-lg">
          <AccordionTrigger className="p-4 font-semibold text-base hover:no-underline">
            <span className="mr-2">🏢</span> Property Management
          </AccordionTrigger>
        </AccordionItem>
         <AccordionItem value="legal" className="border rounded-lg">
          <AccordionTrigger className="p-4 font-semibold text-base hover:no-underline">
            <span className="mr-2">⚖️</span> Legal Support
          </AccordionTrigger>
        </AccordionItem>
         <AccordionItem value="resale" className="border rounded-lg mb-0">
          <AccordionTrigger className="p-4 font-semibold text-base hover:no-underline">
            <span className="mr-2">💼</span> Resale Assistance
          </AccordionTrigger>
        </AccordionItem>

      </Accordion>
    );
}
