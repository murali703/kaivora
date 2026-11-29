import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { reviewSchema } from '@kaivora/validation'
import { COLORS, RADII } from '../../src/theme'
import { SAMPLE_BOOKINGS } from '../../src/data/mock'

export default function BookingStatusMobileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const booking = SAMPLE_BOOKINGS.find((b) => b.id === id) ?? SAMPLE_BOOKINGS[0]
  const [paid, setPaid] = useState(booking.status === 'completed')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [reviewSubmitted, setReviewSubmitted] = useState(false)
  const [reviewError, setReviewError] = useState('')

  const handleReview = () => {
    const parsed = reviewSchema.safeParse({ rating, comment })
    if (!parsed.success) {
      setReviewError(parsed.error.issues[0]?.message ?? 'Please enter a valid review')
      return
    }
    setReviewError('')
    setReviewSubmitted(true)
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.statusCard}>
        <Text style={styles.bookingNo}>{booking.bookingNumber}</Text>
        <Text style={styles.service}>{booking.serviceName}</Text>
        <Text style={styles.meta}>Assigned Pro: {booking.workerName} · ETA 12 mins</Text>
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="call-outline" size={16} color={COLORS.primary} />
            <Text style={styles.actionText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="chatbubble-outline" size={16} color={COLORS.primary} />
            <Text style={styles.actionText}>Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="navigate-outline" size={16} color={COLORS.primary} />
            <Text style={styles.actionText}>Live Map</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Payment &amp; Digital Invoice</Text>
        <View style={styles.rowBetween}>
          <Text style={styles.muted}>Total Amount (incl. GST)</Text>
          <Text style={styles.amount}>₹{booking.amount}</Text>
        </View>
        {paid ? (
          <View style={styles.paidBanner}>
            <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
            <Text style={styles.paidText}>Paid via UPI · Invoice #INV-{booking.bookingNumber}</Text>
          </View>
        ) : (
          <TouchableOpacity style={styles.payBtn} onPress={() => setPaid(true)}>
            <Text style={styles.payBtnText}>Pay ₹{booking.amount} via UPI / Razorpay</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Rate &amp; Review</Text>
        {reviewSubmitted ? (
          <Text style={styles.paidText}>Thank you for rating {booking.workerName}!</Text>
        ) : (
          <>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => setRating(star)}>
                  <Ionicons
                    name={star <= rating ? 'star' : 'star-outline'}
                    size={28}
                    color={COLORS.accent}
                  />
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              value={comment}
              onChangeText={(v) => {
                setComment(v)
                if (reviewError) setReviewError('')
              }}
              placeholder="Share your experience..."
              style={styles.input}
            />
            {reviewError ? <Text style={styles.errorText}>{reviewError}</Text> : null}
            <TouchableOpacity style={styles.payBtn} onPress={handleReview}>
              <Text style={styles.payBtnText}>Submit Review</Text>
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
  statusCard: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 18, gap: 8 },
  bookingNo: { color: COLORS.accent, fontSize: 12, fontWeight: '800' },
  service: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  meta: { color: '#D1D5DB', fontSize: 13 },
  actionsRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
  actionBtn: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 12, paddingVertical: 10, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 },
  actionText: { color: COLORS.primary, fontWeight: '700', fontSize: 13 },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, gap: 12, borderWidth: 1, borderColor: COLORS.border },
  cardTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  muted: { fontSize: 13, color: COLORS.textMuted },
  amount: { fontSize: 18, fontWeight: '900', color: COLORS.primary },
  paidBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#ECFDF5', padding: 12, borderRadius: 12 },
  paidText: { color: COLORS.success, fontWeight: '700', fontSize: 13 },
  payBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 13, alignItems: 'center' },
  payBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.input, padding: 12, fontSize: 14, color: COLORS.text },
  errorText: { color: COLORS.error, fontSize: 12, fontWeight: '600' },
})
