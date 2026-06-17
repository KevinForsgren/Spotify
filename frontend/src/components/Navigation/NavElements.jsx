
import { home, playlist } from "@/assets/export";
import { Search } from "lucide-react";
import { Link } from "react-router";

export default function NavElements() {

    return (
        <ul>
            <li className='text-white brightness-75 hover:brightness-100 hover:bg-zinc-800 hover:text-white rounded-sm hover:cursor-pointer'>
                <Link to={"/"} className="flex items-center mx-1 px-4 py-2 gap-5">
                    <img src={home} alt="" className='w-6 h-6' />
                    <span className='text-[14px]'>Home</span>
                </Link>
            </li>
            <li className='text-white brightness-75 hover:brightness-100 hover:bg-zinc-800 hover:text-white rounded-sm hover:cursor-pointer'>
                <div className="flex items-center mx-1 px-4 py-2 gap-5">
                    {/* <img src={search} alt="" className='w-6 h-6' /> */}
                    <Search />
                    <span className='text-[14px]'>Search</span>
                </div>
            </li>
            <li className='text-white brightness-75 hover:brightness-100 hover:bg-zinc-800 hover:text-white rounded-sm hover:cursor-pointer'>
                <Link to={"/playlists"} className="flex items-center mx-1 px-4 py-2 gap-5">
                    <img src={playlist} alt="" className='w-6 h-6' />
                    <span className='text-[14px]'>Playlist</span>
                </Link>
            </li>
        </ul>
    )
}