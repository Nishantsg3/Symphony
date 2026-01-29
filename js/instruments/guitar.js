// guitar.js
import { audio } from '../audio.js';

export function renderGuitar() {
    const wrapper = document.createElement('div');
    wrapper.className = 'w-full h-full flex flex-col justify-around py-10 px-10 relative bg-black/20 rounded-xl max-w-2xl';

    // Fret markers
    wrapper.innerHTML = `
        <div class="absolute left-1/4 top-0 bottom-0 w-1 bg-white/10"></div>
        <div class="absolute left-2/4 top-0 bottom-0 w-1 bg-white/10"></div>
        <div class="absolute left-3/4 top-0 bottom-0 w-1 bg-white/10"></div>
    `;

    for (let i = 0; i < 6; i++) {
        const str = document.createElement('div');
        str.className = 'w-full flex items-center justify-center relative h-8 cursor-pointer group';
        str.dataset.idx = i;
        str.innerHTML = `
            <div data-string="${i}" class="w-full h-1 bg-zinc-500 rounded-full transition-all group-hover:bg-zinc-400 shadow-md"></div>
        `;

        // Click to strum
        str.addEventListener('mousedown', () => {
            // Fake key press for now to reuse logic, or direct call
            // Let's reuse logic by mapping idx to key
            const keys = ['a', 's', 'd', 'f', 'g', 'h'];
            window.dispatchEvent(new KeyboardEvent('keydown', { key: keys[i] }));
            setTimeout(() => window.dispatchEvent(new KeyboardEvent('keyup', { key: keys[i] })), 200);
        });

        wrapper.appendChild(str);
    }

    return wrapper;
}

constructor() {
    // Karplus-Strong string synthesis for realistic plucked sound
    this.synth = new Tone.PolySynth(Tone.PluckSynth, {
        attackNoise: 1,
        dampening: 4000,
        resonance: 0.98
    });

    // Effects for body resonance
    this.delay = new Tone.PingPongDelay({
        delayTime: "8n",
        feedback: 0.2,
        wet: 0.1
    });

    const ch = new Tone.Chorus(4, 2.5, 0.1).start();

    // Chain: Synth -> Chorus -> Delay -> MasterBus
    this.synth.chain(ch, this.delay, audio.masterBus);

    this.notes = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'];
    this.keys = ['a', 's', 'd', 'f', 'g', 'h'];

    // Volume adjustments
    this.synth.volume.value = -5;
}

handleNoteOn(key) {
    const idx = this.keys.indexOf(key.toLowerCase());
    if (idx !== -1) {
        const note = this.notes[idx];
        this.synth.triggerAttack(note);
        this.animateString(idx, true);
    }
}

handleNoteOff(key) {
    const idx = this.keys.indexOf(key.toLowerCase());
    if (idx !== -1) {
        this.animateString(idx, false);
    }
}

animateString(idx, active) {
    const el = document.querySelector(`[data-string="${idx}"]`);
    if (el) {
        // CSS Animation
        if (active) {
            el.style.backgroundColor = 'white';
            el.style.transform = 'scaleY(2)';
            el.style.boxShadow = '0 0 10px white';
        } else {
            el.style.backgroundColor = '';
            el.style.transform = 'scaleY(1)';
            el.style.boxShadow = '';
        }
    }
}

dispose() {
    this.synth.dispose();
    this.delay.dispose();
}
}
