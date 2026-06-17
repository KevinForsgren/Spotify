import { Plus, Heart } from 'lucide-react'
import { Link } from "react-router";

export default function NavButtons() {
    return (
        <div className='text-zinc-400 font-bold'>
            <h1 className='m-1 px-4 pt-3 text-[12px]'>PLAYLISTS</h1>
            {/* Buttons */}

            <div className='mx-4 my-1 p-2 rounded-[3px] flex gap-4 items-center hover:text-white hover:bg-zinc-800 hover:cursor-pointer'>
                <div className='bg-stone-300 w-8 h-8 p-2 flex justify-center items-center'>
                    <Plus fill="back" stroke="black"/>
                </div>
                <span className='text-[14px]'>{'Create Playlist'}</span>
            </div>

            <Link to={"/liked"} className='mx-4 my-1 p-2 rounded-[3px] flex gap-4 items-center hover:text-white hover:bg-zinc-800 hover:cursor-pointer'>
                <div className={'flex items-center justify-center bg-linear-to-br from-indigo-900 from-0% via-slate-500 via-75% to-neutral-400 to-100% w-8 h-8 p-2'}>
                    <Heart fill="white" />
                </div>
                <span className='text-[14px]'>{'Liked Songs'}</span>
            </Link>
        </div>
    )
}