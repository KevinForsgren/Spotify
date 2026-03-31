
function CreateCard() {
    // const fluff = 0

    return (
        <div className="w-47.5 h-67.5 mx-4 flex flex-col justify-center items-center gap-5 hover:bg-zinc-800 rounded-[5px]">
            <div className="w-39.5 h-39.5 bg-white"></div>
            <div className="w-39.5 gap-2">
                <div className="text-[16px] hover:underline">Heading</div>
                <div className="text-zinc-400 text-[14px]">Content</div>
            </div>
        </div>
    )
}

function CreatePlaylist() {
    // const fluff = 0

    return (
        <div className="flex bg-zinc-800 w-[343px] h-21 rounded-[5px] m-4">
            <div className="w-21 h-21 rounded-l-[5px] bg-neutral-700"></div>
            <div className="flex p-3 items-center text-[16px] hover:underline"><p>Something</p></div>
        </div>
    )
}


export default function Hero() {
    return (
        <div className="bg-linear-to-b from-zinc-800 to-black py-13 w-full h-full text-white">
            <div className="px-5 my-5">
                <span className="text-[32px] font-bold mx-4 hover:underline ">My Playlists</span>
                { CreatePlaylist() }
                { CreatePlaylist() }
            </div>
            <div className="px-5 my-5">
                <span className="text-[32px] font-bold mx-4 hover:underline">Newly Added</span>
                { CreateCard() }
            </div>
            <div className="px-5 my-5">
                <span className="text-[32px] font-bold mx-4 hover:underline">Newly Added</span>
                { CreateCard() }
            </div>
        </div>
    )
}