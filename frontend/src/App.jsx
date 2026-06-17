import { NavBar, SeekBar, SideBar } from "@/components/Pages";
import { useState } from "react";
import { Outlet } from "react-router";
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/Ui/resizable";

function Page() {
    // return page on the basis of screen size
    const [mainWidth, setMainWidth] = useState(null);

    const width = window.screen.width; // stores current screen width in a variable

    if (width < 750) {
        return (
            <div className="h-screen w-full">
                <ResizablePanelGroup
                    orientation="horizontal"
                    className="w-full h-full"
                >
                    <ResizablePanel
                        defaultSize={"15%"}
                        minSize={"10%"}
                        className={"h-full"}
                    >
                        <SideBar />
                    </ResizablePanel>
                    <ResizableHandle
                        className={"hover:w-0.5 hover:bg-neutral-500"}
                    />
                    <ResizablePanel
                        onResize={(val) => {
                            setMainWidth(val?.asPercentage);
                        }}
                        defaultSize={"85%"}
                        minSize={"75%"}
                        id="panel_2"
                    >
                        <Outlet context={[mainWidth]} />
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>
        );
    } else {
        return (
            <div className="h-screen max-w-full">
                <ResizablePanelGroup
                    orientation="horizontal"
                    className="w-full h-full"
                >
                    <ResizablePanel
                        defaultSize={"100%"}
                        minSize={"100%"}
                        id="panel_2"
                    >
                        <NavBar />
                        <Outlet context={[100]} />
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>
        );
    }
}

function App() {
    return (
        <div className="h-screen">
            <Page />
            <SeekBar />
        </div>
    );
}

export default App;
