import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { COLORS, RADII } from '../../src/theme'
import { INCOMING_REQUESTS } from '../../src/data/mock'

type JobStep = 'accepted' | 'arriving' | 'in_progress' | 'completed'

export default function WorkerJobExecutionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const job = INCOMING_REQUESTS.find((r) => r.id === id) ?? INCOMING_REQUESTS[0]
  const [step, setStep] = useState<JobStep>('accepted')
  const [startOtp, setStartOtp] = useState('')
  const [error, setError] = useState('')

  const handleStartJob = () => {
    if (startOtp.trim().length !== 4) {
      setError('Enter 4-digit customer start OTP (e.g. 4821)')
      return
    }
    setError('')
    setStep('in_progress')
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.bookingNo}>{job.bookingNumber}</Text>
        <Text style={styles.title}>{job.serviceName}</Text>
        <Text style={styles.meta}>Customer: {job.customerName}</Text>
        <Text style={styles.meta}>Location: {job.address}</Text>
        <Text style={styles.earn}>Earning: ₹{job.workerEarning}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.stepTitle}>Current Stage: {step.replace('_', ' ').toUpperCase()}</Text>

        {step === 'accepted' && (
          <TouchableOpacity style={styles.btn} onPress={() => setStep('arriving')}>
            <Text style={styles.btnText}>Start Navigation to Customer</Text>
          </TouchableOpacity>
        )}

        {step === 'arriving' && (
          <>
            <TextInput
              value={startOtp}
              onChangeText={(v) => {
                setStartOtp(v.replace(/\D/g, '').slice(0, 4))
                if (error) setError('')
              }}
              keyboardType="number-pad"
              maxLength={4}
              placeholder="Enter 4-digit Customer Start OTP"
              style={styles.input}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <TouchableOpacity style={styles.btn} onPress={handleStartJob}>
              <Text style={styles.btnText}>Verify OTP &amp; Start Job</Text>
            </TouchableOpacity>
          </>
        )}

        {step === 'in_progress' && (
          <TouchableOpacity style={styles.completeBtn} onPress={() => setStep('completed')}>
            <Text style={styles.btnText}>Mark Job Completed</Text>
          </TouchableOpacity>
        )}

        {step === 'completed' && (
          <>
            <Text style={styles.doneText}>Job completed! ₹{job.workerEarning} added to your earnings.</Text>
            <TouchableOpacity style={styles.btn} onPress={() => router.replace('/(tabs)')}>
              <Text style={styles.btnText}>Back to Dashboard</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 14 },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 18, gap: 10, borderWidth: 1, borderColor: COLORS.border },
  bookingNo: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted },
  title: { fontSize: 19, fontWeight: '800', color: COLORS.text },
  meta: { fontSize: 13, color: COLORS.textMuted },
  earn: { fontSize: 15, fontWeight: '800', color: COLORS.success, marginTop: 4 },
  stepTitle: { fontSize: 14, fontWeight: '800', color: COLORS.primary },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.input, padding: 12, fontSize: 16, fontWeight: '700', textAlign: 'center', letterSpacing: 4 },
  error: { color: COLORS.error, fontSize: 12, fontWeight: '600' },
  btn: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 14, alignItems: 'center' },
  completeBtn: { backgroundColor: COLORS.success, borderRadius: RADII.button, paddingVertical: 14, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  doneText: { color: COLORS.success, fontSize: 14, fontWeight: '700' },
})
