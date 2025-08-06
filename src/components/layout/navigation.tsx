"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Package, LayoutDashboard, Building2, Users, FileSliders, Router, Settings, CreditCard } from "lucide-react"
import { SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/organizations", label: "Organizations", icon: Building2 },
  { href: "/subscribers", label: "Subscribers", icon: Users },
  { href: "/profiles", label: "Profiles", icon: FileSliders },
  { href: "/clients", label: "Clients", icon: Router },
]

const settingsItems = [
    { href: "/settings", label: "Settings", icon: Settings },
    { href: "/billing", label: "Billing", icon: CreditCard },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Package className="w-8 h-8 text-primary" />
          <div className="flex flex-col">
            <h2 className="text-lg font-bold tracking-tighter font-headline">AAA SaaS</h2>
            <p className="text-xs text-muted-foreground">Radius Platform</p>
          </div>
        </div>
      </SidebarHeader>
      
      <div className="flex flex-col justify-between flex-1">
        <SidebarMenu className="p-2">
            {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                    <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                    <a>
                        <item.icon />
                        <span>{item.label}</span>
                    </a>
                    </SidebarMenuButton>
                </Link>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>

        <div className="p-2">
            <Separator className="my-2"/>
            <SidebarMenu>
                {settingsItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                    <Link href={item.href} legacyBehavior passHref>
                        <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                        <a>
                            <item.icon />
                            <span>{item.label}</span>
                        </a>
                        </SidebarMenuButton>
                    </Link>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </div>
      </div>
    </>
  )
}
