'use client';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
  SidebarGroupLabel,
  useSidebar,
} from '@/components/ui/sidebar';
import { SheetTitle } from '@/components/ui/sheet';
import { usePathname } from 'next/navigation';
import { navItems, aiNavItems } from '@/lib/data';
import Link from 'next/link';
import { KindiCoreAILogo } from '../icons';

export function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
            <KindiCoreAILogo className="w-8 h-8 text-primary" />
            <span className="text-lg font-semibold font-headline">KindiCoreAI</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarGroupLabel>Menú Principal</SidebarGroupLabel>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label} onClick={() => setOpenMobile(false)}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
          <SidebarSeparator />
           <SidebarGroupLabel>Herramientas IA</SidebarGroupLabel>
          {aiNavItems.map((item) => (
            <SidebarMenuItem key={item.label} onClick={() => setOpenMobile(false)}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {/* Can add user info or settings link here */}
      </SidebarFooter>
    </>
  );
}
