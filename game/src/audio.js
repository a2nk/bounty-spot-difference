export function createAudio() {
  let context = null;
  let muted = false;
  let master = null;
  let pad = null;

  function ready() {
    if (!context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = muted ? 0 : .42;
      master.connect(context.destination);
      pad = context.createGain();
      pad.gain.value = .025;
      pad.connect(master);
      for (const [frequency, wave] of [[110, 'sine'], [164.81, 'triangle']]) {
        const oscillator = context.createOscillator();
        const volume = context.createGain();
        oscillator.type = wave;
        oscillator.frequency.value = frequency;
        volume.gain.value = .35;
        oscillator.connect(volume);
        volume.connect(pad);
        oscillator.start();
      }
    }
    if (context.state === 'suspended') context.resume();
    return context;
  }

  function note(frequency, start, duration, volume, wave = 'sine') {
    const audio = ready();
    if (!audio || muted) return;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * .72, start + duration);
    gain.gain.setValueAtTime(.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + .018);
    gain.gain.exponentialRampToValueAtTime(.001, start + duration);
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start(start);
    oscillator.stop(start + duration + .03);
  }

  return {
    unlock: ready,
    find() {
      const audio = ready();
      if (!audio || muted) return;
      const now = audio.currentTime;
      note(659.25, now, .24, .22);
      note(987.77, now + .08, .34, .18, 'triangle');
      note(1318.5, now + .17, .42, .12);
    },
    wrong() {
      const audio = ready();
      if (audio && !muted) note(146.83, audio.currentTime, .14, .09, 'triangle');
    },
    complete() {
      const audio = ready();
      if (!audio || muted) return;
      const now = audio.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
        note(frequency, now + index * .12, .48, .16);
      });
    },
    toggle() {
      muted = !muted;
      if (master) master.gain.setTargetAtTime(muted ? 0 : .42, context.currentTime, .025);
      return muted;
    },
    get muted() { return muted; },
  };
}
