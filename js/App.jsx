const { useState, useEffect } = React;
const Piano = window.Piano;
const Drums = window.Drums;
const Guitar = window.Guitar;
const Violin = window.Violin;
const Visualizer = window.Visualizer;

window.App = function App() {
    const [started, setStarted] = useState(false);
    const [showSelection, setShowSelection] = useState(false);
    const [activeInst, setActiveInst] = useState(null);
    const [exiting, setExiting] = useState(false);

    const startApp = async () => {
        try {
            if (!window.AudioEngine) return;
            await window.AudioEngine.init();

            // Trigger exit animation
            setExiting(true);

            // Wait for animation
            setTimeout(() => {
                setStarted(true);
                setShowSelection(true); // Show instrument selection
                setExiting(false);
            }, 800);
        } catch (e) {
            console.error(e);
        }
    };

    const selectInstrument = (inst) => {
        setActiveInst(inst);
        setShowSelection(false);
    };

    const changeInstrument = () => {
        setShowSelection(true);
        setActiveInst(null);
    };

    const instruments = [
        { name: 'Piano', icon: '🎹', gradient: 'from-purple-500 to-pink-500', description: 'Classic keyboard' },
        { name: 'Drums', icon: '🥁', gradient: 'from-orange-500 to-red-500', description: 'Percussion pads' },
        { name: 'Guitar', icon: '🎸', gradient: 'from-blue-500 to-cyan-500', description: 'String instrument' },
        { name: 'Violin', icon: '🎻', gradient: 'from-green-500 to-emerald-500', description: 'Bowed strings' },
    ];

    return (
        <div className="flex flex-col h-full w-full relative overflow-hidden">

            {/* Home Screen */}
            {(!started || exiting) && (
                <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center text-white overflow-hidden transition-all duration-700 ease-in-out ${exiting ? 'opacity-0 scale-110 pointer-events-none filter blur-lg' : 'opacity-100 scale-100'}`}>
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105 animate-gradient"
                        style={{
                            backgroundImage: "url('assets/background.png')",
                        }}
                    >
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
                        {/* High-density Pattern Overlay */}
                        <div
                            className="absolute inset-0 opacity-[0.15]"
                            style={{
                                backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                                backgroundSize: '30px 30px'
                            }}
                        ></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] via-transparent to-[#1a1a2e]/80"></div>
                    </div>

                    <div className="relative z-10 text-center px-6 max-w-4xl w-full flex flex-col items-center">
                        {/* Logo */}
                        <div className="mb-6 animate-fade-in-down">
                            <img src="assets/logo_v5.svg?v=1" alt="Symphony Logo" className="w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl opacity-90" />
                        </div>

                        <h1 className="text-5xl md:text-9xl font-serif tracking-tighter mb-4 pb-4 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-white to-purple-200 drop-shadow-lg animate-fade-in-up">
                            Symphony
                        </h1>

                        <div className="h-px w-32 bg-gradient-to-r from-transparent via-amber-200/50 to-transparent mb-8 animate-fade-in-up delay-75"></div>

                        <p className="text-lg md:text-xl text-zinc-300/90 mb-10 leading-relaxed max-w-2xl mx-auto font-light tracking-wide animate-fade-in-up delay-100">
                            The professional web audio workstation.
                            <br />
                            <span className="text-amber-200/60 text-sm md:text-base uppercase tracking-[0.2em] mt-2 block">Premium Studio Instruments</span>
                        </p>

                        <button
                            onClick={startApp}
                            className="group relative px-14 py-5 bg-white/5 backdrop-blur-md text-white font-medium text-lg rounded-full overflow-hidden transition-all duration-300 hover:bg-white/10 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] active:scale-95 border border-white/10 animate-fade-in-up delay-200"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                <span>Enter Studio</span>
                                <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </button>

                        <div className="mt-12 md:mt-20 grid grid-cols-3 gap-4 md:gap-16 text-zinc-400 animate-fade-in-up delay-300 w-full max-w-xl">
                            <div className="flex flex-col items-center gap-3 group cursor-default">
                                <span className="text-3xl group-hover:text-amber-200 transition-colors duration-300">🎹</span>
                                <span className="text-[10px] uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">Keyboards</span>
                            </div>
                            <div className="flex flex-col items-center gap-3 group cursor-default">
                                <span className="text-3xl group-hover:text-amber-200 transition-colors duration-300">⚡</span>
                                <span className="text-[10px] uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">Low Latency</span>
                            </div>
                            <div className="flex flex-col items-center gap-3 group cursor-default">
                                <span className="text-3xl group-hover:text-amber-200 transition-colors duration-300">🥁</span>
                                <span className="text-[10px] uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">Percussion</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Active Instrument Background */}
            {activeInst && !showSelection && (
                <div
                    className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-700 ease-in-out opacity-40 pointer-events-none"
                    style={{
                        backgroundImage:
                            activeInst === 'Piano' ? "url('assets/bg_piano.svg')" :
                                activeInst === 'Guitar' ? "url('assets/bg_guitar_full.png')" :
                                    activeInst === 'Violin' ? "url('assets/bg_violin_full.png')" :
                                        activeInst === 'Drums' ? "url('assets/bg_drums_full.png')" : 'none',
                        backgroundSize: 'cover'
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] via-transparent to-[#1a1a2e]/60"></div>
                </div>
            )
            }

            {/* Instrument Selection Screen */}
            {
                started && showSelection && (
                    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f1a] text-white p-6 text-center">
                        <h2 className="text-4xl md:text-5xl font-serif font-light mb-4">Choose Your Instrument</h2>
                        <p className="text-zinc-400 mb-12 text-sm md:text-base">Select an instrument to begin playing</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-5xl mx-auto place-items-center">
                            {instruments.map((inst, idx) => (
                                <button
                                    key={inst.name}
                                    onClick={() => selectInstrument(inst.name)}
                                    className="group relative aspect-square rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 w-full"
                                    style={{
                                        animation: `slideInUp 0.5s ease-out ${idx * 0.1}s both`
                                    }}
                                >
                                    {/* Glassmorphism Background */}
                                    <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10"></div>

                                    {/* Gradient Overlay on Hover */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${inst.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>

                                    {/* Content */}
                                    <div className="relative z-10 h-full flex flex-col items-center justify-center p-4">
                                        <span className="text-5xl md:text-6xl mb-3 group-hover:scale-110 transition-transform duration-300">{inst.icon}</span>
                                        <h3 className="text-xl md:text-2xl font-semibold mb-1">{inst.name}</h3>
                                        <p className="text-xs text-zinc-400">{inst.description}</p>
                                    </div>

                                    {/* Glow Effect */}
                                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-br ${inst.gradient}`} style={{ transform: 'scale(0.8)', zIndex: -1 }}></div>
                                </button>
                            ))}
                        </div>
                    </div>
                )
            }

            {/* Main Instrument UI */}
            {
                started && !showSelection && activeInst && (
                    <div className="flex-1 flex flex-col p-4 md:p-8 max-w-7xl mx-auto w-full relative z-10">
                        {/* Header with Change Instrument Button */}
                        <header className="flex flex-col md:flex-row justify-between items-center mb-6 p-6 rounded-xl border border-white/5 bg-black/20 backdrop-blur-md shadow-sm">
                            <div className="flex items-center gap-4">
                                <div>
                                    <h1 className="text-2xl font-serif font-medium tracking-tight text-white">Symphony</h1>
                                    <p className="text-zinc-500 text-xs uppercase tracking-widest">{activeInst}</p>
                                </div>
                            </div>

                            <button
                                onClick={changeInstrument}
                                className="mt-4 md:mt-0 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 bg-white/10 text-white hover:bg-white/20 border border-white/10"
                            >
                                Change Instrument
                            </button>
                        </header>

                        {/* Dynamic Instrument Container */}
                        <div className="flex-1 bg-black/20 backdrop-blur-md rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center p-2 md:p-6 shadow-2xl">
                            {activeInst === 'Piano' && <Piano />}
                            {activeInst === 'Drums' && <Drums />}
                            {activeInst === 'Guitar' && <Guitar />}
                            {activeInst === 'Violin' && <Violin />}
                        </div>
                    </div>
                )
            }

            {/* Background Visualizer */}
            <div className="fixed bottom-0 left-0 right-0 h-1/2 pointer-events-none z-0 opacity-40 mix-blend-screen">
                {started && <Visualizer />}
            </div>

            {/* Background Ambient Orbs (Subtle) */}
            <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-slate-800/5 rounded-full blur-[120px] pointer-events-none"></div>

            {/* Keyframe Animation */}
            <style>{`
                @keyframes slideInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>

        </div >
    );
}

// Render the App
const rootElement = document.getElementById('root');
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<window.App />);
}
