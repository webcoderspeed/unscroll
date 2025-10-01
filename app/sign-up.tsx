import React, { useState } from 'react';
import { Alert, StyleSheet, TextInput, Button, View, TouchableOpacity } from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { Link, router } from 'expo-router';

export default function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function signUpWithEmail() {
    try {
      setLoading(true);
      if (!auth) throw new Error('Firebase not initialized.');
      await createUserWithEmailAndPassword(auth, email, password);
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert(error?.message ?? 'Sign-up error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A2C5D4', dark: '#0E1C24' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#5B8FA4"
          name="person.badge.plus"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Create your account</ThemedText>
        <ThemedText>Start tracking and syncing across devices.</ThemedText>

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

        <Button title="Create account" onPress={signUpWithEmail} disabled={loading} />
        <Link href="/sign-in" style={styles.link}>Already have an account? Sign in</Link>

        <View style={styles.oauthRow}>
          <TouchableOpacity style={styles.oauthButton}><ThemedText>Sign up with Google</ThemedText></TouchableOpacity>
          <TouchableOpacity style={styles.oauthButton}><ThemedText>Sign up with Facebook</ThemedText></TouchableOpacity>
        </View>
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    color: '#333',
  },
  link: {
    marginTop: 12,
    color: '#5B8FA4',
    fontSize: 16,
  },
  oauthRow: {
    marginTop: 20,
    gap: 12,
  },
  oauthButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#DCEAF1',
  },
});