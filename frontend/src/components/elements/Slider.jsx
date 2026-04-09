


export default function Slider() {
  return (
    <div className="flex h-2 items-center w-full">
      <input onChange={ (e) => console.log(e)} type="range" min="0" max="100" value="50" id="slider" className="appearance-none w-full h-1 bg-zinc-600 rounded-lg cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb:h-0 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:w-3 hover:[&::-webkit-slider-thumb]:h-3"
    />
    </div>
    
  )
}

const somethign = () => {
    const slider = document.getElementById("slider")

    const handlInput = (el) => {
      const min = el.min;
      const max = el.max;
      const pct = (el.value - min) / (max - min) * 100;
      el.style.setProperty('--pct', pct+'%')
    };

    slider.addEventListener('input', (e) => (handlInput(e.target)))
}