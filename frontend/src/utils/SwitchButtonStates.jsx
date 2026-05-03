
export default function SwitchButtonStates(state_1, state_2,) {
    // switch between buttons using object.assign by first checking if element of that id exsist and then assigning new src and id each times to id

    const Element_1 = document.getElementById(state_1.id)   
    const Element_2 = document.getElementById(state_2.id)   
    if (Element_1) {
        Object.assign(Element_1, {
            "src": state_2.src,
            "id": state_2.id
        })
    } else {
        Object.assign(Element_2, {
            "src": state_1.src,
            "id": state_1.id
        })
    }
}