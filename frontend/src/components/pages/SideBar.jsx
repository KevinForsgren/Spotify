import {spotify_logo, home, search, playlist, plus_icon, heart_icon} from '@/assets/export'
import { Separator } from "@/components/ui/separator"

const nav_elements = [
    {title:'Home', src: home, id: 'home'},
    {title:'Search', src: search, id: 'search'},
    {title:'Your Library', src: playlist, id: 'yourLibrary'},
];

function nav_items(elements) {

    const listitems = elements.map((element, index) =>
        <li key={index} className='flex items-center mx-1 px-4 py-2 gap-5 text-white brightness-75 hover:brightness-100 hover:bg-zinc-800 hover:text-white rounded-sm hover:cursor-pointer' id={element.id}>
            <img src={element.src} alt="" className='w-6 h-6' />
            <span className='text-[14px]'>{element.title}</span>
        </li>
    )
    return <ul>{listitems}</ul>
}

export default function SideBar() {
    return (
        <aside className='bg-black gap-3 py-2 h-full' id='sidebar'>
            <div className='flex m-1 py-2 px-4 gap-3'>
                <img src={spotify_logo} alt="" className='w-32 h-10' />
            </div>

            { nav_items(nav_elements) }

            {/* separator */}
            <div className='px-2 m-3'>
                <Separator className={'border-zinc-800 border-b-2 '} />
            </div>

            <div className='text-zinc-400 font-bold'>
                <h1 className='m-1 px-4 pt-3 text-[12px]'>PLAYLISTS</h1>
                {/* Buttons */}

                <div className='mx-4 my-1 p-2 rounded-[3px] flex gap-4 items-center hover:text-white hover:bg-zinc-800 hover:cursor-pointer' id="create_playlist">
                    <div className='bg-stone-300 w-8 h-8 p-2'>
                        <img src={plus_icon} alt='plus_icon' />
                    </div>
                    <span className='text-[14px]'>{'Create Playlist'}</span>
                </div>

                <div className='mx-4 my-1 p-2 rounded-[3px] flex gap-4 items-center hover:text-white hover:bg-zinc-800 hover:cursor-pointer' id="liked_songs">
                    <div className={'bg-linear-to-br from-indigo-900 from-0% via-slate-500 via-75% to-neutral-400 to-100% w-8 h-8 p-2'}>
                        <img className='brightness-0 invert-100' src={heart_icon} alt="heart" />
                    </div>
                    <span className='text-[14px]'>{'Liked Songs'}</span>
                </div>
            </div>


            
        </aside>

    )
}
