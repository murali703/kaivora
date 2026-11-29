import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { loginSchema } from '@kaivora/validation'
import { createKaivoraClient } from '@kaivora/api-client'
import { COLORS, RADII } from '../src/theme'

const api = createKaivoraClient(process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1')

export default function WorkerLoginScreen() {
  const router = useRouter()
  const [phone, setPhone] = useState('9876543210')
  const [error, setError] = useState('')

  const handleLogin = async () => {
    const parsed = loginSchema.safeParse({ phone })
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Enter valid 10-digit mobile number')
      return
    }
    setError('')
    try {
      await api.auth.sendOtp(phone, 'worker')
    } catch {
      // Fallback to offline preview if local backend is not running
    }
    router.replace('/(tabs)')
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.badge}>
          <Ionicons name="briefcase" size={32} color={COLORS.accent} />
        </View>
        <Text style={styles.brand}>KAIVORA PARTNER</Text>
        <Text style={styles.sub}>Coimbatore Service Professionals</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Partner Sign In</Text>
        <View style={styles.inputRow}>
          <View style={styles.prefix}>
            <Text style={styles.prefixText}>🇮🇳 +91</Text>
          </View>
          <TextInput
            value={phone}
            onChangeText={(v) => {
              setPhone(v.replace(/\D/g, '').slice(0, 10))
              if (error) setError('')
            }}
            keyboardType="phone-pad"
            maxLength={10}
            placeholder="Mobile number"
            style={styles.input}
          />
        </View>
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
          <Text style={styles.primaryText}>Sign In to Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push('/register')}>
          <Text style={styles.secondaryText}>New Partner? Register &amp; Upload KYC</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary, padding: 20, justifyContent: 'space-between' },
  hero: { alignItems: 'center', marginTop: 40 },
  badge: { width: 72, height: 72, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  brand: { color: '#FFFFFF', fontSize: 28, fontWeight: '900', letterSpacing: 1.5 },
  sub: { color: COLORS.accent, fontSize: 13, fontWeight: '600', marginTop: 4 },
  card: { backgroundColor: COLORS.surface, borderRadius: 24, padding: 22, gap: 14, marginBottom: 16 },
  title: { fontSize: 19, fontWeight: '800', color: COLORS.text },
  inputRow: { flexDirection: 'row', borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.input, overflow: 'hidden' },
  prefix: { backgroundColor: '#F9FAFB', paddingHorizontal: 14, justifyContent: 'center', borderRightWidth: 1, borderRightColor: COLORS.border },
  prefixText: { fontWeight: '700', color: COLORS.text },
  input: { flex: 1, padding: 14, fontSize: 16, fontWeight: '600', color: COLORS.text },
  error: { color: COLORS.error, fontSize: 12, fontWeight: '600' },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 15, alignItems: 'center' },
  primaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  secondaryBtn: { paddingVertical: 10, alignItems: 'center' },
  secondaryText: { color: COLORS.primary, fontSize: 13, fontWeight: '700' },
})
