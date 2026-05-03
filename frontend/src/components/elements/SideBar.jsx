import { spotify_logo } from '@/assets/export'
import { Separator } from "@/components/ui/separator"
import { NavElements, NavButtons } from "@/components/elements/export"

function navContent( login ) {
    // checks for login and if is login then show sidebar elements and buttons
    if ( login ) {
        return (
            <div>
                <NavElements />
                {/* separator */}
                <div className='px-2 m-3'>
                    <Separator className={'border-zinc-800 border-b-2 '} />
                </div>
                <NavButtons />
            </div>
        )
    }
    else {
        // Login button if not logged in
        return (
            <div className='w-full flex justify-center'>
                <button className="w-90% py-2 px-5 rounded-2xl m-3 bg-white text-black hover:cursor-pointer">
                    Login/Signup
                </button>
            </div>
            
        )
    }
}

export default function SideBar() {
    return (
        <aside className='bg-black gap-3 py-2 h-full' id='sidebar'>
            {/* Logo */}
            <div className='flex m-1 py-2 px-4 gap-3'>
                <img src={spotify_logo} alt="" className='w-32 h-10' />
            </div>

            { navContent("f") }

        </aside>
    )
}
