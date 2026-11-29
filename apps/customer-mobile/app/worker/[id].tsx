import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { COLORS, RADII } from '../../src/theme'
import { NEARBY_WORKERS } from '../../src/data/mock'

export default function WorkerDetailMobileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const worker = NEARBY_WORKERS.find((w) => w.id === id) ?? NEARBY_WORKERS[0]

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{worker.name.split(' ').map((n) => n[0]).join('')}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={styles.name}>{worker.name}</Text>
              <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
            </View>
            <Text style={styles.meta}>{worker.category} · {worker.experience} yrs exp · {worker.area}</Text>
            <Text style={styles.rating}>★ {worker.rating} ({worker.reviews} reviews) · {worker.jobs} jobs</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => router.push({ pathname: '/book', params: { workerId: worker.id } })}
        >
          <Text style={styles.bookBtnText}>Book {worker.name}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 14 },
  card: { backgroundColor: COLORS.surface, borderRadius: 20, padding: 18, gap: 16, borderWidth: 1, borderColor: COLORS.border },
  headerRow: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  avatar: { width: 60, height: 60, borderRadius: 20, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: COLORS.accent, fontSize: 20, fontWeight: '900' },
  name: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  meta: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  rating: { fontSize: 13, fontWeight: '700', color: COLORS.primary, marginTop: 4 },
  bookBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 14, alignItems: 'center' },
  bookBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
})
