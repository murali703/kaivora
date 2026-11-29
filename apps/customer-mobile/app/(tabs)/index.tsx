import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, SafeAreaView } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { COLORS, RADII } from '../../src/theme'
import { COIMBATORE_AREAS, SERVICE_CATEGORIES, NEARBY_WORKERS, SAMPLE_BOOKINGS } from '../../src/data/mock'

export default function CustomerHomeScreen() {
  const router = useRouter()
  const [selectedArea, setSelectedArea] = useState(COIMBATORE_AREAS[0])
  const [query, setQuery] = useState('')
  const activeBooking = SAMPLE_BOOKINGS[0]

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brandSmall}>KAIVORA</Text>
            <TouchableOpacity
              style={styles.locationRow}
              onPress={() => {
                const idx = (COIMBATORE_AREAS.indexOf(selectedArea) + 1) % COIMBATORE_AREAS.length
                setSelectedArea(COIMBATORE_AREAS[idx])
              }}
            >
              <Ionicons name="location" size={16} color={COLORS.accent} />
              <Text style={styles.locationText}>{selectedArea}, Coimbatore</Text>
              <Ionicons name="chevron-down" size={14} color="#D1D5DB" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.bellBtn} onPress={() => router.push('/notifications')}>
            <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
            <View style={styles.dot} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search Electrician, Plumber, AC repair..."
            placeholderTextColor={COLORS.textMuted}
            style={styles.searchInput}
            onSubmitEditing={() => router.push('/(tabs)/services')}
          />
        </View>

        {/* Active Booking Banner */}
        <TouchableOpacity
          style={styles.activeCard}
          onPress={() => router.push(`/booking/${activeBooking.id}`)}
        >
          <View style={styles.activeLeft}>
            <View style={styles.liveBadge}>
              <Text style={styles.liveText}>WORKER ARRIVING</Text>
            </View>
            <Text style={styles.activeTitle}>{activeBooking.serviceName}</Text>
            <Text style={styles.activeSub}>{activeBooking.workerName} · {activeBooking.scheduledAt}</Text>
          </View>
          <View style={styles.trackPill}>
            <Text style={styles.trackText}>Track</Text>
            <Ionicons name="navigate" size={14} color={COLORS.primary} />
          </View>
        </TouchableOpacity>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Service Categories</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/services')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.grid}>
          {SERVICE_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.catCard}
              onPress={() => router.push(`/service/${cat.slug}`)}
            >
              <View style={[styles.catIcon, { backgroundColor: cat.bg }]}>
                <Ionicons name={cat.icon as any} size={22} color={cat.color} />
              </View>
              <Text style={styles.catName} numberOfLines={1}>{cat.name}</Text>
              <Text style={styles.catPrice}>From ₹{cat.basePrice}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Nearby Verified Pros */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Verified Pros</Text>
        </View>
        <View style={{ gap: 12 }}>
          {NEARBY_WORKERS.map((w) => (
            <TouchableOpacity
              key={w.id}
              style={styles.workerCard}
              onPress={() => router.push(`/worker/${w.id}`)}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{w.name.split(' ').map((n) => n[0]).join('')}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.workerName}>{w.name}</Text>
                  <Ionicons name="checkmark-circle" size={15} color={COLORS.success} />
                </View>
                <Text style={styles.workerMeta}>{w.category} · {w.area} · {w.distanceKm} km</Text>
                <Text style={styles.workerRating}>★ {w.rating} ({w.reviews} reviews) · {w.jobs} jobs</Text>
              </View>
              <TouchableOpacity
                style={styles.bookBtn}
                onPress={() => router.push({ pathname: '/book', params: { workerId: w.id } })}
              >
                <Text style={styles.bookBtnText}>Book</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, paddingBottom: 32, gap: 16 },
  header: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandSmall: { color: COLORS.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  locationText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  bellBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: 9, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.accent },
  searchBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: COLORS.surface, borderRadius: RADII.input, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: COLORS.border },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.text },
  activeCard: { backgroundColor: COLORS.primary, borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  activeLeft: { flex: 1, gap: 4 },
  liveBadge: { alignSelf: 'flex-start', backgroundColor: COLORS.accent, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  liveText: { color: COLORS.primary, fontSize: 10, fontWeight: '800' },
  activeTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  activeSub: { color: '#D1D5DB', fontSize: 12 },
  trackPill: { backgroundColor: '#FFFFFF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 4 },
  trackText: { color: COLORS.primary, fontWeight: '700', fontSize: 12 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  seeAll: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  catCard: { width: '48.5%', backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 14, borderWidth: 1, borderColor: COLORS.border, gap: 6 },
  catIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  catName: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  catPrice: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  workerCard: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: COLORS.border },
  avatar: { width: 48, height: 48, borderRadius: 16, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: COLORS.accent, fontWeight: '800', fontSize: 16 },
  workerName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  workerMeta: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  workerRating: { fontSize: 12, color: COLORS.primary, fontWeight: '600', marginTop: 2 },
  bookBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12 },
  bookBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
})
