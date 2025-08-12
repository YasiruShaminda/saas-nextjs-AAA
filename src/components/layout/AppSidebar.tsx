
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Waypoints,
  Settings,
  BookUser,
  Share2,
  Users,
  Database,
  Network,
  Users2,
  CreditCard,
  FlaskConical,
  Building2,
  FileText,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

const Logo = () => (
    <div className="flex items-center justify-center size-10 bg-primary/10 rounded-lg">
      <Waypoints className="size-6 text-primary" />
    </div>
);

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/sessions', label: 'Active Sessions', icon: Users },
  { href: '/clients', label: 'Clients', icon: Network },
  { href: '/subscribers', label: 'Subscribers', icon: Users2 },
  { href: '/organizations', label: 'Organizations', icon: Building2 },
  { href: '/database', label: 'Database', icon: Database },
  { href: '/workflows', label: 'Workflow Designer', icon: Waypoints },
  { href: '/profiles', label: 'Profiles', icon: FileText },
  { href: '/testing', label: 'Testing', icon: FlaskConical },
  { href: '/vendors', label: 'Vendor Profiles', icon: BookUser },
  { href: '/billing', label: 'Billing', icon: CreditCard },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const isCollapsed = state === 'collapsed';

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3 p-2">
            <Logo />
            <h1 className="font-headline text-lg font-semibold text-foreground group-data-[collapsible=icon]:hidden">
            AAA Forge
            </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <Button variant="outline" className="w-full justify-center">
          <Share2 className="size-4" />
          <span className="group-data-[collapsible=icon]:hidden ml-2">Share Feedback</span>
        </Button>
      </SidebarFooter>
    </>
  );
}
