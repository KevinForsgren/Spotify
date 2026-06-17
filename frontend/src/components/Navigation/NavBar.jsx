import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerTrigger,
} from "@/components/Ui/drawer.jsx";
import { Separator } from "@/components/Ui/separator";
import { spotify_logo } from "@/assets/export";
import { X, Menu } from "lucide-react"
import { NavElements, NavButtons } from "@/components/Navigation";
import { Link } from 'react-router'

function drawerContent(login) {
    // checks for login and if is login then show navbar elements and buttons
    if (login) {
        return (
            <div className="w-80% py-2 rounded-2xl m-3">
                <NavElements />
                <div className="px-2 m-3">
                    <Separator className={"border-zinc-800 border-b-2 "} />
                </div>
                <NavButtons />
            </div>
        );
    } else {
        // Login button if not logged in
        return (
            <Link to={"auth"} className="w-80% py-2 rounded-2xl m-3 bg-white text-black text-center text-xl">
                Login/Signup
            </Link>
        );
    }
}

export default function NavBar() {
    return (
        <div className="w-80% h-15 flex justify-between bg-black">
            <Link to={"/"} className="flex m-1 py-2 px-4 gap-3">
                <img src={spotify_logo} alt="" className="w-25" />
            </Link>

            {/* Drawer for small devices */}
            <Drawer direction="right">
                {/* Button that trigger drawer */}
                <DrawerTrigger asChild>
                    <button className="bg-zinc-800 mx-4 my-3 px-2 rounded-[10px]">
                        <Menu fill="white" stroke="white" />
                    </button>
                </DrawerTrigger>
                {/* Drawer content are here */}
                <DrawerContent
                    className={
                        "bg-zinc-900 border-zinc-800 text-white p-2 w-full"
                    }
                >
                    {/* Button that closes drawer */}
                    <DrawerClose asChild>
                        <button className="flex justify-end hover:brightness-110">
                            <span className="bg-zinc-800 my-2 mx-4 p-1 px-2 rounded-[6px]">
                                <X fill="white" />
                            </span>
                        </button>
                    </DrawerClose>
                    {drawerContent("")}
                </DrawerContent>
            </Drawer>
        </div>
    );
}
