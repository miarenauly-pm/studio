import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Banknote,
  Building2,
  ChevronDown,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PhoneFrame } from "@/components/app/phone-frame";
import { InfoCard } from "@/components/app/info-card";

export default function WelcomePage() {
  return (
    <PhoneFrame>
      <div className="flex h-full flex-col overflow-y-auto bg-card text-center">
        <div className="flex-1 p-5 pt-8">
          <span className="text-6xl" role="img" aria-label="house">
            🏡
          </span>
          <h1 className="mt-5 font-headline text-4xl font-bold text-foreground">
            ForgeAhead
          </h1>
          <p className="mx-auto mt-4 max-w-xs text-base leading-relaxed text-muted-foreground">
            Group together to buy properties that were previously out of reach
          </p>

          <div className="my-6 grid grid-cols-2 gap-2">
            <InfoCard
              icon={<Banknote className="h-6 w-6 text-yellow-700" />}
              title="Save 50%+"
              description="vs individual purchase"
              className="border-yellow-600 bg-yellow-100"
              titleClassName="text-yellow-800"
              descriptionClassName="text-yellow-700"
            />
            <InfoCard
              icon={<Building2 className="h-6 w-6 text-blue-700" />}
              title="From IDR 500M"
              description="flat start price"
              className="border-blue-600 bg-blue-100"
              titleClassName="text-blue-800"
              descriptionClassName="text-blue-700"
            />
            <InfoCard
              icon={<Users className="h-6 w-6 text-green-700" />}
              title="500+ Users"
              description="have joined"
              className="border-green-600 bg-green-100"
              titleClassName="text-green-800"
              descriptionClassName="text-green-700"
            />
            <InfoCard
              icon={<ShieldCheck className="h-6 w-6 text-purple-700" />}
              title="Group Guarantee"
              description="formation assured"
              className="border-purple-600 bg-purple-100"
              titleClassName="text-purple-800"
              descriptionClassName="text-purple-700"
            />
          </div>

          <Accordion
            type="single"
            collapsible
            className="my-4 w-full rounded-lg border bg-secondary/50 px-3"
          >
            <AccordionItem value="item-1" className="border-b-0">
              <AccordionTrigger className="py-3 text-sm font-semibold text-foreground hover:no-underline [&[data-state=open]>svg]:text-accent">
                <div className="flex items-center gap-2">
                  <span className="text-lg">❓</span>
                  <span>Why join ForgeAhead?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-3 text-left">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground">
                      💰 Affordability
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Group buying reduces costs by 60%. Start with just IDR 20M
                      instead of IDR 2B.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      🤝 Trusted Community
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      All members are verified. Join 500+ families who
                      successfully own properties together.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      ⚖️ Legal Protection
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Automated contracts, transparent process, and OJK-regulated
                      platform ensure your investment is safe.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="p-5 pt-0">
          <Link href="/register" className="w-full">
            <Button size="lg" className="w-full font-bold">
              Get Started
            </Button>
          </Link>
          <Link href="/properties" className="w-full">
            <Button
              size="lg"
              variant="secondary"
              className="mt-2 w-full font-bold"
            >
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </PhoneFrame>
  );
}
