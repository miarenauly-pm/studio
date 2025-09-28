"use client";

import Link from "next/link";
import { Home, Users, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";

type NavItemProps = {
  href: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
};

const NavItem = ({ href, icon, label, isActive }: NavItemProps) => (
  <Link
    href={href}
    className={cn(
      "flex flex-1 flex-col items-center justify-center gap-1 p-2 text-xs",
      isActive ? "text-primary" : "text-muted-foreground",
      "hover:text-primary transition-colors"
    )}
  >
    {icon}
    <span>{label}</span>
  </Link>
);

export function BottomNav({
  activeTab,
}: {
  activeTab: "properties" | "groups" | "wishlist" | "profile";
}) {
  const navItems = [
    {
      href: "/properties",
      icon: <Home size={20} />,
      label: "Properties",
      key: "properties",
    },
    {
      href: "/groups/1",
      icon: <Users size={20} />,
      label: "My Groups",
      key: "groups",
    },
    {
      href: "#",
      icon: <Heart size={20} />,
      label: "Wishlist",
      key: "wishlist",
    },
    {
      href: "/profile/post-purchase",
      icon: <User size={20} />,
      label: "Profile",
      key: "profile",
    },
  ];

  return (
    <div className="flex h-16 shrink-0 border-t bg-card">
      {navItems.map((item) => (
        <NavItem
          key={item.key}
          href={item.href}
          icon={item.icon}
          label={item.label}
          isActive={activeTab === item.key}
        />
      ))}
    </div>
  );
}
