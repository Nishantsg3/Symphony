// piano.js
import { audio } from '../audio.js';

export function renderPiano() {
    const wrapper = document.createElement('div');
    wrapper.className = 'flex items-start bg-black/40 p-4 rounded-xl relative';

    // HTML Structure for Octaves 4 and 5
    // We'll generate keys programmatically
    const NOTE_MAP = [
        { note: 'C', type: 'white', label: 'A' },
        { note: 'C#', type: 'black', label: 'W' },
        { note: 'D', type: 'white', label: 'S' },
        { note: 'D#', type: 'black', label: 'E' },
        { note: 'E', type: 'white', label: 'D' },
        { note: 'F', type: 'white', label: 'F' },
        { note: 'F#', type: 'black', label: 'T' },
        { note: 'G', type: 'white', label: 'G' },
        { note: 'G#', type: 'black', label: 'Y' },
        { note: 'A', type: 'white', label: 'H' },
        { note: 'A#', type: 'black', label: 'U' },
        { note: 'B', type: 'white', label: 'J' },
    ];

    [4, 5].forEach(octave => {
        const octaveDiv = document.createElement('div');
        octaveDiv.className = 'flex relative';

        NOTE_MAP.forEach(n => {
            const keyEl = document.createElement('div');
            const noteId = `${n.note}${octave}`;
            keyEl.dataset.note = noteId;

            if (n.type === 'white') {
                keyEl.className = `w-14 h-48 md:w-16 md:h-64 bg-white rounded-b-md mx-[1px] relative flex flex-col justify-end pb-4 items-center transition-transform duration-75 text-zinc-900 cursor-pointer key-white`;
                keyEl.innerHTML = `<span class="font-bold opacity-50 text-xl">${n.label}</span><span class="text-xs opacity-30">${noteId}</span>`;
            } else {
                keyEl.className = `w-10 h-32 md:w-10 md:h-40 bg-zinc-900 absolute z-10 rounded-b-md border border-zinc-700 mx-[-1.25rem] left-0 flex flex-col justify-end pb-3 items-center key-black`;
                // Black key positioning hack: we just let them flow but might need absolute logic like before
                // Actually, simple static HTML structure is easiest.
                // Let's rely on the previous Flex logic which was robust.
            }

            // Mouse Events
            keyEl.addEventListener('mousedown', () => window.dispatchEvent(new KeyboardEvent('keydown', { key: n.label.toLowerCase() })));
            keyEl.addEventListener('mouseup', () => window.dispatchEvent(new KeyboardEvent('keyup', { key: n.label.toLowerCase() })));

            octaveDiv.appendChild(keyEl);
        });

        wrapper.appendChild(octaveDiv);
    });

    // Fix Black Key Positioning logic requires proper interleaving.
    // Simplifying for Vanilla: Just return a block.
    // Actually, let's use the cleaner implementation:
    wrapper.innerHTML = ''; // Reset

    [4, 5].forEach(octave => {
        const oDiv = document.createElement('div');
        oDiv.className = 'flex relative';
        oDiv.innerHTML = `
            <div data-note="C${octave}" data-key="a" class="w-16 h-64 bg-white rounded-b-md mx-px flex flex-col justify-end items-center pb-4 cursor-pointer hover:bg-gray-100 transition-colors">A</div>
            <div data-note="C#${octave}" data-key="w" class="w-10 h-40 bg-black absolute left-10 z-10 rounded-b-md cursor-pointer border border-zinc-700"></div>
            
            <div data-note="D${octave}" data-key="s" class="w-16 h-64 bg-white rounded-b-md mx-px flex flex-col justify-end items-center pb-4 cursor-pointer hover:bg-gray-100 transition-colors">S</div>
            <div data-note="D#${octave}" data-key="e" class="w-10 h-40 bg-black absolute left-28 z-10 rounded-b-md cursor-pointer border border-zinc-700"></div>
            
            <div data-note="E${octave}" data-key="d" class="w-16 h-64 bg-white rounded-b-md mx-px flex flex-col justify-end items-center pb-4 cursor-pointer hover:bg-gray-100 transition-colors">D</div>
            
            <div data-note="F${octave}" data-key="f" class="w-16 h-64 bg-white rounded-b-md mx-px flex flex-col justify-end items-center pb-4 cursor-pointer hover:bg-gray-100 transition-colors">F</div>
            <div data-note="F#${octave}" data-key="t" class="w-10 h-40 bg-black absolute right-[8.5rem] z-10 rounded-b-md cursor-pointer border border-zinc-700"></div>
            
            <div data-note="G${octave}" data-key="g" class="w-16 h-64 bg-white rounded-b-md mx-px flex flex-col justify-end items-center pb-4 cursor-pointer hover:bg-gray-100 transition-colors">G</div>
            <div data-note="G#${octave}" data-key="y" class="w-10 h-40 bg-black absolute right-[4.2rem] z-10 rounded-b-md cursor-pointer border border-zinc-700"></div>

            <div data-note="A${octave}" data-key="h" class="w-16 h-64 bg-white rounded-b-md mx-px flex flex-col justify-end items-center pb-4 cursor-pointer hover:bg-gray-100 transition-colors">H</div>
            <div data-note="A#${octave}" data-key="u" class="w-10 h-40 bg-black absolute right-0 z-10 rounded-b-md cursor-pointer border border-zinc-700" style="margin-right: -1.25rem"></div>

            <div data-note="B${octave}" data-key="j" class="w-16 h-64 bg-white rounded-b-md mx-px flex flex-col justify-end items-center pb-4 cursor-pointer hover:bg-gray-100 transition-colors">J</div>
        `;

        // Bind click events
        Array.from(oDiv.children).forEach(k => {
            k.addEventListener('mousedown', () => {
                window.dispatchEvent(new KeyboardEvent('keydown', { key: k.dataset.key }));
            });
            k.addEventListener('mouseup', () => {
                window.dispatchEvent(new KeyboardEvent('keyup', { key: k.dataset.key }));
            });
        });

        wrapper.appendChild(oDiv);
    });

    return wrapper;
}

export class Piano {
    constructor() {
        this.synth = new Tone.Sampler({
            urls: {
                C4: "C4.mp3",
                D#4: "Ds4.mp3",
                F#4: "Fs4.mp3",
                A4: "A4.mp3",
            },
            release: 1,
            baseUrl: "https://tonejs.github.io/audio/salamander/",
        }).connect(audio.masterBus);

        // Map Keys to Notes (Simple single octave map for now or 2)
        this.keyMap = {
            'a': 'C4', 'w': 'C#4', 's': 'D4', 'e': 'D#4', 'd': 'E4', 'f': 'F4', 't': 'F#4',
            'g': 'G4', 'y': 'G#4', 'h': 'A4', 'u': 'A#4', 'j': 'B4', 'k': 'C5'
        };
    }

    handleNoteOn(key) {
        const note = this.keyMap[key.toLowerCase()];
        if (note) {
            this.synth.triggerAttack(note);
            this.visualize(key, true);
        }
    }

    handleNoteOff(key) {
        const note = this.keyMap[key.toLowerCase()];
        if (note) {
            this.synth.triggerRelease(note);
            this.visualize(key, false);
        }
    }

    visualize(key, active) {
        // Find element
        const els = document.querySelectorAll(`[data-key="${key.toLowerCase()}"]`);
        els.forEach(el => {
            if (active) el.classList.add('active-key');
            else el.classList.remove('active-key');
        });
    }

    dispose() {
        this.synth.dispose();
    }
}
