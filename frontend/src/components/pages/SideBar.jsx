import {spotify_logo, home, search, playlist, plus_icon, heart_icon} from '@/assets'
import { Separator } from "@/components/ui/separator"

const nav_elements = [
    {title:'Home', src: home, id: 'home'},
    {title:'Search', src: search, id: 'search'},
    {title:'Your Library', src: playlist, id: 'yourLibrary'},
];

function nav_items(elements) {

    const listitems = elements.map(element =>
        <li className='flex items-center mx-1 px-4 py-2 gap-5 text-white brightness-75 hover:brightness-100 hover:bg-zinc-800 hover:text-white rounded-sm' id={element.id}>
            <img src={element.src} alt="key" className='w-6 h-6' />
            <span className='text-[14px]'>{element.title}</span>
        </li>
    )
    return <ul>{listitems}</ul>
}

function sectionButtons(plus_icon, heart_icon) {
    const playlistClass = 'bg-stone-300 w-8 h-8 p-2'

    const likedSongClass = 'bg-linear-to-br from-indigo-900 from-0% via-slate-500 via-75% to-neutral-400 to-100% w-8 h-8 p-2'

    const elements = [
        {id: 'create_playlist', image: plus_icon, alt_txt: 'plus_icon', text: 'Create Playlist', classes: playlistClass },
        {id: 'liked_songs', image: heart_icon, alt_txt: 'heart', text:'Liked Songs', classes: likedSongClass }
    ]

    const buttons = elements.map(element =>
    <div className='m-1 px-4 py-1 rounded-md flex gap-4 items-center hover:text-white hover:bg-zinc-800' id={element.id}>
        <div className={element.classes}>
            <img src={element.image} alt={element.alt_txt} />
        </div>
        <span className='text-[14px]'>{element.text}</span>
    </div>
    )

    return buttons
}

export default function SideBar() {
    return (
        <aside className='bg-black gap-3 py-2 h-full'>
            <div className='flex m-1 py-2 px-4 gap-3'>
                <img src={spotify_logo} alt="" className='w-32 h-10' />
            </div>

            { nav_items(nav_elements) }

            <div className='text-zinc-400 font-bold'>
                <h1 className='m-1 px-4 pt-3 text-[12px]'>PLAYLISTS</h1>
                {/* Buttons */}
                { sectionButtons(plus_icon, heart_icon) }
            </div>

            {/* separator */}
            <Separator className={'border-zinc-800 border-b-2 mx-5'} />

            <div className='w-57.5 h-57.5 bg-amber-50 mt-10'>

            </div>
        </aside>

    )
}
