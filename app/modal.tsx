import { Link } from 'expo-router';
import { StyleSheet, TextInput, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  const [username, setUsername] = useState('');
  const [dailyGoal, setDailyGoal] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [u, g] = await Promise.all([
          AsyncStorage.getItem('unscroll:username'),
          AsyncStorage.getItem('unscroll:dailyGoal'),
        ]);
        if (u) setUsername(u);
        if (g) setDailyGoal(g);
      } catch (e) {
        // noop for now; add error handling Week 4
      } finally {
        setLoaded(true);
      }
    };
    load();
  }, []);

  const save = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem('unscroll:username', username.trim()),
        AsyncStorage.setItem('unscroll:dailyGoal', dailyGoal.trim()),
      ]);
      alert('Saved!');
    } catch (e) {
      alert('Failed to save');
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Welcome to Unscroll</ThemedText>
      <ThemedText>Let’s set you up in under a minute.</ThemedText>

      <ThemedText style={styles.label}>Username</ThemedText>
      <TextInput
        value={username}
        onChangeText={setUsername}
        placeholder="e.g., sanjeev"
        style={styles.input}
      />

      <ThemedText style={styles.label}>Daily Goal (minutes)</ThemedText>
      <TextInput
        value={dailyGoal}
        onChangeText={setDailyGoal}
        placeholder="e.g., 60"
        keyboardType="number-pad"
        style={styles.input}
      />

      <Button title="Save" onPress={save} />

      <Link href="/" dismissTo style={styles.link}>
        <ThemedText type="link">Go to dashboard</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'stretch',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
  label: {
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
    alignSelf: 'center',
  },
});
