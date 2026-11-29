import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { workerPersonalSchema, workerBankSchema } from '@kaivora/validation'
import { COLORS, RADII } from '../src/theme'

export default function WorkerRegisterScreen() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [ifscCode, setIfscCode] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    const p1 = workerPersonalSchema.safeParse({ name, phone, city: 'Coimbatore' })
    if (!p1.success) {
      setError(p1.error.issues[0]?.message ?? 'Invalid personal details')
      return
    }
    const p2 = workerBankSchema.safeParse({
      accountHolderName: name,
      accountNumber,
      ifscCode,
    })
    if (!p2.success) {
      setError(p2.error.issues[0]?.message ?? 'Invalid bank details')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      {submitted ? (
        <View style={styles.card}>
          <Text style={styles.title}>Verification Pending Admin Review</Text>
          <Text style={styles.sub}>
            Your KYC documents and bank details have been submitted. You will start receiving
            Coimbatore job requests once approved by KAIVORA Admin.
          </Text>
          <TouchableOpacity style={styles.btn} onPress={() => router.replace('/(tabs)')}>
            <Text style={styles.btnText}>Preview Partner Dashboard</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.title}>Personal &amp; Bank Details</Text>
          <TextInput value={name} onChangeText={setName} placeholder="Full Name" style={styles.input} />
          <TextInput value={phone} onChangeText={setPhone} placeholder="10-digit Mobile Number" keyboardType="phone-pad" maxLength={10} style={styles.input} />
          <TextInput value={accountNumber} onChangeText={setAccountNumber} placeholder="Bank Account Number" keyboardType="number-pad" style={styles.input} />
          <TextInput value={ifscCode} onChangeText={setIfscCode} placeholder="IFSC Code (e.g. SBIN0001234)" autoCapitalize="characters" style={styles.input} />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
            <Text style={styles.btnText}>Submit for Admin Verification</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16 },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 18, gap: 12, borderWidth: 1, borderColor: COLORS.border },
  title: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.textMuted, lineHeight: 20 },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.input, padding: 12, fontSize: 14, color: COLORS.text },
  error: { color: COLORS.error, fontSize: 12, fontWeight: '600' },
  btn: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  btnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
})
