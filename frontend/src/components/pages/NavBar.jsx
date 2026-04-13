import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger
} from "@/components/ui/drawer.jsx"
import { Separator } from "@/components/ui/separator"
import { spotify_logo, hamburger_icon, close } from "@/assets/export"
import { SideBar } from "./export"
import { NavElements, NavButtons } from "@/components/elements/export"

function drawerContent( login ) {
    // checks for login and if is login then show navbar elements and buttons
    if ( login ) {
        return (
            <div className="w-80% py-2 rounded-2xl m-3">
                <NavElements />
                <div className='px-2 m-3'>
                    <Separator className={'border-zinc-800 border-b-2 '} />
                </div>
                <NavButtons />
            </div>
            
        )
    }
    else{
        // Login button if not logged in
        return (
            <button className="w-80% py-2 rounded-2xl m-3 bg-white text-black">
                Login/Signup
            </button>
        )
        
    }
}

export default function NavBar() {
    return (
        <div className="w-80% h-15 flex justify-between bg-black">
            <div className='flex m-1 py-2 px-4 gap-3'>
                <img src={spotify_logo} alt="" className='w-25' />
            </div> 

            {/* Drawer for small devices */}
            <Drawer direction="right">
                {/* Button that trigger drawer */}
                <DrawerTrigger asChild>
                    <button className="bg-zinc-800 mx-4 my-3 px-2 rounded-[10px]">
                        <img src={hamburger_icon} alt="hamburger" />
                    </button>
                </DrawerTrigger>
                {/* Drawer content are here */}
                <DrawerContent className={'bg-zinc-900 border-zinc-800 text-white p-2 w-full'}>
                    {/* Button that closes drawer */}
                    <DrawerClose asChild>
                        <button className="flex justify-end hover:brightness-110">
                            <span className="bg-zinc-800 my-2 mx-4 p-1 px-2 rounded-[6px]">
                                <img src={close} alt="close" className="invert-100" />
                            </span>
                        </button>
                    </DrawerClose>
                    { drawerContent("") }
                </DrawerContent>
            </Drawer>
        </div>
    )
}