import { View, StyleSheet, Text } from 'react-native';

interface CentIndicatorProps {
  cents: number;
  hasSignal: boolean;
}

export default function CentIndicator({ cents, hasSignal }: CentIndicatorProps) {
  const clampedCents = Math.max(-50, Math.min(50, cents));
  const positionPercent = ((clampedCents + 50) / 100) * 100;

  let color = '#4CAF50';
  const absCents = Math.abs(cents);
  if (absCents > 20) color = '#E53935';
  else if (absCents > 10) color = '#FF9800';
  else if (absCents > 5) color = '#FFC107';

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <View style={styles.zoneRed} />
        <View style={styles.zoneOrange} />
        <View style={styles.zoneGreen} />
        <View style={styles.zoneOrange} />
        <View style={styles.zoneRed} />
        <View
          style={[
            styles.needle,
            {
              left: `${positionPercent}%`,
              backgroundColor: hasSignal ? color : '#555',
            },
          ]}
        />
        <View style={styles.centerMark} />
      </View>
      <View style={styles.labels}>
        <Text style={styles.labelText}>-50</Text>
        <Text style={styles.labelText}>0</Text>
        <Text style={styles.labelText}>+50</Text>
      </View>
      {hasSignal && (
        <Text style={[styles.centsText, { color }]}>
          {cents > 0 ? '+' : ''}{cents}¢
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 12,
  },
  track: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: '#333',
    flexDirection: 'row',
    overflow: 'hidden',
    position: 'relative',
  },
  zoneRed: {
    flex: 4,
    backgroundColor: '#E53935',
    opacity: 0.3,
  },
  zoneOrange: {
    flex: 3,
    backgroundColor: '#FF9800',
    opacity: 0.3,
  },
  zoneGreen: {
    flex: 2,
    backgroundColor: '#4CAF50',
    opacity: 0.3,
  },
  centerMark: {
    position: 'absolute',
    left: '50%',
    top: -3,
    width: 2,
    height: 14,
    backgroundColor: '#888',
    marginLeft: -1,
  },
  needle: {
    position: 'absolute',
    top: -5,
    width: 4,
    height: 18,
    borderRadius: 2,
    marginLeft: -2,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 4,
  },
  labelText: {
    color: '#666',
    fontSize: 10,
  },
  centsText: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: '700',
  },
});
