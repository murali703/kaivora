import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { verifyOtpSchema } from '@kaivora/validation'
import { COLORS, RADII } from '../../src/theme'

export default function VerifyOtpScreen() {
  const router = useRouter()
  const { phone } = useLocalSearchParams<{ phone?: string }>()
  const [otp, setOtp] = useState('123456')
  const [error, setError] = useState('')

  const handleVerify = () => {
    const res = verifyOtpSchema.safeParse({ phone: phone || '9842156789', otp })
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? 'Enter valid 6-digit OTP')
      return
    }
    setError('')
    router.replace('/(tabs)')
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>Sent to +91 {phone || '9842156789'} (Demo: 123456)</Text>

        <TextInput
          value={otp}
          onChangeText={(v) => {
            setOtp(v.replace(/\D/g, '').slice(0, 6))
            if (error) setError('')
          }}
          keyboardType="number-pad"
          maxLength={6}
          placeholder="6-digit OTP"
          style={styles.otpInput}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleVerify}>
          <Text style={styles.buttonText}>Verify &amp; Continue</Text>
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
  otpInput: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.input, padding: 14, fontSize: 22, fontWeight: '800', letterSpacing: 8, textAlign: 'center', color: COLORS.text },
  errorText: { color: COLORS.error, fontSize: 12, fontWeight: '600' },
  button: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 15, alignItems: 'center', marginTop: 6 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
})
