import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import Image from "next/image"
import { UserProfileDialog } from "./user-profile-dialog"

export function UserNav() {
    const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-9 w-9">
            {userAvatar && <Image src={userAvatar.imageUrl} alt="User avatar" width={40} height={40} data-ai-hint={userAvatar.imageHint} />}
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-background/80 backdrop-blur-lg border-border/30" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Coordinador</p>
            <p className="text-xs leading-none text-muted-foreground">
              coordinador@cmci.com
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <UserProfileDialog>
            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
              Perfil
            </DropdownMenuItem>
          </UserProfileDialog>
           <UserProfileDialog>
            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
              Ajustes
            </DropdownMenuItem>
          </UserProfileDialog>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Cerrar Sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
