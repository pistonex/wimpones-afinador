import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Tuning, TuningNote } from '../constants/tunings';

interface StringSelectorProps {
  tuning: Tuning;
  selectedStringIndex: number | null;
  isAutoMode: boolean;
  targetNote: TuningNote | null;
  onSelectString: (index: number | null) => void;
  disabled: boolean;
}

export default function StringSelector({
  tuning,
  selectedStringIndex,
  isAutoMode,
  targetNote,
  onSelectString,
  disabled,
}: StringSelectorProps) {
  const autoHighlightedIndex = isAutoMode && targetNote
    ? tuning.notes.findIndex(
        (n) => n.name === targetNote.name && n.octave === targetNote.octave
      )
    : -1;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.autoButton,
          isAutoMode && styles.autoButtonActive,
        ]}
        onPress={() => onSelectString(null)}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.autoText,
            isAutoMode && styles.autoTextActive,
          ]}
        >
          AUTO
        </Text>
      </TouchableOpacity>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.stringsRow}
      >
        {tuning.notes.map((note, index) => {
          const isSelected = selectedStringIndex === index;
          const isAutoHighlighted = autoHighlightedIndex === index;
          const highlighted = isSelected || isAutoHighlighted;

          return (
            <TouchableOpacity
              key={`${note.name}-${note.octave}-${index}`}
              style={[
                styles.stringButton,
                highlighted && styles.stringButtonActive,
                isAutoHighlighted && !isSelected && styles.stringButtonAuto,
              ]}
              onPress={() => onSelectString(index)}
              disabled={disabled}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.stringName,
                  highlighted && styles.stringNameActive,
                ]}
              >
                {note.name}
              </Text>
              <Text
                style={[
                  styles.stringFreq,
                  highlighted && styles.stringFreqActive,
                ]}
              >
                {note.frequency.toFixed(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  autoButton: {
    alignSelf: 'center',
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 10,
  },
  autoButtonActive: {
    backgroundColor: '#E5393522',
    borderColor: '#E53935',
  },
  autoText: {
    color: '#888',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
  autoTextActive: {
    color: '#E53935',
  },
  stringsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  stringButton: {
    width: 56,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
  },
  stringButtonActive: {
    backgroundColor: '#E53935',
    borderColor: '#E53935',
  },
  stringButtonAuto: {
    backgroundColor: '#E5393522',
    borderColor: '#E5393588',
  },
  stringName: {
    color: '#888',
    fontSize: 16,
    fontWeight: '700',
  },
  stringNameActive: {
    color: '#FFF',
  },
  stringFreq: {
    color: '#555',
    fontSize: 9,
    marginTop: 2,
  },
  stringFreqActive: {
    color: '#FFCCCC',
  },
});
