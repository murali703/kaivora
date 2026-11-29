import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { loginSchema } from '@kaivora/validation'
import { createKaivoraClient } from '@kaivora/api-client'
import { COLORS, RADII } from '../../src/theme'

const api = createKaivoraClient(process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1')

export default function CustomerLoginScreen() {
  const router = useRouter()
  const [phone, setPhone] = useState('9842156789')
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    const res = loginSchema.safeParse({ phone })
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? 'Invalid mobile number')
      return
    }
    setError('')
    try {
      await api.auth.sendOtp(phone, 'customer')
    } catch {
      // Fallback to offline preview if local backend is not running
    }
    router.push({ pathname: '/(auth)/verify-otp', params: { phone } })
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Enter your mobile number</Text>
        <Text style={styles.subtitle}>We will send a 6-digit OTP to verify your account.</Text>

        <View style={styles.inputRow}>
          <View style={styles.prefixBox}>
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
            placeholder="10-digit mobile number"
            style={styles.input}
          />
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Send OTP</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20, justifyContent: 'center' },
  card: { backgroundColor: COLORS.surface, borderRadius: 20, padding: 22, gap: 14 },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.textMuted },
  inputRow: { flexDirection: 'row', borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.input, overflow: 'hidden' },
  prefixBox: { backgroundColor: '#F9FAFB', paddingHorizontal: 14, justifyContent: 'center', borderRightWidth: 1, borderRightColor: COLORS.border },
  prefixText: { fontWeight: '700', color: COLORS.text },
  input: { flex: 1, paddingHorizontal: 14, paddingVertical: 14, fontSize: 16, fontWeight: '600', color: COLORS.text },
  errorText: { color: COLORS.error, fontSize: 12, fontWeight: '600' },
  button: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 15, alignItems: 'center', marginTop: 6 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
})
