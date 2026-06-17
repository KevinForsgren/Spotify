import { Play } from "lucide-react"
import { ScrollButton } from "@/utils/export.js"

export default function Cards(songs) {
    // does a simple job of creating identical songs card by providing specific params

    const section = songs.map( (song, index) => {
        return (
            // elements with custom group/names so that parent hover didn't interfere
            <div key={index} className="group/card w-47.5 h-67.5 mx-4 flex flex-col justify-center items-center gap-5 hover:bg-zinc-800 rounded-[5px] hover:cursor-pointer "> 
                <div className="w-39.5 h-39.5 bg-white relative">
                    <div className="hidden w-10 h-10 bg-lime-500 rounded-3xl group-hover/card:flex items-center justify-center absolute bottom-2 right-1 hover:scale-105 hover:brightness-110 group-hover:animate-fade-up group-hover:animate-ease">
                        {/* <img src={pause} alt="pause" className="w-3.5" /> */}
                        <Play fill="black" stroke="none" size={20} />
                    </div>
                </div>
                <div className="w-39.5 gap-2">
                    <div className="text-[16px] hover:underline">{song.heading}</div>
                    <div className="text-zinc-400 text-[14px]">{song.content}</div>
                </div>
                
            </div>          
        )
    })

    return (
        <div className="relative group flex hover:cursor-pointer items-center">
            <div className="absolute hidden left-0 group-hover:block z-10">
                { <ScrollButton object={{element: '', x: -50, y: 0}} rotation={'180'} /> }
            </div>
            <div className="overflow-x-auto flex">
                { section }
            </div>
            <div className="absolute hidden right-0 group-hover:block z-10">
                { <ScrollButton object={{element: '', x: 50, y: 0}} rotation={'0'} /> }
            </div>
        </div>
    )
}