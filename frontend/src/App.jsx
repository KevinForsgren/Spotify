import { Hero, SeekBar, SideBar}  from "@/components/pages/export"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup, } from "@/components/ui/resizable"

function getMaxWidth() {
  // method that gets resizable panel width and then set it as main page's maxwidth and automaticaly invoke whenever panel resizes using onRsize

  const totalwidth = document.getElementById("panel_2")
  const max_width = totalwidth.style.getPropertyValue("flex").split(" ")

  const main_page = document.getElementById("main_page")
  main_page.style.maxWidth = `${max_width[0]}%`
}

function App() {
  
  return (
    <div className="h-full">
      <ResizablePanelGroup orientation="horizontal" className="w-full h-full">
        <ResizablePanel defaultSize={"15"} minSize={"10"} className={'h-full'}>
          {/* Sidebar of the ui */}
          <SideBar />
        </ResizablePanel>
        <ResizableHandle className={'hover:w-0.5 hover:bg-neutral-500'} />
        <ResizablePanel onResize={ getMaxWidth } defaultSize="85%" minSize={"75%"} id="panel_2">
          {/* Main pages */}
          <Hero />
        </ResizablePanel>
      </ResizablePanelGroup>
      
      {/* SeekBar at the Bottom*/}
      <SeekBar />
    </div>
  )
}

export default App