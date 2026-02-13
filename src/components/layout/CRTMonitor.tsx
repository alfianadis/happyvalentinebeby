import FloatingHearts from '../effects/FloatingHearts';
import MusicControl from './MusicControl';

interface CRTMonitorProps {
    children: React.ReactNode;
}

export const CRTMonitor: React.FC<CRTMonitorProps> = ({ children }) => {
    return (
        <div className="relative min-h-screen bg-black flex items-center justify-center p-2 md:p-4 overflow-x-hidden">
            <FloatingHearts />
            {/* Casing */}
            <div className="relative w-full max-w-4xl min-h-[85vh] md:aspect-[4/3] bg-zinc-800 rounded-3xl p-2 md:p-8 shadow-[0_0_0_2px_#333,0_0_0_10px_#111] border-t-2 md:border-t-8 border-l-2 md:border-l-8 border-zinc-700 border-b-2 md:border-b-8 border-r-2 md:border-r-8 border-zinc-900 flex flex-col">

                {/* Screen Container */}
                <div className="relative flex-1 w-full bg-[#100510] rounded-[1rem] md:rounded-[2rem] overflow-hidden shadow-inner ring-4 ring-black/50 min-h-[450px] md:min-h-0 flex flex-col">

                    {/* Content Layer */}
                    <div className="relative z-10 w-full h-full p-3 md:p-6 text-pink-400 font-pixel overflow-y-auto custom-scrollbar flex flex-col">
                        {children}
                    </div>


                    {/* CRT Effects Layer */}
                    <div className="absolute inset-0 z-20 pointer-events-none">
                        {/* Scanlines */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none" />

                        {/* Flicker/Scanline Animation */}
                        <div className="absolute inset-0 bg-white/5 animate-scanline opacity-10" />

                        {/* Screen Curvature Vignette */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.4)_120%)]" />
                    </div>

                    {/* Screen Glow */}
                    <div className="absolute inset-0 bg-pink-500/5 mix-blend-screen pointer-events-none blur-xl" />
                </div>

                {/* Power Button / Branding Area */}
                <div className="relative w-full h-8 md:h-12 mt-1 flex items-center px-4">
                    <div className="flex gap-2 items-center">
                        <MusicControl />
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 text-zinc-600 font-sans font-bold tracking-[0.2em] text-xs md:text-sm">
                        LOVE
                    </div>
                    <div className="ml-auto flex gap-2 items-center">
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-pink-500 animate-pulse shadow-[0_0_10px_#ec4899]" />
                        <span className="text-[10px] md:text-xs text-zinc-500 font-sans tracking-widest uppercase">Power</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
