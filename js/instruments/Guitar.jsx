
// Imports removed for global scope
const { useEffect, useState, useRef } = React;

const STRINGS = [
    { note: 'E2', label: 'E', thickness: 4 },
    { note: 'A2', label: 'A', thickness: 3.5 },
    { note: 'D3', label: 'D', thickness: 3 },
    { note: 'G3', label: 'G', thickness: 2.5 },
    { note: 'B3', label: 'B', thickness: 2 },
    { note: 'E4', label: 'E', thickness: 1.5 },
];

window.Guitar = function Guitar() {
    const [synth, setSynth] = useState(null);
    const [activeStrings, setActiveStrings] = useState({});

    useEffect(() => {
        const AE = window.AudioEngine;
        if (!AE) return;

        // Improved Guitar Synth (PluckSynth)
        // Efficient Guitar Synth (Sawtooth Pluck)
        // SAW + LowPass Filter envelope is the standard subtractive synthesis way to make a guitar sound
        // Acoustic-like Guitar (AMSynth)
        // Produces a warm, rich tone better than raw sawtooth
        // Clean Acoustic Pluck (Filtered Sawtooth)
        // A simple sawtooth with a low-pass filter envelope is often the best "clean" guitar approximation in basic synthesis
        // Melodic Acoustic Guitar (Triangle Pluck)
        // A triangle wave is softer and more flute/harp-like, which often passes for "acoustic" better than sharp saw waves
        const s = new Tone.PolySynth(Tone.Synth, {
            maxPolyphony: 6,
            oscillator: {
                type: "triangle"
            },
            envelope: {
                attack: 0.005,
                decay: 0.3,
                sustain: 0,
                release: 1.2
            },
            volume: -2
        }).connect(AE.masterBus);

        // Add a gentle Lowpass Filter
        const filter = new Tone.Filter(3000, "lowpass").connect(AE.masterBus);
        s.connect(filter);

        setSynth(s);
        return () => {
            s.dispose();
        };
    }, []);

    const strum = (stringObj) => {
        if (!synth) return;

        // Trigger the note with a fixed duration (pluck)
        synth.triggerAttackRelease(stringObj.note, "8n");

        // Animate
        setActiveStrings(prev => ({ ...prev, [stringObj.note]: true }));
        setTimeout(() => setActiveStrings(prev => ({ ...prev, [stringObj.note]: false })), 150);
    };

    return (
        <div className="flex flex-col items-center justify-center w-full h-full max-w-4xl mx-auto p-12 relative overflow-hidden">
            {/* Sound Hole Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 z-0">
                <div className="w-64 h-64 rounded-full bg-black shadow-inner border-[20px] border-[#3d2b1f]"></div>
            </div>

            <div className="relative w-full flex flex-col gap-8 md:gap-12 z-10 py-6 md:py-10"
                onTouchMove={(e) => {
                    const touch = e.touches[0];
                    const el = document.elementFromPoint(touch.clientX, touch.clientY);
                    if (el && el.dataset.note) {
                        const note = el.dataset.note;
                        // Prevent spamming
                        if (!activeStrings[note]) {
                            const str = STRINGS.find(s => s.note === note);
                            if (str) strum(str);
                        }
                    }
                }}
            >
                {STRINGS.map((str, i) => (
                    <div
                        key={str.note}
                        data-note={str.note}
                        onMouseEnter={() => strum(str)}
                        onClick={() => strum(str)}
                        onTouchStart={() => strum(str)}
                        className="relative w-full h-8 flex items-center cursor-pointer group touch-none"
                    >
                        {/* String Line - Add pointer-events-none to children so elementFromPoint hits the parent div */}
                        <div
                            className={`w-full pointer-events-none bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-400 shadow-md transition-all duration-75 ease-out
                        ${activeStrings[str.note] ? 'animate-pulse scale-y-150 brightness-150' : ''}
                        `}
                            style={{ height: `${str.thickness}px` }}
                        ></div>

                        {/* Label */}
                        <div className="absolute -left-8 md:-left-12 text-zinc-400 font-bold text-lg md:text-xl opacity-50 group-hover:opacity-100 transition-opacity">
                            {str.label}
                        </div>

                        {/* Fret Markers (visual only) */}
                        <div className="absolute left-[20%] w-1 h-8 bg-zinc-600/50"></div>
                        <div className="absolute left-[40%] w-1 h-8 bg-zinc-600/50"></div>
                        <div className="absolute left-[60%] w-1 h-8 bg-zinc-600/50"></div>
                        <div className="absolute left-[80%] w-1 h-8 bg-zinc-600/50"></div>
                    </div>
                ))}
            </div>

            <p className="absolute bottom-4 text-zinc-500 text-sm">Hover or drag to strum</p>
        </div>
    );
}
