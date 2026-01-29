
// Imports removed for global scope
const { useEffect, useState, useRef } = React;

const VIOLIN_STRINGS = [
    { note: 'G3', color: 'from-amber-700 to-amber-900' },
    { note: 'D4', color: 'from-amber-600 to-amber-800' },
    { note: 'A4', color: 'from-orange-600 to-orange-800' },
    { note: 'E5', color: 'from-yellow-600 to-yellow-800' },
];

window.Violin = function Violin() {
    const [synth, setSynth] = useState(null);
    const [bowing, setBowing] = useState(null);

    // Track vertical mouse for "vibrato" or expression
    const [expression, setExpression] = useState(0);

    useEffect(() => {
        // FMSynth can mimic the complex harmonic structure of bowed strings
        const s = new Tone.PolySynth(Tone.FMSynth, {
            maxPolyphony: 6,
            harmonicity: 3.01,
            modulationIndex: 14,
            oscillator: { type: 'triangle' },
            envelope: { attack: 0.2, decay: 0.5, sustain: 0.9, release: 1 },
            modulation: { type: 'square' },
            modulationEnvelope: { attack: 0.5, decay: 0, sustain: 1, release: 0.5 }
        }).connect(AudioEngine.masterBus);

        // Vibrato effect
        const vib = new Tone.Vibrato(5, 0.1).toDestination();
        s.connect(vib);

        setSynth(s);
        return () => {
            s.dispose();
            vib.dispose();
        };
    }, []);

    const startBow = (note) => {
        if (!synth) return;
        if (bowing === note) return;

        // Release previous if any
        if (bowing) synth.triggerRelease(bowing);

        synth.triggerAttack(note);
        setBowing(note);
    };

    const stopBow = () => {
        if (!synth || !bowing) return;
        synth.triggerRelease(bowing);
        setBowing(null);
    };

    useEffect(() => {
        const handleGlobalUp = () => stopBow();
        window.addEventListener('mouseup', handleGlobalUp);
        window.addEventListener('touchend', handleGlobalUp);
        return () => {
            window.removeEventListener('mouseup', handleGlobalUp);
            window.removeEventListener('touchend', handleGlobalUp);
        }
    }, [synth, bowing]);

    return (
        <div className="flex flex-col items-center justify-center w-full h-full relative overflow-hidden">
            <div
                className="relative w-full max-w-lg h-[600px] bg-[#3d2b1f] rounded-full shadow-2xl flex flex-col items-center py-12 z-10 border border-white/10"
                onTouchMove={(e) => {
                    const touch = e.touches[0];
                    const el = document.elementFromPoint(touch.clientX, touch.clientY);
                    // We need to hit the string div or a child. If child, need closest string.
                    // Because we added pointer-events-none to the inner bits of guitar, we can do similar here or just check ID/Data
                    // Since pointer-events-none is not applied here, we might be hitting a child.
                    // A cleaner way is use closest() if we can, but we don't have direct ref to DOM elements easily without querying.
                    // Actually, if we use elementFromPoint, we can just walk up parentElement.
                    if (el) {
                        const stringDiv = el.closest('[data-note]');
                        if (stringDiv) {
                            startBow(stringDiv.dataset.note);
                        }
                    }
                }}
            >
                {VIOLIN_STRINGS.map(str => (
                    <div
                        key={str.note}
                        data-note={str.note}
                        onMouseDown={() => startBow(str.note)}
                        onMouseEnter={(e) => { if (e.buttons === 1) startBow(str.note); }}
                        onTouchStart={() => startBow(str.note)}
                        className={`
                       h-64 md:h-96 w-16 md:w-24 rounded-full relative overflow-hidden cursor-ns-resize transition-transform duration-300
                       bg-gradient-to-b ${str.color} shadow-2xl border-2 border-white/10
                       ${bowing === str.note ? 'scale-110 ring-4 ring-white/50' : 'hover:scale-105 opacity-80'}
                   `}
                    >
                        {/* String Visual */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className={`w-1 h-full bg-zinc-300 shadow-md ${bowing === str.note ? 'animate-pulse' : ''}`}></div>
                        </div>

                        {/* Resonator Glow */}
                        {bowing === str.note && (
                            <div className="absolute inset-0 bg-white/20 animate-pulse-slow"></div>
                        )}

                        <div className="absolute bottom-6 w-full text-center font-bold text-white/90 drop-shadow-md text-xl">
                            {str.note}
                        </div>
                    </div>
                ))}
            </div>
            <p className="text-zinc-400 text-center text-sm md:text-base">Tap and hold, or drag across strings to bow</p>
        </div>
    );
}
