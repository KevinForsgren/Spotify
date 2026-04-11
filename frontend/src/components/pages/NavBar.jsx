import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { spotify_logo } from "@/assets/export"

export default function NavBar() {
    return (
        <div className="flex ">
            <div>
                <img src={spotify_logo} alt="logo" />
            </div>            

            <Drawer direction="right">
            <DrawerTrigger asChild>
                <Button variant="outline">Scrollable Content</Button>
            </DrawerTrigger>
            <DrawerContent>
                <DrawerHeader>
                <DrawerTitle>Move Goal</DrawerTitle>
                <DrawerDescription>Set your daily activity goal.</DrawerDescription>
                </DrawerHeader>
                Something
                <DrawerFooter>
                <Button>Submit</Button>
                <DrawerClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DrawerClose>
                </DrawerFooter>
            </DrawerContent>
            </Drawer>
        </div>
    )
}