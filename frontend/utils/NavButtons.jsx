import { plus_icon, heart_icon } from "@/assets/export";


export default function NavButtons() {
    return (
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
    )
}