"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Property } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import Link from "next/link";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

const banks = [
  { name: "BCA", rate: "7.5%-8.5% p.a." },
  { name: "Bank Mandiri", rate: "7.75%-8.75% p.a." },
  { name: "BNI", rate: "7.25%-8.25% p.a." },
  { name: "BRI", rate: "7.5%-8.5% p.a." },
];

const BankCard = ({ name, rate, isSelected, onSelect }: { name: string, rate: string, isSelected: boolean, onSelect: () => void }) => (
    <div onClick={onSelect} className={cn("rounded-lg border p-3 text-center cursor-pointer transition-colors", isSelected ? "bg-primary/10 border-primary" : "bg-card hover:bg-secondary")}>
        <h4 className="font-semibold text-sm">{name}</h4>
        <p className="text-xs text-muted-foreground">{rate}</p>
    </div>
);

export function PaymentOptions({ property }: { property: Property }) {
  const [financingMethod, setFinancingMethod] = useState("cash");
  const [selectedBank, setSelectedBank] = useState<string | null>(null);

  const totalPropertyCost = property.details.landPrice + property.details.constructionCost;
  const landPurchaseBalance = property.details.landPrice * 0.95;

  return (
    <div>
      <Card className="mb-4">
        <CardHeader>
          <CardTitle className="text-base">Total Cost Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-1">
          <div className="flex justify-between"><span>Land Purchase Price:</span> <span>{formatCurrency(property.details.landPrice)}</span></div>
          <div className="flex justify-between"><span>Construction Cost (est.):</span> <span>{formatCurrency(property.details.constructionCost)}</span></div>
          <div className="border-t my-2"></div>
          <div className="flex justify-between font-bold text-foreground"><span>Total Property Cost:</span> <span>{formatCurrency(totalPropertyCost)}</span></div>
        </CardContent>
      </Card>
      
      <div className="space-y-2 mb-4">
        <label className="text-sm font-medium">Financing Method for Total Cost</label>
        <Select value={financingMethod} onValueChange={setFinancingMethod}>
          <SelectTrigger>
            <SelectValue placeholder="Select financing method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cash">Cash Payment (Self-funded)</SelectItem>
            <SelectItem value="bank">Bank Financing</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {financingMethod === 'bank' && (
        <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Choose Your Bank Partner</h4>
            <div className="grid grid-cols-2 gap-2">
                {banks.map(bank => (
                    <BankCard 
                        key={bank.name}
                        name={bank.name} 
                        rate={bank.rate} 
                        isSelected={selectedBank === bank.name} 
                        onSelect={() => setSelectedBank(bank.name)} 
                    />
                ))}
            </div>
            <Button className="w-full" disabled={!selectedBank}>
                {selectedBank ? `Contact ${selectedBank} for Pre-Approval` : 'Select a bank to get pre-approval'}
            </Button>
        </div>
      )}

      {financingMethod === 'cash' && (
          <div className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Payment Schedule</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground text-xs">1</div>
                        <div>
                            <h5 className="font-semibold text-sm">Deposit Payment</h5>
                            <p className="text-xs text-muted-foreground">Pay {formatCurrency(property.details.landPrice * 0.05)} deposit now to secure your spot</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-accent-foreground text-xs">2</div>
                        <div>
                            <h5 className="font-semibold text-sm">Land Purchase Payment</h5>
                            <p className="text-xs text-muted-foreground">Pay remaining {formatCurrency(landPurchaseBalance)} when group is complete (within 30 days)</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-600 font-bold text-white text-xs">3</div>
                        <div>
                            <h5 className="font-semibold text-sm">Construction Payment</h5>
                            <p className="text-xs text-muted-foreground">Pay {formatCurrency(property.details.constructionCost)} construction cost in installments during building (typically 12-18 months)</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
             <Alert className="bg-green-100 border-green-300 text-green-900 [&>svg]:text-green-900">
                <Info className="h-4 w-4" />
                <AlertTitle className="font-semibold">Cash Payment Benefits</AlertTitle>
                <AlertDescription className="text-xs">
                    No interest charges • Faster ownership transfer • Priority in construction scheduling • Potential discounts
                </AlertDescription>
            </Alert>
            <Link href={`/groups/1`} passHref>
              <Button className="w-full">Proceed with Cash Payment Plan</Button>
            </Link>
          </div>
      )}

       <Alert className="mt-4">
          <Info className="h-4 w-4" />
          <AlertTitle className="font-semibold">Note</AlertTitle>
          <AlertDescription>
            The financing method is for planning purposes. You'll arrange the full payment when the group is complete.
          </AlertDescription>
        </Alert>

    </div>
  );
}
