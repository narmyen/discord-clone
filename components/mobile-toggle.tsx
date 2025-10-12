import { Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from './ui/sheet'
import { Button } from './ui/button'
import NavigationSidebar from './navigation/navigation-sidebar'
import ServerSidebar from './server/server-sidebar'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'

const MobileToggle = ({
  serverId
}: {
  serverId: string
}) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="p-0 m-0 flex flex-row gap-0"
      >
        <VisuallyHidden>
          <SheetTitle>Mobile Menu</SheetTitle>
        </VisuallyHidden>

        <div className="w-[72px] flex-shrink-0">
          <NavigationSidebar />
        </div>

        <div className="w-100 flex-1 overflow-y-auto">
          <ServerSidebar serverId={serverId} />
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MobileToggle
