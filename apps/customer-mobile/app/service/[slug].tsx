import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { COLORS, RADII } from '../../src/theme'
import { SERVICE_CATEGORIES, NEARBY_WORKERS } from '../../src/data/mock'

export default function ServiceDetailMobileScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>()
  const router = useRouter()
  const cat = SERVICE_CATEGORIES.find((c) => c.slug === slug) ?? SERVICE_CATEGORIES[0]

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.title}>{cat.name}</Text>
        <Text style={styles.sub}>Transparent pricing starting at ₹{cat.basePrice} · 30-Day Warranty</Text>
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => router.push({ pathname: '/book', params: { category: cat.slug } })}
        >
          <Text style={styles.bookBtnText}>Book {cat.name} Now</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>Available Professionals in Coimbatore</Text>
      {NEARBY_WORKERS.map((w) => (
        <TouchableOpacity
          key={w.id}
          style={styles.workerCard}
          onPress={() => router.push(`/worker/${w.id}`)}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.workerName}>{w.name}</Text>
            <Text style={styles.workerMeta}>{w.area} · {w.distanceKm} km · ★ {w.rating}</Text>
          </View>
          <Text style={styles.viewText}>View</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 14 },
  heroCard: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 20, gap: 10 },
  title: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  sub: { color: '#D1D5DB', fontSize: 13 },
  bookBtn: { backgroundColor: COLORS.accent, borderRadius: RADII.button, paddingVertical: 13, alignItems: 'center', marginTop: 4 },
  bookBtnText: { color: COLORS.primary, fontSize: 15, fontWeight: '800' },
  heading: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  workerCard: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 14, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  workerName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  workerMeta: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  viewText: { color: COLORS.primary, fontWeight: '700', fontSize: 13 },
})
