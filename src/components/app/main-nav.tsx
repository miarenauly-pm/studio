"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "1. Welcome" },
  { href: "/register", label: "2. Registration" },
  { href: "/verify", label: "3. KYC Verification" },
  { href: "/properties", label: "4. Property Listings" },
  { href: "/properties/1", label: "5. Property Details" },
  { href: "/payment/1", label: "6. Payment" },
  { href: "/groups/1", label: "7. Group Progress" },
  { href: "/groups/1/chat", label: "8. Group Chat" },
  { href: "/groups/1/final-payment", label: "9. Final Payment" },
  { href: "/groups/1/status", label: "10. Purchase Status" },
  { href: "/profile/post-purchase", label: "11. Post-Purchase" },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden lg:flex flex-col w-64 h-screen bg-card border-r p-4">
      <h2 className="text-xl font-headline font-bold mb-4 text-primary">
        ForgeAhead
      </h2>
      <ScrollArea className="flex-1">
        <div className="flex flex-col space-y-2 pr-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href} passHref>
              <Button
                variant={pathname === link.href ? "default" : "ghost"}
                className="w-full justify-start text-left"
              >
                {link.label}
              </Button>
            </Link>
          ))}
        </div>
      </ScrollArea>
    </nav>
  );
}
