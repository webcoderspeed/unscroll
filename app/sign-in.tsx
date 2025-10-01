import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, TextInput, Button, View, TouchableOpacity } from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, GoogleAuthProvider, FacebookAuthProvider, signInWithCredential } from 'firebase/auth';
import { Link, router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri, useAuthRequest, ResponseType } from 'expo-auth-session';
import Constants from 'expo-constants';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Ensure the OAuth flow can complete when returning to the app
    WebBrowser.maybeCompleteAuthSession();
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace('/(tabs)');
      }
    });
    return () => unsub();
  }, []);

  async function signInWithEmail() {
    try {
      setLoading(true);
      if (!auth) throw new Error('Firebase not initialized.');
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error: any) {
      Alert.alert(error?.message ?? 'Sign-in error');
    } finally {
      setLoading(false);
    }
  }

  // Google OAuth
  const googleClientId = Constants.expoConfig?.extra?.EXPO_PUBLIC_GOOGLE_CLIENT_ID as string | undefined;
  const googleDiscovery = {
    authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
    tokenEndpoint: 'https://www.googleapis.com/oauth2/v4/token',
  } as const;
  const [googleRequest, googleResponse, googlePromptAsync] = useAuthRequest(
    {
      clientId: googleClientId ?? '',
      redirectUri: makeRedirectUri({ scheme: 'unscroll' }),
      responseType: ResponseType.Token,
      scopes: ['profile', 'email'],
    },
    googleDiscovery
  );

  async function handleGoogleSignIn() {
    try {
      if (!auth) throw new Error('Firebase not initialized.');
      const result = await googlePromptAsync();
      if (result.type !== 'success') return;
      const accessToken = (result.params as any).access_token;
      const credential = GoogleAuthProvider.credential(undefined, accessToken);
      await signInWithCredential(auth, credential);
    } catch (error: any) {
      Alert.alert(error?.message ?? 'Google sign-in error');
    }
  }

  // Facebook OAuth
  const facebookAppId = Constants.expoConfig?.extra?.EXPO_PUBLIC_FACEBOOK_APP_ID as string | undefined;
  const facebookDiscovery = {
    authorizationEndpoint: 'https://www.facebook.com/v10.0/dialog/oauth',
  } as const;
  const [fbRequest, fbResponse, fbPromptAsync] = useAuthRequest(
    {
      clientId: facebookAppId ?? '',
      redirectUri: makeRedirectUri({ scheme: 'unscroll' }),
      responseType: ResponseType.Token,
      scopes: ['public_profile', 'email'],
    },
    facebookDiscovery
  );

  async function handleFacebookSignIn() {
    try {
      if (!auth) throw new Error('Firebase not initialized.');
      const result = await fbPromptAsync();
      if (result.type !== 'success') return;
      const accessToken = (result.params as any).access_token;
      const credential = FacebookAuthProvider.credential(accessToken);
      await signInWithCredential(auth, credential);
    } catch (error: any) {
      Alert.alert(error?.message ?? 'Facebook sign-in error');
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
        <ThemedText type="title">Welcome back</ThemedText>
        <ThemedText>Please sign in to continue.</ThemedText>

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
        <Link href="/sign-up" style={styles.link}>New here? Create account</Link>

        <View style={styles.oauthRow}>
          <TouchableOpacity style={styles.oauthButton} onPress={handleGoogleSignIn}><ThemedText>Continue with Google</ThemedText></TouchableOpacity>
          <TouchableOpacity style={styles.oauthButton} onPress={handleFacebookSignIn}><ThemedText>Continue with Facebook</ThemedText></TouchableOpacity>
        </View>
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
  link: {
    marginTop: 12,
    color: '#6BAA75',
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
    backgroundColor: '#E7F4EA',
  },
});