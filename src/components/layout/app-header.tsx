import { SidebarTrigger } from "@/components/ui/sidebar"
import { UserNav } from "./user-nav"
import { RoleSwitcher } from "./role-switcher"

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm lg:h-[60px] lg:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="w-full flex-1">
          <RoleSwitcher />
        </div>
        <UserNav />
    </header>
  )
}
