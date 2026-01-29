
// Basic Audio Context Wrapper
// We use a singleton pattern for the audio engine

const AudioEngine = {
    started: false,
    reverb: null,
    masterBus: null,

    async init() {
        if (this.started) return;

        // Set lower latency hint for better mobile performance
        Tone.context.latencyHint = 'interactive';

        await Tone.start();
        console.log('Audio Context Started');

        // Master Limiter to prevent clipping/crackling
        const limiter = new Tone.Limiter(-1).toDestination();
        this.masterBus = limiter;
        this.started = true;
    },

    // Helpers for creating instruments with consistent effects
    createSynth() {
        return new Tone.PolySynth(Tone.Synth, {
            maxPolyphony: 10,
            oscillator: { type: 'triangle' },
            envelope: { attack: 0.05, decay: 0.2, sustain: 0.5, release: 1 }
        }).connect(this.masterBus);
    }
};

window.AudioEngine = AudioEngine;
