import { Button } from "@/components/ui/button"
import { Hero, SeekBar, SideBar}  from "@/components/pages/export"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup, } from "@/components/ui/resizable"

function App() {
  
  return (
    // change to <> if not full height
    <div className="h-full">
      <ResizablePanelGroup orientation="horizontal" className="w-full h-full">
        <ResizablePanel defaultSize={"15"} minSize={"10"}>
          {/* Sidebar of the ui */}
          <SideBar />
        </ResizablePanel>
        <ResizableHandle className={'hover:w-0.5 hover:bg-neutral-500'} />
        <ResizablePanel defaultSize="85%" minSize={"75"}>
          <main className="max-h-99% overflow-y-auto">
            <Hero />
          </main>

        </ResizablePanel>
      </ResizablePanelGroup>
      
      {/* SeekBar at the Bottom*/}
      <SeekBar />
    </div>
  )
}

export default App
