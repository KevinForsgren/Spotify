import { Hero, SeekBar, SideBar}  from "@/components/pages/export"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup, } from "@/components/ui/resizable"

function setMaxWidth() {
  // method that gets resizable panel width and then set it as main page's maxwidth and automaticaly invoke whenever panel resizes using onRsize

  const totalwidth = document.getElementById("panel_2")
  const max_width = totalwidth.style.getPropertyValue("flex").split(" ")

  const main_page = document.getElementById("main_page")
  main_page.style.maxWidth = `${max_width[0]}%`
}

function returnPage() {
  const width = window.screen.width

  if (width > 750) {
    return (
      <div className="h-full w-full">
        <ResizablePanelGroup orientation="horizontal" className="w-full h-full">
          <ResizablePanel defaultSize={"15%"} className={'h-full'}>
            {/* Sidebar of the ui */}
            <SideBar />
          </ResizablePanel>
          <ResizableHandle className={'hover:w-0.5 hover:bg-neutral-500'} />
          <ResizablePanel onResize={ setMaxWidth } defaultSize={"85%"} minSize={"75%"} id="panel_2">
            {/* Main pages */}
            <Hero />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    )
  }
  else {
    return (
      <div className="h-full w-full">
          {/* <NavBar /> */}
          <Hero />
      </div>
    )
  }
}


function App() {
  
  const page = returnPage()

  return (
    <div className="h-full">
      { page }
      {/* SeekBar at the Bottom*/}
      <SeekBar />
    </div>
  )
}

export default App