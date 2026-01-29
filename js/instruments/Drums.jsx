
// Imports removed for global scope
const { useEffect, useState, useRef } = React;

const DRUM_KIT = [
    { id: 'Kick', key: '1', color: 'bg-red-500' },
    { id: 'Snare', key: '2', color: 'bg-yellow-500' },
    { id: 'HiHat', key: '3', color: 'bg-blue-500' },
    { id: 'Clap', key: '4', color: 'bg-pink-500' },
    { id: 'Tom1', key: 'Q', color: 'bg-purple-500' },
    { id: 'Tom2', key: 'W', color: 'bg-indigo-500' },
    { id: 'Crash', key: 'E', color: 'bg-green-500' },
    { id: 'Ride', key: 'R', color: 'bg-teal-500' },
    { id: 'Kick2', key: 'A', color: 'bg-red-600' },
    { id: 'Snare2', key: 'S', color: 'bg-yellow-600' },
    { id: 'Shaker', key: 'D', color: 'bg-orange-500' },
    { id: 'Cowbell', key: 'F', color: 'bg-gray-400' },
    { id: 'Zap', key: 'Z', color: 'bg-cyan-500' },
    { id: 'Laser', key: 'X', color: 'bg-lime-500' },
    { id: '808', key: 'C', color: 'bg-fuchsia-600' },
    { id: 'Rim', key: 'V', color: 'bg-amber-700' },
];

const Drums = function () {
    const [instruments, setInstruments] = useState(null);
    const [activePads, setActivePads] = useState({});

    useEffect(() => {
        // initialize synths
        const kick = new Tone.MembraneSynth().connect(AudioEngine.masterBus);
        const snare = new Tone.NoiseSynth({
            noise: { type: 'pink' },
            envelope: { attack: 0.005, decay: 0.1, sustain: 0 }
        }).connect(AudioEngine.masterBus);

        // HiHat - Short, bright (White Noise)
        const hihat = new Tone.NoiseSynth({
            noise: { type: 'white' },
            envelope: { attack: 0.001, decay: 0.03, sustain: 0 }, // Tighter decay
            volume: -4
        }).connect(AudioEngine.masterBus);

        // Ride - Metallic, ringing (MetalSynth approximation using Pulse + Filter)
        // Since we want to avoid MetalSynth overhead if possible, we use a filtered pulse note or specific noise
        // Let's try a distinct MetalSynth if performance allows, or a HighPassed Saw
        const ride = new Tone.MetalSynth({
            frequency: 400,
            envelope: { attack: 0.001, decay: 0.5, release: 0.2 },
            harmonicity: 5.1,
            modulationIndex: 32,
            resonance: 4000,
            octaves: 1.5,
            volume: -10
        }).connect(AudioEngine.masterBus);

        // Poly synth for melodic perc
        const poly = new Tone.PolySynth(Tone.Synth, { maxPolyphony: 8 }).connect(AudioEngine.masterBus);

        setInstruments({ kick, snare, hihat, ride, poly });

        return () => {
            kick.dispose();
            snare.dispose();
            hihat.dispose();
            ride.dispose();
            poly.dispose();
        };
    }, []);

    const playPad = (pad) => {
        if (!instruments) return;

        // Simple Synthesis Logic
        switch (pad.id) {
            case 'Kick': instruments.kick.triggerAttackRelease('C1', '8n'); break;
            case 'Kick2': instruments.kick.triggerAttackRelease('C2', '8n'); break;
            case '808': instruments.kick.triggerAttackRelease('C0', '2n'); break;
            case 'Snare': instruments.snare.triggerAttackRelease('8n'); break;
            case 'Snare2': instruments.snare.triggerAttackRelease('16n'); break;
            case 'HiHat': instruments.hihat.triggerAttackRelease('32n'); break;
            case 'Ride': instruments.ride.triggerAttackRelease(600, '32n', '+0.01'); break;
            case 'Crash': instruments.hihat.triggerAttackRelease('8n'); break;
            case 'Tom1': instruments.poly.triggerAttackRelease('G2', '8n'); break;
            case 'Tom2': instruments.poly.triggerAttackRelease('C2', '8n'); break;
            case 'Zap': instruments.poly.triggerAttackRelease('C5', '32n'); break;
            case 'Clap': instruments.snare.triggerAttackRelease('32n'); break;
            case 'Shaker': instruments.hihat.triggerAttackRelease('64n'); break;
            case 'Cowbell': instruments.poly.triggerAttackRelease('G4', '16n'); break;
            case 'Laser': instruments.poly.triggerAttackRelease('C6', '64n'); break;
            case 'Rim': instruments.snare.triggerAttackRelease('64n'); break;
            // generic fallback
            default: instruments.hihat.triggerAttackRelease('16n');
        }

        // Visual Feedback
        setActivePads(prev => ({ ...prev, [pad.id]: true }));
        setTimeout(() => {
            setActivePads(prev => ({ ...prev, [pad.id]: false }));
        }, 100);
    };

    useEffect(() => {
        const handleKey = (e) => {
            const pad = DRUM_KIT.find(p => p.key.toLowerCase() === e.key.toLowerCase());
            if (pad) playPad(pad);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [instruments]);

    return (
        <div className="flex justify-center items-center w-full h-full relative overflow-hidden">
            <div className="grid grid-cols-4 gap-3 md:gap-4 p-4 md:p-8 w-full max-w-3xl mx-auto select-none touch-none z-10">
                {DRUM_KIT.map(pad => (
                    <button
                        key={pad.id}
                        onMouseDown={() => playPad(pad)}
                        onTouchStart={(e) => { e.preventDefault(); playPad(pad); }}
                        className={`
            aspect-square rounded-2xl flex flex-col items-center justify-center relative overflow-hidden transition-all duration-75
            border-2 border-white/10 group
            ${activePads[pad.id]
                                ? `scale-95 border-white bg-opacity-100 shadow-[0_0_30px_rgba(255,255,255,0.5)]`
                                : 'bg-black/40 hover:bg-white/5 hover:border-white/30 hover:scale-[1.02]'}
          `}
                    >
                        {/* Glowing Background */}
                        <div className={`absolute inset-0 opacity-20 transition-opacity duration-100 ${pad.color} ${activePads[pad.id] ? 'opacity-100 blur-sm' : ''}`}></div>

                        <span className="relative z-10 text-lg md:text-2xl font-bold tracking-widest uppercase opacity-80 group-hover:opacity-100">{pad.id.substring(0, 4)}</span>
                        <span className="relative z-10 text-xs text-white/40 font-mono mt-1 border border-white/20 px-2 rounded-full">{pad.key}</span>
                    </button>
                ))}

            </div>
        </div>
    );
}
