export interface PitchResult {
  frequency: number;
  note: string;
  octave: number;
  midi: number;
  cents: number;
  confidence: number;
}

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function frequencyToNote(freq: number): Omit<PitchResult, 'frequency' | 'confidence'> {
  const midi = 12 * Math.log2(freq / 440) + 69;
  const roundedMidi = Math.round(midi);
  const cents = Math.round((midi - roundedMidi) * 100);
  const octave = Math.floor(roundedMidi / 12) - 1;
  const noteIndex = ((roundedMidi % 12) + 12) % 12;
  return {
    note: NOTE_NAMES[noteIndex],
    octave,
    midi: roundedMidi,
    cents,
  };
}

export function centsBetween(freq1: number, freq2: number): number {
  return 1200 * Math.log2(freq1 / freq2);
}

export function detectPitch(buffer: Float32Array, sampleRate: number): PitchResult | null {
  const bufferSize = buffer.length;

  let rms = 0;
  for (let i = 0; i < bufferSize; i++) {
    rms += buffer[i] * buffer[i];
  }
  rms = Math.sqrt(rms / bufferSize);

  if (rms < 0.008) return null;

  const minLag = Math.floor(sampleRate / 1000);
  const maxLag = Math.floor(sampleRate / 40);
  const effectiveMaxLag = Math.min(maxLag, Math.floor(bufferSize / 2));

  if (effectiveMaxLag <= minLag) return null;

  let bestLag = -1;
  let bestCorrelation = -Infinity;

  for (let lag = minLag; lag <= effectiveMaxLag; lag++) {
    let correlation = 0;
    for (let i = 0; i < bufferSize - lag; i++) {
      correlation += buffer[i] * buffer[i + lag];
    }
    correlation /= (bufferSize - lag);

    if (correlation > bestCorrelation) {
      bestCorrelation = correlation;
      bestLag = lag;
    }
  }

  if (bestLag < 0 || bestCorrelation < 0.05) return null;

  let refinedLag = bestLag;
  if (bestLag > minLag && bestLag < effectiveMaxLag) {
    let corrPrev = 0;
    let corrNext = 0;
    for (let i = 0; i < bufferSize - (bestLag - 1); i++) {
      corrPrev += buffer[i] * buffer[i + bestLag - 1];
    }
    corrPrev /= (bufferSize - (bestLag - 1));
    for (let i = 0; i < bufferSize - (bestLag + 1); i++) {
      corrNext += buffer[i] * buffer[i + bestLag + 1];
    }
    corrNext /= (bufferSize - (bestLag + 1));

    const a = corrPrev;
    const b = bestCorrelation;
    const c = corrNext;
    const denom = 2 * (2 * b - a - c);
    if (Math.abs(denom) > 0.001) {
      refinedLag = bestLag + (c - a) / denom;
    }
  }

  const frequency = sampleRate / refinedLag;
  const { note, octave, midi, cents } = frequencyToNote(frequency);

  return {
    frequency,
    note,
    octave,
    midi,
    cents,
    confidence: Math.min(1, Math.max(0, (bestCorrelation - 0.1) / 0.9)),
  };
}
