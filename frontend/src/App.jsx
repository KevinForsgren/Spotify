import { Button } from "@/components/ui/button"
import SideBar from "@/components/pages/Sidebar.jsx"
import SeekBar from "@/components/pages/SeekBar.jsx"
import Hero from "@/components/pages/Hero.jsx"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup, } from "@/components/ui/resizable"

function App() {
  
  return (
    <>
      <ResizablePanelGroup
      orientation="horizontal"
      className="w-full h-full">
        <ResizablePanel defaultSize="15%">
          <SideBar />
        </ResizablePanel>
        <ResizableHandle className={'hover:bg-neutral-500'} />
        <ResizablePanel defaultSize="85%">
          <Hero />
          <Button className={'cursor-grabbing'}>Button</Button>
        </ResizablePanel>
      </ResizablePanelGroup>

      
      <SeekBar />
    </>
  )
}

export default App
