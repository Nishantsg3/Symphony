
// Imports removed for global scope
const { useEffect, useState, useRef } = React;

const PIANO_NOTES = [
    { note: 'C', type: 'white', label: 'A', key: 'a' },
    { note: 'C#', type: 'black', label: 'W', relativePos: 12.5, key: 'w' }, // Mathematical Center (1/8)
    { note: 'D', type: 'white', label: 'S', key: 's' },
    { note: 'D#', type: 'black', label: 'E', relativePos: 25.0, key: 'e' }, // Mathematical Center (2/8)
    { note: 'E', type: 'white', label: 'D', key: 'd' },
    { note: 'F', type: 'white', label: 'F', key: 'f' },
    { note: 'F#', type: 'black', label: 'T', relativePos: 50.0, key: 't' }, // Mathematical Center (4/8)
    { note: 'G', type: 'white', label: 'G', key: 'g' },
    { note: 'G#', type: 'black', label: 'Y', relativePos: 62.5, key: 'y' }, // Mathematical Center (5/8)
    { note: 'A', type: 'white', label: 'H', key: 'h' },
    { note: 'A#', type: 'black', label: 'U', relativePos: 75.0, key: 'u' }, // Mathematical Center (6/8)
    { note: 'B', type: 'white', label: 'J', key: 'j' },
    { note: 'C', type: 'white', label: 'K', key: 'k', octaveOffset: 1 }, // Added High C
];

window.Piano = function Piano() {
    const [synth, setSynth] = useState(null);
    const [activeNotes, setActiveNotes] = useState(new Set());

    useEffect(() => {
        const AE = window.AudioEngine;
        if (!AE) return;
        const s = AE.createSynth();

        // Switch to a nicer Piano-like envelope
        s.set({
            oscillator: { type: 'triangle' },
            envelope: { attack: 0.02, decay: 0.1, sustain: 0.3, release: 2 }
        });

        setSynth(s);
        return () => s.dispose();
    }, []);

    const playNote = (note, octave) => {
        if (!synth) return;
        const fullNote = `${note}${octave}`;

        // Force release previous instance if exists (fix re-triggering)
        synth.triggerRelease(fullNote);
        synth.triggerAttack(fullNote);

        setActiveNotes(prev => new Set(prev).add(fullNote));
    };

    const stopNote = (note, octave) => {
        if (!synth) return;
        const fullNote = `${note}${octave}`;
        synth.triggerRelease(fullNote);
        setActiveNotes(prev => {
            const next = new Set(prev);
            next.delete(fullNote);
            return next;
        });
    };

    // Setup Keyboard Listeners
    useEffect(() => {
        const keyMap = {
            'a': 'C4', 'w': 'C#4', 's': 'D4', 'e': 'D#4', 'd': 'E4', 'f': 'F4', 't': 'F#4',
            'g': 'G4', 'y': 'G#4', 'h': 'A4', 'u': 'A#4', 'j': 'B4', 'k': 'C5'
        };

        const handleDown = (e) => {
            if (e.repeat) return;
            const note = keyMap[e.key.toLowerCase()];
            if (note) {
                synth?.triggerAttack(note);
                setActiveNotes(prev => new Set(prev).add(note));
            }
        };

        const handleUp = (e) => {
            const note = keyMap[e.key.toLowerCase()];
            if (note) {
                synth?.triggerRelease(note);
                setActiveNotes(prev => {
                    const next = new Set(prev);
                    next.delete(note);
                    return next;
                });
            }
        };

        window.addEventListener('keydown', handleDown);
        window.addEventListener('keyup', handleUp);
        return () => {
            window.removeEventListener('keydown', handleDown);
            window.removeEventListener('keyup', handleUp);
        };
    }, [synth]);

    // We only render one octave (4) for simplicity on mobile
    const octave = 4;
    return (
        <div className="flex justify-center items-center py-4 w-full h-full relative select-none touch-none px-2 overflow-hidden">
            <div className="flex w-full max-w-2xl h-64 md:h-80 relative bg-black/80 p-1 rounded-xl shadow-2xl ring-1 ring-white/10 z-10">

                {/* Render White Keys First (Flex Container) */}
                <div className="flex w-full h-full">
                    {PIANO_NOTES.filter(n => n.type === 'white').map(n => {
                        const noteOctave = octave + (n.octaveOffset || 0);
                        const noteId = `${n.note}${noteOctave}`;
                        const isActive = activeNotes.has(noteId);
                        return (
                            <div
                                key={noteId}
                                onMouseDown={() => playNote(n.note, noteOctave)}
                                onMouseUp={() => stopNote(n.note, noteOctave)}
                                onMouseLeave={() => stopNote(n.note, noteOctave)}
                                onTouchStart={(e) => { e.preventDefault(); playNote(n.note, noteOctave); }}
                                onTouchEnd={(e) => { e.preventDefault(); stopNote(n.note, noteOctave); }}
                                style={{ width: '12.5%' }}
                                className={`
                                    rounded-b-md relative transition-colors duration-75 flex items-end justify-center pb-4 border-r border-black/10 last:border-0
                                    ${isActive ? 'bg-zinc-300' : 'bg-white'}
                                `}
                            >
                                <span className="text-zinc-400 font-bold text-sm md:text-lg hidden md:block">{n.label}</span>
                                <span className="text-zinc-400 font-bold text-sm md:text-lg md:hidden">{n.note}</span>
                            </div>
                        )
                    })}
                </div>

                {/* Render Black Keys Absolutely Overlaying */}
                <div className="absolute top-1 left-0 w-full h-[60%] pointer-events-none px-[1px]">
                    {PIANO_NOTES.filter(n => n.type === 'black').map(n => {
                        const noteId = `${n.note}${octave}`;
                        const isActive = activeNotes.has(noteId);
                        return (
                            <div
                                key={noteId}
                                className="absolute h-full w-[6%] -translate-x-1/2 z-10 pointer-events-auto"
                                style={{ left: `${n.relativePos}%` }}
                            >
                                <div
                                    onMouseDown={() => playNote(n.note, octave)}
                                    onMouseUp={() => stopNote(n.note, octave)}
                                    onMouseLeave={() => stopNote(n.note, octave)}
                                    onTouchStart={(e) => { e.preventDefault(); playNote(n.note, octave); }}
                                    onTouchEnd={(e) => { e.preventDefault(); stopNote(n.note, octave); }}
                                    className={`
                                        w-full h-full rounded-b-md border-x border-b border-black/50 transition-colors duration-75 shadow-lg flex items-end justify-center pb-2
                                        ${isActive ? 'bg-zinc-700' : 'bg-black'}
                                     `}
                                >
                                    <span className="text-white/60 font-bold text-xs hidden md:block">{n.label}</span>
                                    <span className="text-white/60 font-bold text-[10px] md:hidden">{n.note}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div >
        </div >
    );
}
