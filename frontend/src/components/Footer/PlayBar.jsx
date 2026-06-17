import Slider from "@/components/Elements/Slider";
import { useState } from 'react'
import { Heart, SkipForward, ListPlus } from "lucide-react";
import {
    // miniplayer,
    mute_icon,
    pause,
    play,
    volume,
} from "@/assets/export";
import { Button } from "@/components/Ui/button";
import { SwitchButtonStates } from "@/utils/export.js";

// Variable for changing play and pause state
const play_pause = [
    { src: play, id: "play" },
    { src: pause, id: "pause" },
];

// Variable for changing mute and unmute state
const mute_unmute = [
    { src: mute_icon, id: "mute" },
    { src: volume, id: "volume" },
];




function changeLikeState(fill, setFill, setStroke){
    if (fill == ""){
        setFill("pink")
        setStroke("pink")
    }else {
        setFill("")
        setStroke("white")
    }
}

export default function PlayBar() {

    const [fill, setFill] = useState("")
    const [stroke, setStroke] = useState("white")

    return (
        <div className="fixed w-full bottom-0 flex justify-between items-center bg-neutral-900 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
            {/* Left section */}
            <div className="hidden m-3 mt-5 md:flex items-center h-15 gap-5">
                <img
                    src={"songs\\Angry_(mood)\\cover.jpg"}
                    alt=""
                    className="w-15 h-15"
                />
                <div className="">
                    <div
                        id="song"
                        className="text-white text-[15px] hover:underline"
                    >
                        {"Hold on"}
                    </div>
                    <div
                        id="singer"
                        className="text-zinc-400 text-3 hover:underline text-[15px]"
                    >
                        {"Justin beiber"}
                    </div>
                </div>
                <Heart fill={fill} stroke={stroke} onClick={() => {changeLikeState(fill, setFill, setStroke)}} />
            </div>

            {/* Middle section */}
            <div className="flex flex-col gap-4 md:gap-2 w-186 p-3 pb-7 md:p-1 justify-center items-center">
                <div className="flex gap-3 items-center">
                    <SkipForward fill="white" size={25} stroke="white" className="brightness-90 rotate-180 hover:brightness-100 hover:scale-110" />

                    <Button
                        onClick={() =>
                            SwitchButtonStates(play_pause[0], play_pause[1])
                        }
                        className={
                            "flex items-center justify-center rounded-full brightness-90 bg-white p-2 w-8.5 h-8.5 hover:scale-110 hover:bg-white hover:brightness-100 "
                        }
                    >
                        <img src={play} alt="play_pause" id="play" />
                    </Button>
                    <SkipForward fill="white" size={25} stroke="white" className="brightness-90 hover:brightness-100 hover:scale-110" />
                </div>
                <div className="text-zinc-400 flex text-[12.5px] w-full items-center">
                    <p className="flex items-center h-2 p-1">0:00</p>
                    <Slider />
                    <p className="flex items-center h-2 p-1" id="timestamp">
                        0:00
                    </p>
                </div>
            </div>

            {/* Right section */}
            <div className="hidden m-3 md:flex gap-5">
                <div
                    onClick={() =>
                        SwitchButtonStates(mute_unmute[1], mute_unmute[0])
                    }
                    className="brightness-90 hover:brightness-100"
                >
                    <img
                        src={volume}
                        alt="volume_mute"
                        id="volume"
                        className="w-6 hover:scale-105"
                    />
                </div>
                {/* < Slider /> */}
                <ListPlus stroke="white" className="hover:scale-110 hover:brightness-110" />
            </div>
        </div>
    );
}
