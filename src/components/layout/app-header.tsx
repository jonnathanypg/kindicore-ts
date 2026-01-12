import { SidebarTrigger } from "@/components/ui/sidebar"
import { UserNav } from "./user-nav"
import { RoleSwitcher } from "./role-switcher"
import { ClientOnly } from "./client-only";
import { ThemeSwitcher } from "./theme-switcher";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border/20 bg-background/20 px-4 backdrop-blur-lg lg:h-[60px] lg:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="w-full flex-1">
          <ClientOnly>
            <RoleSwitcher />
          </ClientOnly>
        </div>
        <ThemeSwitcher />
        <ClientOnly>
          <UserNav />
        </ClientOnly>
    </header>
  )
}
