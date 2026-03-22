import logo from '@/assets/icons/logo.svg'
import home from '@/assets/icons/home.svg'
import search from '@/assets/icons/search_icon.svg'
import playlist from '@/assets/icons/playlist.svg'

const elements = [
    {title:'Home', src: home},
    {title:'Search', src: search},
    {title:'Your Library', src: playlist},
];

function list_item(elements) {

    const listitems = elements.map(element =>
        <li className='flex p-2 py-1 text-zinc-400 hover:bg-zinc-800 hover:text-white mx-1 gap-3 rounded-[5px]'>
            <img src={element.src} alt="key" className='w-4' />
            <span className='font-bold'>{element.title}</span>
        </li>
    )
    return <ul>{listitems}</ul>
}

export default function SideBar() {
    return (
        <div className='bg-black'>
            <div className='flex p-2 gap-1'>
                <img src={logo} alt="" />
                <span className='text-white text-2xl'>Spotify</span>
            </div>
            { list_item(elements) }

        </div>

    )
}
