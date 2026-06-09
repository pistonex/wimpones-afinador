import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Instrument, INSTRUMENTS, getTunings, ALL_TUNING_KEYS } from '../constants/tunings';
import { Tuning } from '../constants/tunings';
import { useState } from 'react';

interface InstrumentSelectorProps {
  instrument: Instrument;
  onSelectInstrument: (instrument: Instrument) => void;
  tuning: Tuning;
  onSelectTuning: (tuning: Tuning) => void;
  disabled: boolean;
}

export default function InstrumentSelector({
  instrument,
  onSelectInstrument,
  tuning,
  onSelectTuning,
  disabled,
}: InstrumentSelectorProps) {
  const [showPicker, setShowPicker] = useState(false);
  const tunings = getTunings(instrument);
  const keys = ALL_TUNING_KEYS[instrument];

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.button,
            instrument === INSTRUMENTS.GUITAR && styles.activeButton,
          ]}
          onPress={() => onSelectInstrument(INSTRUMENTS.GUITAR)}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.buttonText,
              instrument === INSTRUMENTS.GUITAR && styles.activeText,
            ]}
          >
            Guitarra
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            instrument === INSTRUMENTS.BASS && styles.activeButton,
          ]}
          onPress={() => onSelectInstrument(INSTRUMENTS.BASS)}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.buttonText,
              instrument === INSTRUMENTS.BASS && styles.activeText,
            ]}
          >
            Bajo
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.tuningButton}
        onPress={() => setShowPicker(!showPicker)}
        activeOpacity={0.7}
      >
        <Text style={styles.tuningText}>
          Afinación: {tuning.name} ▼
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <View style={styles.picker}>
          {keys.map((key) => {
            const t = tunings[key];
            const isActive = t.name === tuning.name;
            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.pickerItem,
                  isActive && styles.pickerItemActive,
                ]}
                onPress={() => {
                  onSelectTuning(t);
                  setShowPicker(false);
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.pickerText,
                    isActive && styles.pickerTextActive,
                  ]}
                >
                  {t.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
  },
  activeButton: {
    backgroundColor: '#E53935',
    borderColor: '#E53935',
  },
  buttonText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
  },
  activeText: {
    color: '#FFF',
  },
  tuningButton: {
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#1A1A1A',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#333',
  },
  tuningText: {
    color: '#AAA',
    fontSize: 12,
    textAlign: 'center',
  },
  picker: {
    marginTop: 4,
    backgroundColor: '#1A1A1A',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
  },
  pickerItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  pickerItemActive: {
    backgroundColor: '#E5393522',
  },
  pickerText: {
    color: '#AAA',
    fontSize: 12,
  },
  pickerTextActive: {
    color: '#E53935',
    fontWeight: '600',
  },
});
