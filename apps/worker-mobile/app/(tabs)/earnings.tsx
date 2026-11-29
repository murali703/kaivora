import React from 'react'
import { View, Text, ScrollView, StyleSheet } from 'react-native'
import { COLORS, RADII } from '../../src/theme'
import { PAYOUT_HISTORY } from '../../src/data/mock'

export default function WorkerEarningsScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.summaryCard}>
        <Text style={styles.label}>Available Balance (90% Partner Share)</Text>
        <Text style={styles.amount}>₹1,844</Text>
        <Text style={styles.note}>Platform Commission: 10% per completed booking</Text>
      </View>

      <Text style={styles.heading}>Commission &amp; Payout History</Text>
      {PAYOUT_HISTORY.map((p) => (
        <View key={p.id} style={styles.rowCard}>
          <View>
            <Text style={styles.date}>{p.date}</Text>
            <Text style={styles.meta}>Gross ₹{p.gross} · Fee ₹{p.commission} (10%)</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.net}>+₹{p.net}</Text>
            <Text style={styles.status}>{p.status}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 12 },
  summaryCard: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 20, gap: 6 },
  label: { color: '#D1D5DB', fontSize: 12, fontWeight: '600' },
  amount: { color: '#FFFFFF', fontSize: 30, fontWeight: '900' },
  note: { color: COLORS.accent, fontSize: 12, fontWeight: '600' },
  heading: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  rowCard: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  date: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  meta: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  net: { fontSize: 16, fontWeight: '800', color: COLORS.success },
  status: { fontSize: 11, fontWeight: '700', color: COLORS.textMuted },
})
