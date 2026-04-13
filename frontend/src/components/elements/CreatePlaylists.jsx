import { ScrollButton } from "%%/utils/export"



export default function CreatePlaylists(playlistNames) {
    // does a simple job of creating identical playlist card by providing different names
    
    const playlist = playlistNames.map( (name, index) => {
        return (
        <div key={index} className="flex bg-zinc-800 min-w-85.75 h-21 rounded-[5px] m-4">
            <div className="w-21 h-21 rounded-l-[5px] bg-neutral-700"></div>
            <div className="flex p-3 items-center text-[16px] hover:underline"><p>{name}</p></div>
        </div> 
        )
    })
    
    return (
        <div className="relative group flex hover:cursor-pointer items-center">
            <div className="absolute hidden left-0 group-hover:block">
                { <ScrollButton object={{element: 'playlists', x: -50, y: 0}} rotation={'180'} /> }
            </div>
            <div className="overflow-x-auto flex" id="playlists">
                { playlist }
            </div>
            <div className="absolute hidden right-0 group-hover:block">
                { <ScrollButton object={{element: 'playlists', x: 50, y: 0}} rotation={'0'} /> }
            </div>
        </div>
    )
}