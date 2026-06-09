import { useState, useCallback, useRef, useEffect } from 'react';
import {
  useAudioStream,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
} from 'expo-audio';
import {
  detectPitch,
  centsBetween,
  PitchResult,
} from '../tuner/pitchDetection';
import {
  Instrument,
  Tuning,
  TuningNote,
  getDefaultTuning,
} from '../constants/tunings';

export interface TunerState {
  isListening: boolean;
  pitchResult: PitchResult | null;
  cents: number;
  targetNote: TuningNote | null;
  selectedStringIndex: number | null;
  isAutoMode: boolean;
  instrument: Instrument;
  tuning: Tuning;
}

export function useTuner(initialInstrument: Instrument) {
  const [state, setState] = useState<TunerState>({
    isListening: false,
    pitchResult: null,
    cents: 0,
    targetNote: null,
    selectedStringIndex: null,
    isAutoMode: true,
    instrument: initialInstrument,
    tuning: getDefaultTuning(initialInstrument),
  });

  const ringBufferRef = useRef<Float32Array>(new Float32Array(8192));
  const bufferPosRef = useRef(0);
  const lastUpdateRef = useRef(0);
  const streamRef = useRef<{ start: () => Promise<void>; stop: () => void } | null>(null);

  const { stream, isStreaming } = useAudioStream({
    sampleRate: 44100,
    channels: 1,
    encoding: 'float32',
    onBuffer: (buffer: { data: ArrayBuffer; sampleRate: number; channels: number; timestamp: number }) => {
      const now = Date.now();
      if (now - lastUpdateRef.current < 80) {
        const data = new Float32Array(buffer.data);
        const pos = bufferPosRef.current;
        const ring = ringBufferRef.current;
        if (pos + data.length > ring.length) {
          ring.copyWithin(0, data.length, pos);
          ring.set(data, pos - data.length);
          bufferPosRef.current = pos;
        } else {
          ring.set(data, pos);
          bufferPosRef.current = pos + data.length;
        }
        return;
      }
      lastUpdateRef.current = now;

      const data = new Float32Array(buffer.data);
      const pos = bufferPosRef.current;
      const ring = ringBufferRef.current;
      if (pos + data.length > ring.length) {
        ring.copyWithin(0, data.length, pos);
        ring.set(data, pos - data.length);
        bufferPosRef.current = pos;
      } else {
        ring.set(data, pos);
        bufferPosRef.current = pos + data.length;
      }

      const analysisSize = Math.min(4096, Math.floor(buffer.sampleRate * 0.093));
      if (bufferPosRef.current < analysisSize) return;

      const analysisBuffer = new Float32Array(analysisSize);
      analysisBuffer.set(
        ring.subarray(bufferPosRef.current - analysisSize, bufferPosRef.current)
      );

      const result = detectPitch(analysisBuffer, buffer.sampleRate);
      if (!result) return;

      setState((prev) => {
        const idx = prev.selectedStringIndex;
        const auto = prev.isAutoMode;
        let cents = 0;
        let target: TuningNote | null = null;

        if (auto) {
          let minCents = Infinity;
          for (const note of prev.tuning.notes) {
            const c = Math.abs(centsBetween(result.frequency, note.frequency));
            if (c < minCents) {
              minCents = c;
              target = note;
            }
          }
          if (target) {
            cents = centsBetween(result.frequency, target.frequency);
          }
        } else if (idx !== null && prev.tuning.notes[idx]) {
          target = prev.tuning.notes[idx];
          cents = centsBetween(result.frequency, target.frequency);
        }

        return {
          ...prev,
          pitchResult: result,
          cents,
          targetNote: target,
        };
      });
    },
  });

  useEffect(() => {
    streamRef.current = stream;
  }, [stream]);

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  const startListening = useCallback(async () => {
    try {
      const { granted } = await requestRecordingPermissionsAsync();
      if (!granted) return;

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      await stream.start();
      setState((prev) => ({ ...prev, isListening: true }));
    } catch {
      console.warn('Failed to start audio stream');
    }
  }, [stream]);

  const stopListening = useCallback(() => {
    try {
      stream.stop();
    } catch {}
    bufferPosRef.current = 0;
    setState((prev) => ({
      ...prev,
      isListening: false,
      pitchResult: null,
      cents: 0,
      targetNote: null,
    }));
  }, [stream]);

  const setInstrument = useCallback((instrument: Instrument) => {
    setState((prev) => ({
      ...prev,
      instrument,
      tuning: getDefaultTuning(instrument),
      selectedStringIndex: null,
      isAutoMode: true,
      pitchResult: null,
      cents: 0,
      targetNote: null,
    }));
  }, []);

  const selectString = useCallback((index: number | null) => {
    setState((prev) => ({
      ...prev,
      selectedStringIndex: index,
      isAutoMode: index === null,
      pitchResult: null,
      cents: 0,
      targetNote: null,
    }));
  }, []);

  const setTuning = useCallback((tuning: Tuning) => {
    setState((prev) => ({
      ...prev,
      tuning,
      selectedStringIndex: null,
      isAutoMode: true,
      pitchResult: null,
      cents: 0,
      targetNote: null,
    }));
  }, []);

  return {
    state,
    startListening,
    stopListening,
    setInstrument,
    selectString,
    setTuning,
  };
}
