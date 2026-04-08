import { CreateCard, CreatePlaylists } from '%%/utils/export' 


const songs = [
    {heading: "Mahive", content: "Mahiadf",},
    {heading: "Mahive", content: "Mahiadf",},
    {heading: "Mahive", content: "Mahiadf",},
]

const playlistNames = ["Something", "Nothing", "Will Do", "Satisfya", "Orgasma"]


export default function Hero() {
    return (
        <div className="bg-linear-to-b from-zinc-800 to-black py-13 w-full h-full text-white">
            <div className="px-5 my-5">
                <span className="text-[32px] font-bold mx-4 hover:underline hover:cursor-pointer">My Playlists</span>

                { CreatePlaylists(playlistNames) }
            </div>
            <div className="px-5 my-5">
                <span className="text-[32px] font-bold mx-4 hover:underline">Newly Added</span>
                { CreateCard(songs) }
            </div>
            <div className="px-5 my-5">
                <span className="text-[32px] font-bold mx-4 hover:underline">Recently Played</span>
                { CreateCard(songs) }
            </div>
            <div className="px-5 my-5">
                <span className="text-[32px] font-bold mx-4 hover:underline">Just The Hits</span>
                { CreateCard(songs) }
            </div>
        </div>
    )
}