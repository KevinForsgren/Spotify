import { CreateCard, CreatePlaylists } from '@/components/elements/export'

const songs = [
    {heading: "Mahive", content: "Mahiadf",},
    {heading: "Mahive", content: "Mahiadf",},
    {heading: "Mahive", content: "Mahiadf",},
]

const playlistNames = ["Something", "Nothing", "Will Do", "Satisfya", "Orgasma"]

export default function Hero() {
    return (
        // main container with absolute position and a inside div with overflow-y property for self contained overflow effect
        <main className={`bg-linear-to-b from-zinc-800 to-black py-13 h-full absolute text-white`} id='main_page'>
            <div className='h-full overflow-y-auto'>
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
        </main>
    )
}