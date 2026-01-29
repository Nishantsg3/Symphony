// violin.js
import { audio } from '../audio.js';

export function renderViolin() {
    const wrapper = document.createElement('div');
    wrapper.className = 'w-full h-full flex justify-around items-center px-20 max-w-lg mx-auto bg-black/20 rounded-xl relative';

    for (let i = 0; i < 4; i++) {
        const str = document.createElement('div');
        str.className = 'h-full w-2 flex flex-col items-center justify-center cursor-pointer group relative';
        str.dataset.vIdx = i;
        str.innerHTML = `
            <div data-vstring="${i}" class="h-full w-1 bg-purple-900 rounded-full transition-all group-hover:bg-purple-700"></div>
        `;

        str.addEventListener('mousedown', () => {
            const keys = ['a', 's', 'd', 'f'];
            window.dispatchEvent(new KeyboardEvent('keydown', { key: keys[i] }));
            setTimeout(() => window.dispatchEvent(new KeyboardEvent('keyup', { key: keys[i] })), 500);
        });

        wrapper.appendChild(str);
    }

    return wrapper;
}

export class Violin {
    constructor() {
        // Improved Bowed String Sound using MonoSynth or FMSynth with adjusted envelopes
        this.synth = new Tone.PolySynth(Tone.FMSynth, {
            voice: Tone.FMSynth,
            options: {
                harmonicity: 3.01,
                modulationIndex: 14,
                oscillator: { type: "sawtooth" },
                envelope: { attack: 0.5, decay: 0.5, sustain: 1, release: 1 }, // Slower attack for bowing
                modulation: { type: "square" },
                modulationEnvelope: { attack: 0.5, decay: 0.5, sustain: 1, release: 0.5 }
            }
        });

        const vibrato = new Tone.Vibrato(6, 0.3).start();
        // connect: Synth -> Vibrato -> MasterBus
        this.synth.chain(vibrato, audio.masterBus);

        this.notes = ['G3', 'D4', 'A4', 'E5'];
        this.keys = ['a', 's', 'd', 'f'];

        this.synth.volume.value = -3;
    }

    handleNoteOn(key) {
        const idx = this.keys.indexOf(key.toLowerCase());
        if (idx !== -1) {
            this.synth.triggerAttack(this.notes[idx]);
            this.animate(idx, true);
        }
    }

    handleNoteOff(key) {
        const idx = this.keys.indexOf(key.toLowerCase());
        if (idx !== -1) {
            this.synth.triggerRelease(this.notes[idx]);
            this.animate(idx, false);
        }
    }

    animate(idx, active) {
        const el = document.querySelector(`[data-vstring="${idx}"]`);
        if (el) {
            if (active) {
                el.style.backgroundColor = '#d8b4fe'; // Purple-300
                el.style.width = '6px';
                el.style.boxShadow = '0 0 15px #a855f7';
            } else {
                el.style.backgroundColor = '';
                el.style.width = '4px';
                el.style.boxShadow = '';
            }
        }
    }

    dispose() {
        this.synth.dispose();
    }
}
