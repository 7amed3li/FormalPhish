class SonificationEngine {
    private ctx: AudioContext | null = null;
    private oscillators: OscillatorNode[] = [];
    private gainNodes: GainNode[] = [];
    private isMuted: boolean = false;

    constructor() {
        // Initialize on user interaction usually, but we prepare the class
    }

    private init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    public setMute(mute: boolean) {
        this.isMuted = mute;
        if (mute) {
            this.stopAll();
        }
    }

    public playSafeTone() {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        this.stopAll();

        // C Major Chord (C4, E4, G4) - Soothing Sine Waves
        const frequencies = [261.63, 329.63, 392.00];
        const now = this.ctx.currentTime;

        frequencies.forEach(freq => {
            const osc = this.ctx!.createOscillator();
            const gain = this.ctx!.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);

            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.1, now + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 2);

            osc.connect(gain);
            gain.connect(this.ctx!.destination);

            osc.start(now);
            osc.stop(now + 2);

            this.oscillators.push(osc);
            this.gainNodes.push(gain);
        });
    }

    public playRiskTone(intensity: number) {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        this.stopAll();

        // Glitchy / Dissonant Sound based on intensity (0-1)
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        // Use sawtooth for harshness
        osc.type = 'sawtooth';

        // Base frequency + random modulation based on intensity
        const baseFreq = 100 + (intensity * 500);
        osc.frequency.setValueAtTime(baseFreq, now);

        // Frequency modulation for "glitch" effect
        osc.frequency.linearRampToValueAtTime(baseFreq + (Math.random() * 500), now + 0.1);
        osc.frequency.linearRampToValueAtTime(baseFreq - (Math.random() * 200), now + 0.2);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.1 * intensity, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.5);

        this.oscillators.push(osc);
        this.gainNodes.push(gain);
    }

    public playAttackSound() {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        // Short, high-pitch blip for high-speed attacks
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(800 + Math.random() * 200, now);

        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.05);
    }

    private stopAll() {
        // We don't necessarily stop all for overlapping sounds, but for cleanup
        // In a real synth we'd manage voices. Here we rely on auto-stop nodes.
        // This method can be used to hard-cut if needed.
    }
}

export const sonification = new SonificationEngine();
