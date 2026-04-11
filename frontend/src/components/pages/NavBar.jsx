import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger
} from "@/components/ui/drawer.jsx"

import { spotify_logo, hamburger_icon, close } from "@/assets/export"


export default function NavBar() {
    return (
        <div className="w-full h-15 flex justify-between bg-black">
            <div className='flex m-1 py-2 px-4 gap-3'>
                <img src={spotify_logo} alt="" className='w-25' />
            </div>

                    

            <Drawer direction="right">
                <DrawerTrigger asChild>
                    <button className="bg-zinc-800 mx-4 my-3 px-2 rounded-[10px]">
                        <img src={hamburger_icon} alt="hamburger" />
                    </button>
                </DrawerTrigger>
                <DrawerContent className={'bg-zinc-900 border-zinc-800 text-white p-2  w-full'}>
                    <DrawerClose asChild>
                        <button className="flex justify-end hover:brightness-110">
                            <span className="group bg-zinc-800 my-2 mx-4 p-1 px-2 rounded-[6px]">
                                <img src={hamburger_icon} alt="hamburger" className="group-hover:hidden" />
                                <img src={close} alt="hamburger" className="hidden group-hover:flex invert-100" />
                            </span>
                        </button>
                    </DrawerClose>
                    Something
                </DrawerContent>
            </Drawer>
        </div>
    )
}