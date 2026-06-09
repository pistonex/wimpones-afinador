export interface TuningNote {
  name: string;
  octave: number;
  frequency: number;
  midi: number;
}

export interface Tuning {
  name: string;
  notes: TuningNote[];
}

export const INSTRUMENTS = {
  GUITAR: 'guitar',
  BASS: 'bass',
} as const;

export type Instrument = (typeof INSTRUMENTS)[keyof typeof INSTRUMENTS];

const STANDARD_GUITAR: Tuning = {
  name: 'Estándar',
  notes: [
    { name: 'E', octave: 2, frequency: 82.41, midi: 40 },
    { name: 'A', octave: 2, frequency: 110.00, midi: 45 },
    { name: 'D', octave: 3, frequency: 146.83, midi: 50 },
    { name: 'G', octave: 3, frequency: 196.00, midi: 55 },
    { name: 'B', octave: 3, frequency: 246.94, midi: 59 },
    { name: 'E', octave: 4, frequency: 329.63, midi: 64 },
  ],
};

const STANDARD_BASS: Tuning = {
  name: 'Estándar',
  notes: [
    { name: 'E', octave: 1, frequency: 41.20, midi: 28 },
    { name: 'A', octave: 1, frequency: 55.00, midi: 33 },
    { name: 'D', octave: 2, frequency: 73.42, midi: 38 },
    { name: 'G', octave: 2, frequency: 98.00, midi: 43 },
  ],
};

const GUITAR_TUNINGS: Record<string, Tuning> = {
  standard: STANDARD_GUITAR,
  dropD: {
    name: 'Drop D',
    notes: [
      { name: 'D', octave: 2, frequency: 73.42, midi: 38 },
      { name: 'A', octave: 2, frequency: 110.00, midi: 45 },
      { name: 'D', octave: 3, frequency: 146.83, midi: 50 },
      { name: 'G', octave: 3, frequency: 196.00, midi: 55 },
      { name: 'B', octave: 3, frequency: 246.94, midi: 59 },
      { name: 'E', octave: 4, frequency: 329.63, midi: 64 },
    ],
  },
  halfStepDown: {
    name: 'Half Step Down',
    notes: [
      { name: 'D#', octave: 2, frequency: 77.78, midi: 39 },
      { name: 'G#', octave: 2, frequency: 103.83, midi: 44 },
      { name: 'C#', octave: 3, frequency: 138.59, midi: 49 },
      { name: 'F#', octave: 3, frequency: 185.00, midi: 54 },
      { name: 'A#', octave: 3, frequency: 233.08, midi: 58 },
      { name: 'D#', octave: 4, frequency: 311.13, midi: 63 },
    ],
  },
  openG: {
    name: 'Open G',
    notes: [
      { name: 'D', octave: 2, frequency: 73.42, midi: 38 },
      { name: 'G', octave: 2, frequency: 98.00, midi: 43 },
      { name: 'D', octave: 3, frequency: 146.83, midi: 50 },
      { name: 'G', octave: 3, frequency: 196.00, midi: 55 },
      { name: 'B', octave: 3, frequency: 246.94, midi: 59 },
      { name: 'D', octave: 4, frequency: 293.66, midi: 62 },
    ],
  },
  dadgad: {
    name: 'DADGAD',
    notes: [
      { name: 'D', octave: 2, frequency: 73.42, midi: 38 },
      { name: 'A', octave: 2, frequency: 110.00, midi: 45 },
      { name: 'D', octave: 3, frequency: 146.83, midi: 50 },
      { name: 'G', octave: 3, frequency: 196.00, midi: 55 },
      { name: 'A', octave: 3, frequency: 220.00, midi: 57 },
      { name: 'D', octave: 4, frequency: 293.66, midi: 62 },
    ],
  },
};

const BASS_TUNINGS: Record<string, Tuning> = {
  standard: STANDARD_BASS,
  dropD: {
    name: 'Drop D',
    notes: [
      { name: 'D', octave: 1, frequency: 36.71, midi: 26 },
      { name: 'A', octave: 1, frequency: 55.00, midi: 33 },
      { name: 'D', octave: 2, frequency: 73.42, midi: 38 },
      { name: 'G', octave: 2, frequency: 98.00, midi: 43 },
    ],
  },
  halfStepDown: {
    name: 'Half Step Down',
    notes: [
      { name: 'D#', octave: 1, frequency: 38.89, midi: 27 },
      { name: 'G#', octave: 1, frequency: 51.91, midi: 32 },
      { name: 'C#', octave: 2, frequency: 69.30, midi: 37 },
      { name: 'F#', octave: 2, frequency: 92.50, midi: 42 },
    ],
  },
};

export function getTunings(instrument: Instrument): Record<string, Tuning> {
  return instrument === INSTRUMENTS.GUITAR ? GUITAR_TUNINGS : BASS_TUNINGS;
}

export function getDefaultTuning(instrument: Instrument): Tuning {
  return instrument === INSTRUMENTS.GUITAR ? STANDARD_GUITAR : STANDARD_BASS;
}

export const ALL_TUNING_KEYS: Record<Instrument, string[]> = {
  guitar: ['standard', 'dropD', 'halfStepDown', 'openG', 'dadgad'],
  bass: ['standard', 'dropD', 'halfStepDown'],
};
