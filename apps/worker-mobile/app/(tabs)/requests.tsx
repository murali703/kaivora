import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { COLORS, RADII } from '../../src/theme'
import { INCOMING_REQUESTS } from '../../src/data/mock'

export default function WorkerRequestsScreen() {
  const router = useRouter()
  const [requests, setRequests] = useState(INCOMING_REQUESTS)

  const handleReject = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      {requests.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No pending requests</Text>
          <Text style={styles.emptySub}>New jobs in your Coimbatore service areas will appear here.</Text>
        </View>
      ) : (
        requests.map((req) => (
          <View key={req.id} style={styles.card}>
            <Text style={styles.bookingNo}>{req.bookingNumber} · {req.area}</Text>
            <Text style={styles.title}>{req.serviceName}</Text>
            <Text style={styles.sub}>Customer: {req.customerName} · {req.distanceKm} km</Text>
            <Text style={styles.earn}>Net Earning: ₹{req.workerEarning} (after 10% platform fee)</Text>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.rejectBtn} onPress={() => handleReject(req.id)}>
                <Text style={styles.rejectText}>Reject</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.acceptBtn} onPress={() => router.push(`/job/${req.id}`)}>
                <Text style={styles.acceptText}>Accept Job</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 12 },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, gap: 6, borderWidth: 1, borderColor: COLORS.border },
  bookingNo: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted },
  title: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.textMuted },
  earn: { fontSize: 13, fontWeight: '700', color: COLORS.success, marginTop: 2 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 10 },
  rejectBtn: { flex: 1, borderWidth: 1, borderColor: COLORS.error, borderRadius: RADII.button, paddingVertical: 12, alignItems: 'center' },
  rejectText: { color: COLORS.error, fontWeight: '700', fontSize: 13 },
  acceptBtn: { flex: 2, backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 12, alignItems: 'center' },
  acceptText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  empty: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 28, alignItems: 'center', gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  emptySub: { fontSize: 13, color: COLORS.textMuted, textAlign: 'center' },
})
