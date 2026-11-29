import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { COLORS, RADII } from '../../src/theme'
import { SAMPLE_BOOKINGS } from '../../src/data/mock'

export default function CustomerBookingsScreen() {
  const router = useRouter()
  const [tab, setTab] = useState<'all' | 'active' | 'completed'>('all')

  const list = SAMPLE_BOOKINGS.filter((b) => {
    if (tab === 'active') return b.status !== 'completed'
    if (tab === 'completed') return b.status === 'completed'
    return true
  })

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.tabsRow}>
        {(['all', 'active', 'completed'] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tabPill, tab === t && styles.tabPillActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {list.map((b) => (
        <TouchableOpacity
          key={b.id}
          style={styles.card}
          onPress={() => router.push(`/booking/${b.id}`)}
        >
          <View style={styles.cardTop}>
            <Text style={styles.bookingNo}>{b.bookingNumber}</Text>
            <View style={[styles.badge, b.status === 'completed' ? styles.badgeDone : styles.badgeActive]}>
              <Text style={styles.badgeText}>{b.status.replace('_', ' ').toUpperCase()}</Text>
            </View>
          </View>
          <Text style={styles.service}>{b.serviceName}</Text>
          <Text style={styles.meta}>Pro: {b.workerName} · {b.scheduledAt}</Text>
          <View style={styles.cardBottom}>
            <Text style={styles.address} numberOfLines={1}>{b.address}</Text>
            <Text style={styles.amount}>₹{b.amount}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 12 },
  tabsRow: { flexDirection: 'row', gap: 8 },
  tabPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADII.pill, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border },
  tabPillActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  tabText: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted },
  tabTextActive: { color: '#FFFFFF' },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, borderWidth: 1, borderColor: COLORS.border, gap: 6 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bookingNo: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  badgeActive: { backgroundColor: '#FEF3C7' },
  badgeDone: { backgroundColor: '#D1FAE5' },
  badgeText: { fontSize: 10, fontWeight: '800', color: COLORS.primary },
  service: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  meta: { fontSize: 13, color: COLORS.textMuted },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  address: { flex: 1, fontSize: 12, color: COLORS.textMuted, marginRight: 10 },
  amount: { fontSize: 16, fontWeight: '800', color: COLORS.primary },
})
