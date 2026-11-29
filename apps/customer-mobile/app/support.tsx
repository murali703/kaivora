import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { complaintSchema } from '@kaivora/validation'
import { COLORS, RADII } from '../src/theme'

export default function SupportMobileScreen() {
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    const parsed = complaintSchema.safeParse({
      bookingId: 'bkg-01',
      category: 'quality',
      subject,
      description,
    })
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Invalid complaint details')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Raise a Support Ticket</Text>
        {submitted ? (
          <Text style={styles.success}>Ticket #CMP-2024-011 submitted! Coimbatore support will call shortly.</Text>
        ) : (
          <>
            <TextInput
              value={subject}
              onChangeText={setSubject}
              placeholder="Issue subject"
              style={styles.input}
            />
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your issue..."
              multiline
              numberOfLines={4}
              style={[styles.input, { minHeight: 90, textAlignVertical: 'top' }]}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
              <Text style={styles.btnText}>Submit Ticket</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16 },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, gap: 12, borderWidth: 1, borderColor: COLORS.border },
  title: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.input, padding: 12, fontSize: 14, color: COLORS.text },
  error: { color: COLORS.error, fontSize: 12, fontWeight: '600' },
  success: { color: COLORS.success, fontSize: 14, fontWeight: '700' },
  btn: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 14, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
})
