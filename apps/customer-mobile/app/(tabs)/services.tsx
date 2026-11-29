import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { COLORS, RADII } from '../../src/theme'
import { SERVICE_CATEGORIES } from '../../src/data/mock'

export default function CustomerServicesScreen() {
  const router = useRouter()
  const [search, setSearch] = useState('')

  const filtered = SERVICE_CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={COLORS.textMuted} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Filter service categories..."
          style={styles.input}
        />
      </View>

      {filtered.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="search-outline" size={32} color={COLORS.textMuted} />
          <Text style={styles.emptyTitle}>No matching services</Text>
          <Text style={styles.emptySub}>Try searching Electrician, Plumber, or AC.</Text>
        </View>
      ) : (
        filtered.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.rowCard}
            onPress={() => router.push(`/service/${cat.slug}`)}
          >
            <View style={[styles.iconBox, { backgroundColor: cat.bg }]}>
              <Ionicons name={cat.icon as any} size={22} color={cat.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{cat.name}</Text>
              <Text style={styles.sub}>Starting at ₹{cat.basePrice} · Verified Coimbatore Pros</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 12 },
  searchBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: COLORS.surface, borderRadius: RADII.input, paddingHorizontal: 14, paddingVertical: 11, borderWidth: 1, borderColor: COLORS.border },
  input: { flex: 1, fontSize: 14, color: COLORS.text },
  rowCard: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: COLORS.border },
  iconBox: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  emptyBox: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 32, alignItems: 'center', gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  emptySub: { fontSize: 13, color: COLORS.textMuted },
})
