// drums.js
import { audio } from '../audio.js';

const PADS = [
    { label: 'Kick', key: 'a', color: 'bg-red-500' },
    { label: 'Snare', key: 's', color: 'bg-blue-500' },
    { label: 'HiHat', key: 'd', color: 'bg-yellow-500' },
    { label: 'OpenHat', key: 'f', color: 'bg-yellow-400' },
    { label: 'Tom L', key: 'g', color: 'bg-green-600' },
    { label: 'Tom H', key: 'h', color: 'bg-green-500' },
    { label: 'Crash', key: 'j', color: 'bg-purple-500' },
    { label: 'Ride', key: 'k', color: 'bg-purple-400' }
];

export function renderDrums() {
    const wrapper = document.createElement('div');
    wrapper.className = 'grid grid-cols-4 gap-4 md:gap-8 max-w-4xl w-full';

    PADS.forEach(pad => {
        const p = document.createElement('div');
        p.className = `aspect-square rounded-2xl glass-panel flex flex-col items-center justify-center cursor-pointer transition-transform relative overflow-hidden select-none`;
        p.dataset.key = pad.key;
        p.innerHTML = `
            <div class="absolute inset-0 ${pad.color} opacity-20 pointer-events-none"></div>
            <span class="text-2xl font-bold relative z-10 pointer-events-none">${pad.label}</span>
            <span class="text-xs absolute bottom-4 right-4 opacity-50 border border-white/20 px-2 rounded">${pad.key.toUpperCase()}</span>
        `;

        p.addEventListener('mousedown', () => {
            window.dispatchEvent(new KeyboardEvent('keydown', { key: pad.key }));
            setTimeout(() => window.dispatchEvent(new KeyboardEvent('keyup', { key: pad.key })), 100);
        });

        wrapper.appendChild(p);
    });

    return wrapper;
}

export class Drums {
    constructor() {
        this.kick = new Tone.MembraneSynth().connect(audio.masterBus);
        this.snare = new Tone.NoiseSynth().connect(audio.masterBus);
        this.hat = new Tone.MetalSynth({ envelope: { attack: 0.001, decay: 0.1, release: 0.01 } }).connect(audio.masterBus);
        this.tom = new Tone.MembraneSynth({ pitchDecay: 0.008 }).connect(audio.masterBus);
        this.crash = new Tone.MetalSynth({ harmonicity: 5.1, modulationIndex: 32, resonance: 4000, envelope: { decay: 1.4 } }).connect(audio.masterBus);
    }

    handleNoteOn(key) {
        switch (key.toLowerCase()) {
            case 'a': this.kick.triggerAttackRelease("C1", "8n"); break;
            case 's': this.snare.triggerAttackRelease("8n"); break;
            case 'd': this.hat.triggerAttackRelease(32, "8n", '+0', 0.5); break;
            case 'f': this.hat.triggerAttackRelease(32, "4n", '+0', 1); break;
            case 'g': this.tom.triggerAttackRelease("G1", "8n"); break;
            case 'h': this.tom.triggerAttackRelease("C2", "8n"); break;
            case 'j': this.crash.triggerAttackRelease(200, "1n"); break;
            case 'k': this.crash.triggerAttackRelease(200, "1n"); break; // ride same for now
        }
        this.visualize(key);
    }

    handleNoteOff(key) {
        // Drums are one-shot usually
    }

    visualize(key) {
        const el = document.querySelector(`[data-key="${key.toLowerCase()}"]`);
        if (el) {
            el.classList.add('active-pad');
            setTimeout(() => el.classList.remove('active-pad'), 100);
        }
    }

    dispose() {
        this.kick.dispose();
        this.snare.dispose();
        this.hat.dispose();
        this.tom.dispose();
        this.crash.dispose();
    }
}
