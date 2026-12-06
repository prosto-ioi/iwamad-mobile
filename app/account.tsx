import { Redirect } from 'expo-router'
import { useEffect, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useAuth } from '../src/context/AuthContext'
import { signOutUser } from '../src/lib/auth'
import { decodeTokenPayload } from '../src/lib/jwt'

export default function AccountScreen() {
  const { user, status } = useAuth()
  const [minutesLeft, setMinutesLeft] = useState<number | null>(null)

  useEffect(() => {
    if (!user) return
    let active = true
    user
      .getIdToken()
      .then((token) => {
        const payload = decodeTokenPayload(token)
        if (active) {
          setMinutesLeft(Math.round((payload.exp * 1000 - Date.now()) / 60000))
        }
      })
      .catch(() => {
        if (active) setMinutesLeft(null)
      })
    return () => {
      active = false
    }
  }, [user])

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Checking sign-in</Text>
      </View>
    )
  }

  if (!user) {
    return <Redirect href="/login" />
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>
      {minutesLeft !== null && <Text style={styles.text}>Token expires in {minutesLeft} min</Text>}
      <Pressable style={styles.button} onPress={() => void signOutUser()}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', padding: 24, gap: 16 },
  text: { fontSize: 18, color: '#1f2937' },
  button: {
    minHeight: 44,
    borderRadius: 8,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { fontSize: 18, fontWeight: '600', color: '#ffffff' },
})
