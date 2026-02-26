import { Navbar } from "@/components/ui/Navbar";
import { ScrollytellingCanvas } from "@/components/ScrollytellingCanvas";
import { StoryBeats } from "@/components/StoryBeats";
import { Footer } from "@/components/Footer";

export default function Home() {
    return (
        <main className="relative bg-[#050505]">
            <Navbar />

            {/* 
                STAGING: We use a multi-tiered layering system.
                The car is sticky for the DISASSEMBLY phase (the first 300vh),
                then it fades out completely to allow the text content and footer
                 to have a clean, focused black background.
            */}

            <div className="relative">
                {/* BACKGROUND: Sticky Scrollytelling */}
                <div className="fixed inset-0 z-0 pointer-events-none">
                    <ScrollytellingCanvas totalFrames={240} />

                    {/* Ambient Overlays */}
                    <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-acura-blue/[0.04] blur-[150px] rounded-full" />
                    <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-acura-red/[0.04] blur-[150px] rounded-full" />
                </div>

                {/* FOREGROUND: Scrollable Content */}
                <div className="relative z-10">
                    {/* Hero + Stories */}
                    {/* 
                        StoryBeats sections are 100vh each. 
                        As you scroll through them, the background car disassembles.
                    */}
                    <StoryBeats />

                    {/* 
                        As we reach the end of the beats, the car in the background
                        will have faded (controlled in ScrollytellingCanvas.tsx).
                    */}
                    <Footer />
                </div>
            </div>

            {/* PERSISTENT PRODUCT METADATA - Higher Z to stay on top */}
            <div className="fixed bottom-12 left-12 right-12 flex justify-between items-end pointer-events-none z-40 hidden md:flex opacity-30 hover:opacity-100 transition-all duration-700">
                <div className="flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-[0.5em] font-black text-white/40">Vehicle ID</span>
                    <span className="text-xs font-bold tracking-widest text-white/60">2024 NSX TYPE S // 520HP</span>
                </div>
                <div className="flex flex-col gap-2 items-end text-right">
                    <span className="text-[10px] uppercase tracking-[0.5em] font-black text-white/40">Engineering Status</span>
                    <span className="text-xs font-bold tracking-widest text-acura-red">OPERATIONAL</span>
                </div>
            </div>
        </main>
    );
}
