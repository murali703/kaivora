import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { LOCALE_LABELS, type SupportedLocale } from '@kaivora/i18n'
import { COLORS, RADII } from '../../src/theme'
import { WORKER_PROFILE } from '../../src/data/mock'

export default function WorkerProfileScreen() {
  const router = useRouter()
  const [locale, setLocale] = useState<SupportedLocale>('en')

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.name}>{WORKER_PROFILE.name}</Text>
        <Text style={styles.phone}>{WORKER_PROFILE.phone}</Text>
        <View style={styles.verifiedBadge}>
          <Ionicons name="shield-checkmark" size={14} color={COLORS.primary} />
          <Text style={styles.verifiedText}>Admin Verified Partner</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Approved Skills</Text>
        <View style={styles.wrap}>
          {WORKER_PROFILE.skills.map((s) => (
            <View key={s} style={styles.chip}>
              <Text style={styles.chipText}>{s}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.label}>Coimbatore Service Areas</Text>
        <View style={styles.wrap}>
          {WORKER_PROFILE.serviceAreas.map((a) => (
            <View key={a} style={styles.chip}>
              <Text style={styles.chipText}>{a}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Language</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {(['en', 'ta', 'hi'] as SupportedLocale[]).map((loc) => (
            <TouchableOpacity
              key={loc}
              onPress={() => setLocale(loc)}
              style={[styles.langChip, locale === loc && styles.langActive]}
            >
              <Text style={[styles.langText, locale === loc && styles.langTextActive]}>
                {LOCALE_LABELS[loc]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace('/')}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 14 },
  headerCard: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 18, gap: 6 },
  name: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  phone: { color: '#D1D5DB', fontSize: 13 },
  verifiedBadge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.accent, paddingHorizontal: 10, paddingVertical: 5, borderRadius: RADII.pill, marginTop: 4 },
  verifiedText: { color: COLORS.primary, fontSize: 11, fontWeight: '800' },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, gap: 10, borderWidth: 1, borderColor: COLORS.border },
  label: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: '#F3F4F6', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  chipText: { fontSize: 12, fontWeight: '600', color: COLORS.text },
  langChip: { flex: 1, paddingVertical: 9, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  langActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  langText: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  langTextActive: { color: '#FFFFFF' },
  logoutBtn: { backgroundColor: '#FEE2E2', borderRadius: RADII.button, paddingVertical: 14, alignItems: 'center' },
  logoutText: { color: COLORS.error, fontWeight: '800', fontSize: 14 },
})
