import { StyleSheet } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { Link } from 'expo-router';

export default function SettingsScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A2C5D4', dark: '#0E1C24' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#5B8FA4"
          name="gearshape"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Settings</ThemedText>
        <ThemedText>
          Manage app list, goals, data reset, and privacy controls.
        </ThemedText>
        <Link href="/sign-in" style={styles.link}>Sign in to sync</Link>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#5B8FA4',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  container: {
    gap: 8,
    padding: 16,
  },
  link: {
    marginTop: 12,
    color: '#5B8FA4',
    fontSize: 16,
  },
});