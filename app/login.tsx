import { FirebaseError } from 'firebase/app'
import { router } from 'expo-router'
import { useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { authErrorMessage, signIn, signUp } from '../src/lib/auth'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(action: typeof signIn) {
    setError('')
    setBusy(true)
    try {
      await action(email, password)
      if (router.canGoBack()) {
        router.back()
      } else {
        router.replace('/account')
      }
    } catch (e) {
      setError(authErrorMessage(e instanceof FirebaseError ? e.code : ''))
    } finally {
      setBusy(false)
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <Pressable
        style={[styles.button, busy && styles.buttonDisabled]}
        onPress={() => submit(signIn)}
        disabled={busy}
      >
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
      <Pressable
        style={[styles.button, styles.secondaryButton, busy && styles.buttonDisabled]}
        onPress={() => submit(signUp)}
        disabled={busy}
      >
        <Text style={styles.buttonText}>Create account</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', padding: 24, gap: 12 },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  error: { color: '#dc2626', fontSize: 15 },
  button: {
    minHeight: 44,
    borderRadius: 8,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: { backgroundColor: '#4b5563' },
  buttonDisabled: { backgroundColor: '#9ca3af' },
  buttonText: { fontSize: 18, fontWeight: '600', color: '#ffffff' },
})
