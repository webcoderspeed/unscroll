import React, { useState } from 'react';
import { Alert, StyleSheet, TextInput, Button } from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function signInWithEmail() {
    try {
      setLoading(true);
      if (!auth) throw new Error('Firebase not initialized.');
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      Alert.alert(error?.message ?? 'Sign-in error');
    } finally {
      setLoading(false);
    }
  }

  async function signUpWithEmail() {
    try {
      setLoading(true);
      if (!auth) throw new Error('Firebase not initialized.');
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      Alert.alert(error?.message ?? 'Sign-up error');
    } finally {
      setLoading(false);
    }
  }

  async function signOutUser() {
    try {
      if (!auth) throw new Error('Firebase not initialized.');
      await signOut(auth);
    } catch (error: any) {
      Alert.alert(error?.message ?? 'Sign-out error');
    }
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#6BAA75', dark: '#102617' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#9FD7A7"
          name="person.crop.circle"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Sign in</ThemedText>
        <ThemedText>Use email and password to sign in or create an account.</ThemedText>

        <TextInput
          style={styles.input}
          placeholder="email@address.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          autoCapitalize="none"
          value={password}
          onChangeText={setPassword}
        />

        <Button title="Sign in" onPress={signInWithEmail} disabled={loading} />
        <Button title="Sign up" onPress={signUpWithEmail} disabled={loading} />
        <Button title="Sign out" onPress={signOutUser} />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#9FD7A7',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  container: {
    gap: 8,
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    color: '#333',
  },
});