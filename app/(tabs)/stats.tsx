import { StyleSheet } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function StatsScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D4B9A2', dark: '#2A1E15' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#A16E45"
          name="chart.bar"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Stats</ThemedText>
        <ThemedText>
          Daily usage, dopamine score, and insights will appear here.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#A16E45',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  container: {
    gap: 8,
    padding: 16,
  },
});