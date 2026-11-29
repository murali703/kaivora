import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { COLORS, RADII } from '../../src/theme'
import { LOCALE_LABELS, type SupportedLocale } from '@kaivora/i18n'

export default function CustomerProfileScreen() {
  const router = useRouter()
  const [locale, setLocale] = useState<SupportedLocale>('en')

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AP</Text>
        </View>
        <View>
          <Text style={styles.name}>Arun Prakash</Text>
          <Text style={styles.phone}>+91 98421 56789 · RS Puram, Coimbatore</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>App Language</Text>
        <View style={styles.langRow}>
          {(['en', 'ta', 'hi'] as SupportedLocale[]).map((loc) => (
            <TouchableOpacity
              key={loc}
              onPress={() => setLocale(loc)}
              style={[styles.langChip, locale === loc && styles.langChipActive]}
            >
              <Text style={[styles.langText, locale === loc && styles.langTextActive]}>
                {LOCALE_LABELS[loc]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.menuCard}>
        <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/notifications')}>
          <Ionicons name="notifications-outline" size={20} color={COLORS.primary} />
          <Text style={styles.menuText}>Notifications</Text>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/support')}>
          <Ionicons name="help-circle-outline" size={20} color={COLORS.primary} />
          <Text style={styles.menuText}>Help &amp; Complaints</Text>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={() => router.replace('/(auth)/login')}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={[styles.menuText, { color: COLORS.error }]}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 16 },
  profileCard: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 54, height: 54, borderRadius: 18, backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: COLORS.primary, fontSize: 18, fontWeight: '900' },
  name: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  phone: { color: '#D1D5DB', fontSize: 12, marginTop: 2 },
  section: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, gap: 10, borderWidth: 1, borderColor: COLORS.border },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: COLORS.textMuted },
  langRow: { flexDirection: 'row', gap: 8 },
  langChip: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  langChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  langText: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  langTextActive: { color: '#FFFFFF' },
  menuCard: { backgroundColor: COLORS.surface, borderRadius: RADII.card, borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  menuText: { flex: 1, fontSize: 15, fontWeight: '600', color: COLORS.text },
})
