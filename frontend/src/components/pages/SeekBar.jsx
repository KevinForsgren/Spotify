import Slider from '@/components/elements/Slider'
import { heart_hollow, miniplayer, mute_icon, pause, play, prevsong, volume } from '@/assets/'
import { Button } from '@/components/ui/button'

// Vairable for changing play and pause state
const playState = {state: document.getElementById('play'), src: play, alt: "play"}
const pauseState = {state: document.getElementById('pause'), src: pause, alt: "pause"}

// Vairable for changing play and pause state
const muteState = {state: document.getElementById('mute'), src: mute_icon, alt: "mute"}
const volumeState = {state: document.getElementById('volume'), src: volume, alt: "volume"}

function createButton(src, alt, deg) {
    const classes = `brightness-90 hover:brightness-100 w-5 ${deg} hover:scale-110`

    const Button = <img onClick={0} src={prevsong} alt={alt} className={classes} id={alt} />

    return Button
}

function switchButtonState(state_1, state_2) {

    if (state_1.state) {
        alert(state_1.state)
        Object.assign(playState, {
            "src": state_1.src,
            "alt": state_1.alt,
            "id": state_1.alt
        })
    } else {
        Object.assign(pauseState, {
            "src": state_2.src,
            "alt": state_2.alt,
            "id": state_2.alt
        })
    }
}

export default function SeekBar() {
    return (
        <div className="fixed w-full bottom-0 flex justify-between items-center bg-neutral-900 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
            {/* Left section */}
            <div className="m-3 mt-5 flex items-center h-15 gap-5">
                <img src={"songs\\Angry_(mood)\\cover.jpg"} alt="" className='w-15 h-15'/>
                <div className=''>
                    <div id='song' className='text-white text-[15px] hover:underline'>{'Hold on'}</div>
                    <div id='singer' className='text-zinc-400 text-3 hover:underline text-[15px]'>{'Justin beiber'}</div>
                </div>
                <img src={heart_hollow} alt="heart" className='h-5 brightness-90 hover:brightness-200 hover:scale-105' />          
            </div>

            {/* Middle section */}
            <div className='flex flex-col gap-2 w-186 p-1 justify-center items-center'>
                <div className='flex gap-3 items-center'>

                    { createButton(prevsong, "previous", 'rotate-0') }

                    <Button onClick={() => {switchButtonState(playState, pauseState)} } className={'flex items-center justify-center rounded-full brightness-90 bg-white p-2 w-8.5 h-8.5 hover:scale-110 hover:bg-white hover:brightness-100 '}>
                        <img src={play} alt='play' id='play' />   
                    </Button >

                    { createButton(prevsong, "next", 'rotate-180') }

                </div>
                <div className='text-zinc-400 flex text-[12.5px] w-full items-center'>
                    <p className='flex items-center h-2 p-1'>0:00</p>
                    < Slider />
                    <p className='flex items-center h-2 p-1' id='timestamp'>0:00</p>
                </div>
                
            </div>

            {/* Right section */}
            <div className='m-3 flex gap-5'>
                <div onClick={() => { switchButtonState(volumeState, muteState)}} className='brightness-90 hover:brightness-100'>
                    <img src={volume} alt="volume" id='volume' className='w-6 hover:scale-105' />
                </div>
                {/* < Slider /> */}
                <img src={miniplayer} alt="miniplayer" className='w-5 brightness-90 hover:brightness-100 hover:scale-105' />
            </div>
        </div>
    )
}