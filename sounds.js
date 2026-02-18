// Sound Effects for Pharaoh's Fortune - Ancient Egyptian Theme
class SlotSounds {
    constructor() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.masterVolume = 0.3; // 30% volume
    }

    // Reel spin sound - desert wind swoosh
    playSpinSound() {
        const duration = 1.2;

        // Low desert rumble
        const rumble = this.audioContext.createOscillator();
        const rumbleGain = this.audioContext.createGain();
        rumble.connect(rumbleGain);
        rumbleGain.connect(this.audioContext.destination);

        rumble.type = 'sine';
        rumble.frequency.setValueAtTime(60, this.audioContext.currentTime);
        rumble.frequency.exponentialRampToValueAtTime(120, this.audioContext.currentTime + duration * 0.3);
        rumble.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + duration);

        rumbleGain.gain.setValueAtTime(0, this.audioContext.currentTime);
        rumbleGain.gain.linearRampToValueAtTime(this.masterVolume * 0.4, this.audioContext.currentTime + 0.1);
        rumbleGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        rumble.start(this.audioContext.currentTime);
        rumble.stop(this.audioContext.currentTime + duration);

        // Desert wind whoosh (filtered noise)
        const noise = this.audioContext.createBufferSource();
        const noiseBuffer = this.audioContext.createBuffer(1, this.audioContext.sampleRate * duration, this.audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        for (let i = 0; i < noiseBuffer.length; i++) {
            output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.audioContext.sampleRate * 0.5));
        }

        noise.buffer = noiseBuffer;
        const noiseGain = this.audioContext.createGain();
        const noiseFilter = this.audioContext.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.setValueAtTime(400, this.audioContext.currentTime);
        noiseFilter.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + duration * 0.5);
        noiseFilter.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + duration);
        noiseFilter.Q.value = 2;

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.audioContext.destination);

        noiseGain.gain.setValueAtTime(this.masterVolume * 0.25, this.audioContext.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        noise.start(this.audioContext.currentTime);

        // Mystical shimmer (subtle high sine)
        const shimmer = this.audioContext.createOscillator();
        const shimmerGain = this.audioContext.createGain();
        shimmer.connect(shimmerGain);
        shimmerGain.connect(this.audioContext.destination);

        shimmer.type = 'sine';
        shimmer.frequency.setValueAtTime(600, this.audioContext.currentTime);
        shimmer.frequency.exponentialRampToValueAtTime(1200, this.audioContext.currentTime + duration * 0.4);
        shimmer.frequency.exponentialRampToValueAtTime(300, this.audioContext.currentTime + duration);

        shimmerGain.gain.setValueAtTime(0, this.audioContext.currentTime);
        shimmerGain.gain.linearRampToValueAtTime(this.masterVolume * 0.15, this.audioContext.currentTime + 0.05);
        shimmerGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        shimmer.start(this.audioContext.currentTime);
        shimmer.stop(this.audioContext.currentTime + duration);
    }

    // Win sound - ancient harp ascending arpeggio (pentatonic)
    playWinSound(winAmount) {
        const baseFreq = 330; // E4
        // Pentatonic scale intervals: root, maj2, maj3, p5, maj6
        const notes = [0, 2, 4, 7, 9]; // E pentatonic
        const noteDuration = 0.18;

        notes.forEach((semitone, index) => {
            const freq = baseFreq * Math.pow(2, semitone / 12);
            const startTime = this.audioContext.currentTime + (index * noteDuration);

            // Main harp tone
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.type = 'triangle'; // Softer, harp-like
            oscillator.frequency.setValueAtTime(freq, startTime);

            gainNode.gain.setValueAtTime(0, startTime);
            gainNode.gain.linearRampToValueAtTime(this.masterVolume * 0.5, startTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + noteDuration * 1.5);

            oscillator.start(startTime);
            oscillator.stop(startTime + noteDuration * 1.5);

            // Harmonic overtone for richness
            const overtone = this.audioContext.createOscillator();
            const overtoneGain = this.audioContext.createGain();
            overtone.connect(overtoneGain);
            overtoneGain.connect(this.audioContext.destination);

            overtone.type = 'sine';
            overtone.frequency.setValueAtTime(freq * 2, startTime);
            overtoneGain.gain.setValueAtTime(0, startTime);
            overtoneGain.gain.linearRampToValueAtTime(this.masterVolume * 0.15, startTime + 0.01);
            overtoneGain.gain.exponentialRampToValueAtTime(0.01, startTime + noteDuration);

            overtone.start(startTime);
            overtone.stop(startTime + noteDuration);
        });
    }

    // Big win sound - triumphant Egyptian fanfare
    playBigWinSound() {
        const duration = 1.2;

        // Deep ceremonial drum
        const drum = this.audioContext.createOscillator();
        const drumGain = this.audioContext.createGain();
        drum.connect(drumGain);
        drumGain.connect(this.audioContext.destination);
        drum.type = 'sine';
        drum.frequency.setValueAtTime(100, this.audioContext.currentTime);
        drum.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.3);
        drumGain.gain.setValueAtTime(this.masterVolume * 0.7, this.audioContext.currentTime);
        drumGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
        drum.start();
        drum.stop(this.audioContext.currentTime + 0.5);

        // Fanfare horns - open fifths (ancient brass feel)
        const hornNotes = [220, 330, 440, 550, 660]; // A-based overtone series
        hornNotes.forEach((freq, i) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.connect(gain);
            gain.connect(this.audioContext.destination);

            const startTime = this.audioContext.currentTime + (i * 0.12);
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, startTime);

            // Filter for warmer brass sound
            const filter = this.audioContext.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 1500;
            osc.disconnect();
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.audioContext.destination);

            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(this.masterVolume * 0.25, startTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);

            osc.start(startTime);
            osc.stop(startTime + 0.4);
        });

        // Cymbal crash (filtered noise)
        const crash = this.audioContext.createBufferSource();
        const crashBuffer = this.audioContext.createBuffer(1, this.audioContext.sampleRate * 0.8, this.audioContext.sampleRate);
        const crashOutput = crashBuffer.getChannelData(0);
        for (let i = 0; i < crashBuffer.length; i++) {
            crashOutput[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.audioContext.sampleRate * 0.3));
        }
        crash.buffer = crashBuffer;
        const crashGain = this.audioContext.createGain();
        const crashFilter = this.audioContext.createBiquadFilter();
        crashFilter.type = 'highpass';
        crashFilter.frequency.value = 3000;
        crash.connect(crashFilter);
        crashFilter.connect(crashGain);
        crashGain.connect(this.audioContext.destination);
        crashGain.gain.setValueAtTime(this.masterVolume * 0.2, this.audioContext.currentTime + 0.3);
        crashGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 1.0);
        crash.start(this.audioContext.currentTime + 0.3);
    }

    // Bonus trigger sound - mysterious mystical chord (Phrygian)
    playBonusSound() {
        const duration = 1.0;
        // D Phrygian chord: D, Eb, A (mystical/exotic)
        const freqs = [293.66, 311.13, 440.00, 587.33];

        freqs.forEach((freq, index) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.connect(gain);
            gain.connect(this.audioContext.destination);

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);

            // Slow vibrato for mystical feel
            const vibrato = this.audioContext.createOscillator();
            const vibratoGain = this.audioContext.createGain();
            vibrato.frequency.value = 5;
            vibratoGain.gain.value = 3;
            vibrato.connect(vibratoGain);
            vibratoGain.connect(osc.frequency);
            vibrato.start();
            vibrato.stop(this.audioContext.currentTime + duration);

            gain.gain.setValueAtTime(0, this.audioContext.currentTime);
            gain.gain.linearRampToValueAtTime(this.masterVolume * 0.35, this.audioContext.currentTime + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

            osc.start();
            osc.stop(this.audioContext.currentTime + duration);
        });
    }

    // Reel stop sound - stone block thunk
    playReelStopSound() {
        // Low frequency thunk (stone hitting stone)
        const thunk = this.audioContext.createOscillator();
        const thunkGain = this.audioContext.createGain();
        thunk.connect(thunkGain);
        thunkGain.connect(this.audioContext.destination);

        thunk.type = 'sine';
        thunk.frequency.setValueAtTime(150, this.audioContext.currentTime);
        thunk.frequency.exponentialRampToValueAtTime(60, this.audioContext.currentTime + 0.08);

        thunkGain.gain.setValueAtTime(this.masterVolume * 0.35, this.audioContext.currentTime);
        thunkGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);

        thunk.start();
        thunk.stop(this.audioContext.currentTime + 0.1);

        // Short noise burst for impact texture
        const noise = this.audioContext.createBufferSource();
        const noiseBuffer = this.audioContext.createBuffer(1, this.audioContext.sampleRate * 0.04, this.audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        for (let i = 0; i < noiseBuffer.length; i++) {
            output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.audioContext.sampleRate * 0.01));
        }

        noise.buffer = noiseBuffer;
        const noiseGain = this.audioContext.createGain();
        const noiseFilter = this.audioContext.createBiquadFilter();
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.value = 600;

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.audioContext.destination);

        noiseGain.gain.setValueAtTime(this.masterVolume * 0.15, this.audioContext.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.04);

        noise.start();
    }

    // Ancient Egyptian ambient music - Middle Eastern pentatonic with drone
    startCasinoAmbient() {
        if (this.ambientStarted) return;
        this.ambientStarted = true;

        const playAmbientLoop = () => {
            // Egyptian scale (D Phrygian dominant / Hijaz): D, Eb, F#, G, A, Bb, C
            const chordProgressions = [
                [146.83, 185.00, 220.00], // D, F#, A (D major - exotic)
                [155.56, 196.00, 246.94], // Eb, G, B (Eb aug - tension)
                [146.83, 174.61, 220.00], // D, F, A (D minor - mystery)
                [130.81, 164.81, 196.00]  // C, E, G (C major - resolve)
            ];

            const chordDuration = 4.0;

            chordProgressions.forEach((chord, index) => {
                const startTime = this.audioContext.currentTime + (index * chordDuration);

                // Drone bass note (D)
                if (index === 0) {
                    const drone = this.audioContext.createOscillator();
                    const droneGain = this.audioContext.createGain();
                    drone.connect(droneGain);
                    droneGain.connect(this.audioContext.destination);

                    drone.type = 'sine';
                    drone.frequency.setValueAtTime(73.42, startTime); // D2 drone
                    droneGain.gain.setValueAtTime(0, startTime);
                    droneGain.gain.linearRampToValueAtTime(this.masterVolume * 0.04, startTime + 1);
                    droneGain.gain.linearRampToValueAtTime(this.masterVolume * 0.03, startTime + chordDuration * 4 - 1);
                    droneGain.gain.linearRampToValueAtTime(0, startTime + chordDuration * 4);

                    drone.start(startTime);
                    drone.stop(startTime + chordDuration * 4);
                }

                // Chord tones with triangle wave (softer, flute-like)
                chord.forEach((freq) => {
                    const osc = this.audioContext.createOscillator();
                    const gain = this.audioContext.createGain();

                    osc.connect(gain);
                    gain.connect(this.audioContext.destination);

                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(freq * 0.5, startTime); // Lower octave

                    // Slow vibrato
                    const vibrato = this.audioContext.createOscillator();
                    const vibratoGain = this.audioContext.createGain();
                    vibrato.frequency.value = 4;
                    vibratoGain.gain.value = 1.5;
                    vibrato.connect(vibratoGain);
                    vibratoGain.connect(osc.frequency);
                    vibrato.start(startTime);
                    vibrato.stop(startTime + chordDuration);

                    gain.gain.setValueAtTime(0, startTime);
                    gain.gain.linearRampToValueAtTime(this.masterVolume * 0.04, startTime + 0.3);
                    gain.gain.linearRampToValueAtTime(this.masterVolume * 0.025, startTime + chordDuration - 0.5);
                    gain.gain.linearRampToValueAtTime(0, startTime + chordDuration);

                    osc.start(startTime);
                    osc.stop(startTime + chordDuration);
                });
            });

            // Loop every 16 seconds
            setTimeout(playAmbientLoop, 16000);
        };

        playAmbientLoop();
    }
}

// Export for use in script.js
const slotSounds = new SlotSounds();

// Resume audio context and start ambient music on first user interaction
document.addEventListener('click', () => {
    // Resume audio context (required by modern browsers)
    if (slotSounds.audioContext.state === 'suspended') {
        slotSounds.audioContext.resume();
    }
    slotSounds.startCasinoAmbient();
    console.log('Audio system activated!');
}, { once: true });
