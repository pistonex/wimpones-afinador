import { View, Text, StyleSheet } from 'react-native';
import { PitchResult } from '../tuner/pitchDetection';
import { TuningNote } from '../constants/tunings';
import CentIndicator from './CentIndicator';

interface TunerDisplayProps {
  pitchResult: PitchResult | null;
  cents: number;
  targetNote: TuningNote | null;
  isAutoMode: boolean;
  isListening: boolean;
}

export default function TunerDisplay({
  pitchResult,
  cents,
  targetNote,
  isAutoMode,
  isListening,
}: TunerDisplayProps) {
  const hasSignal = pitchResult !== null && isListening;

  let statusColor = '#666';
  let statusText = 'Esperando...';
  if (!isListening) {
    statusText = 'Presioná INICIAR';
  } else if (hasSignal) {
    const absCents = Math.abs(cents);
    if (absCents < 3) {
      statusColor = '#4CAF50';
      statusText = '✓ AFINADO';
    } else if (cents < 0) {
      statusColor = '#FF9800';
      statusText = '↓ DESAFINADO';
    } else {
      statusColor = '#FF9800';
      statusText = '↑ DESAFINADO';
    }
  }

  const showNote = targetNote && hasSignal;
  const displayNote = showNote ? targetNote!.name : '--';
  const displayOctave = showNote ? targetNote!.octave.toString() : '';
  const displayFreq = hasSignal
    ? `${pitchResult!.frequency.toFixed(1)} Hz`
    : '';
  const targetFreq = showNote
    ? `${targetNote!.frequency.toFixed(2)} Hz`
    : '';

  return (
    <View style={styles.container}>
      <View style={styles.noteContainer}>
        <Text
          style={[
            styles.noteText,
            { color: hasSignal ? '#FFF' : '#333' },
          ]}
        >
          {displayNote}
          {displayOctave ? (
            <Text style={styles.octaveText}>{displayOctave}</Text>
          ) : null}
        </Text>
      </View>

      <Text style={styles.freqText}>{displayFreq}</Text>
      {targetFreq ? (
        <Text style={styles.targetText}>→ {targetFreq}</Text>
      ) : null}

      <CentIndicator cents={cents} hasSignal={hasSignal} />

      <Text style={[styles.statusText, { color: statusColor }]}>
        {statusText}
      </Text>

      {!isAutoMode && showNote && (
        <Text style={styles.modeText}>
          {isAutoMode ? 'Auto' : 'Manual'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginVertical: 12,
  },
  noteContainer: {
    marginBottom: 4,
  },
  noteText: {
    fontSize: 80,
    fontWeight: '900',
    letterSpacing: 4,
  },
  octaveText: {
    fontSize: 32,
    fontWeight: '400',
  },
  freqText: {
    fontSize: 18,
    color: '#AAA',
    fontVariant: ['tabular-nums'],
  },
  targetText: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    letterSpacing: 2,
  },
  modeText: {
    fontSize: 11,
    color: '#555',
    marginTop: 4,
  },
});
