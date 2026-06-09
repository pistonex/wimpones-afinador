import { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
} from 'react-native';
import { useTuner } from './src/hooks/useTuner';
import TunerDisplay from './src/components/TunerDisplay';
import InstrumentSelector from './src/components/InstrumentSelector';
import StringSelector from './src/components/StringSelector';
import { INSTRUMENTS } from './src/constants/tunings';

export default function App() {
  const {
    state,
    startListening,
    stopListening,
    setInstrument,
    selectString,
    setTuning,
  } = useTuner(INSTRUMENTS.GUITAR);

  const [showLogo, setShowLogo] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          {showLogo && (
            <Image
              source={require('./assets/logo.png')}
              style={styles.logo}
              resizeMode="contain"
              onError={() => setShowLogo(false)}
            />
          )}
          <Text style={styles.title}>WIMPONES</Text>
          <Text style={styles.subtitle}>AFINADOR</Text>
        </View>

        <InstrumentSelector
          instrument={state.instrument}
          onSelectInstrument={setInstrument}
          tuning={state.tuning}
          onSelectTuning={setTuning}
          disabled={state.isListening}
        />

        <StringSelector
          tuning={state.tuning}
          selectedStringIndex={state.selectedStringIndex}
          isAutoMode={state.isAutoMode}
          targetNote={state.targetNote}
          onSelectString={selectString}
          disabled={state.isListening}
        />

        <TunerDisplay
          pitchResult={state.pitchResult}
          cents={state.cents}
          targetNote={state.targetNote}
          isAutoMode={state.isAutoMode}
          isListening={state.isListening}
        />

        <View style={styles.buttonContainer}>
          {!state.isListening ? (
            <TouchableOpacity
              style={styles.startButton}
              onPress={startListening}
              activeOpacity={0.8}
            >
              <Text style={styles.startButtonText}>INICIAR</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.stopButton}
              onPress={stopListening}
              activeOpacity={0.8}
            >
              <Text style={styles.stopButtonText}>DETENER</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.footer}>
          v1.0.0 — wimpones.com.ar
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 8,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#E53935',
    letterSpacing: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    letterSpacing: 8,
    marginTop: 2,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  startButton: {
    backgroundColor: '#E53935',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 28,
    elevation: 4,
    shadowColor: '#E53935',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  startButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 4,
  },
  stopButton: {
    backgroundColor: '#333',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#E53935',
  },
  stopButtonText: {
    color: '#E53935',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 4,
  },
  footer: {
    textAlign: 'center',
    color: '#333',
    fontSize: 11,
    marginTop: 24,
  },
});
