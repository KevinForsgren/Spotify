
export default function SwitchButtonStates(state_1, state_2,) {

    const Element_1 = document.getElementById(state_1.id)   
    const Element_2 = document.getElementById(state_2.id)   
    if (Element_1) {
        console.log(Element_1)
        Object.assign(Element_1, {
            "src": state_2.src,
            "id": state_2.id
        })
    } else {
        console.log(Element_2)
        Object.assign(Element_2, {
            "src": state_1.src,
            "id": state_1.id
        })
    }
}