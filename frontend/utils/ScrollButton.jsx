import { arrow } from "@/assets/export";
import { Leaf } from "lucide-react";


function scrollContent(object) {
    // takes an object with x and y corrd with element id and then scroll it by that value
    const element = document.getElementById(object.element)

    element.scrollBy( object.x, object.y, {
        behavior: "smooth",
    })
}

function ScrollButton(props) {
    // button for scrolling and activate scroll on every click
    return (
        <button onClick={ () => scrollContent(props.object)} className={`flex justify-center items-center bg-zinc-900 rounded-full hover:bg-zinc-800 hover:brightness-110 p-3 rotate-${props.rotation}`}>
            <img src={arrow} alt="arrow" />
        </button>
    )
}
export {
    ScrollButton,
}