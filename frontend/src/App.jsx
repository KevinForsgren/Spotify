import { Hero, NavBar, SeekBar, SideBar}  from "@/components/pages/export"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup, } from "@/components/ui/resizable"

function setMaxWidth() {
  // gets resizable panel width by using it flex value and then set it as main page's maxwidth in percentage. Automatically invoke whenever panel resizes using onRsize

  const mainPanel = document.getElementById("panel_2")
  const max_width = mainPanel.style.getPropertyValue("flex").split(" ") // return flex width size in percentage like '100% 1 0px'

  const main_page = document.getElementById("main_page")
  main_page.style.maxWidth = `${max_width[0]}%`
}

function returnPage() {
  // return page on the basis of screen size

  const width = window.screen.width // stores current screen width in a variable

  if (width > 750) {
    return (
      <div className="h-full w-full">
        <ResizablePanelGroup orientation="horizontal" className="w-full h-full">
          <ResizablePanel defaultSize={"15%"} minSize={"10%"} className={'h-full'}>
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
      <div className="h-full max-w-full">
        <ResizablePanelGroup orientation="horizontal" className="w-full h-full">
          <ResizablePanel onResize={ setMaxWidth } defaultSize={"100%"} minSize={"100%"} id="panel_2">
            {/* Main pages */}
            <NavBar />
            <Hero />
          </ResizablePanel>
        </ResizablePanelGroup>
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