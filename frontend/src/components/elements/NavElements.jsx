
import { home, search, playlist } from "@/assets/export";

const nav_elements = [
    {title:'Home', src: home, id: 'home'},
    {title:'Search', src: search, id: 'search'},
    {title:'Your Library', src: playlist, id: 'yourLibrary'},
];

export default function NavElements() {

    const listitems = nav_elements.map((element, index) =>
        <li key={index} className='flex items-center mx-1 px-4 py-2 gap-5 text-white brightness-75 hover:brightness-100 hover:bg-zinc-800 hover:text-white rounded-sm hover:cursor-pointer' id={element.id}>
            <img src={element.src} alt="" className='w-6 h-6' />
            <span className='text-[14px]'>{element.title}</span>
        </li>
    )
    return <ul>{listitems}</ul>
}