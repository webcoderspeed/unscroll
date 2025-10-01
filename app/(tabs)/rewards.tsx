import { StyleSheet } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function RewardsScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#705D8D', dark: '#1E1830' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#B29BD7"
          name="gift"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Rewards</ThemedText>
        <ThemedText>
          Earn dopamine coins and celebrate streaks as you resist scrolling.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#B29BD7',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  container: {
    gap: 8,
    padding: 16,
  },
});