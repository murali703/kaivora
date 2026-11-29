import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { COLORS, RADII } from '../src/theme'
import { LOCALE_LABELS, getTranslations, type SupportedLocale } from '@kaivora/i18n'

export default function SplashOnboardingScreen() {
  const router = useRouter()
  const [locale, setLocale] = useState<SupportedLocale>('en')
  const t = getTranslations(locale)

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.langRow}>
          {(['en', 'ta', 'hi'] as SupportedLocale[]).map((loc) => (
            <TouchableOpacity
              key={loc}
              onPress={() => setLocale(loc)}
              style={[styles.langPill, locale === loc && styles.langPillActive]}
            >
              <Text style={[styles.langText, locale === loc && styles.langTextActive]}>
                {LOCALE_LABELS[loc]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.hero}>
        <View style={styles.logoBox}>
          <Ionicons name="construct" size={44} color={COLORS.accent} />
        </View>
        <Text style={styles.brand}>{t.brand.name}</Text>
        <Text style={styles.tagline}>{t.brand.tagline}</Text>
        <View style={styles.cityBadge}>
          <Ionicons name="location" size={14} color={COLORS.accent} />
          <Text style={styles.cityText}>{t.brand.city}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Trusted Home Services at Your Doorstep</Text>
        <Text style={styles.cardBody}>
          Verified electricians, plumbers, AC technicians, carpenters &amp; cleaners in Coimbatore —
          available instantly or scheduled.
        </Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.primaryBtnText}>{t.common.continue}</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.secondaryBtnText}>Explore as Guest</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary, padding: 20, justifyContent: 'space-between' },
  topRow: { alignItems: 'flex-end', marginTop: 8 },
  langRow: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: 4, gap: 4 },
  langPill: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  langPillActive: { backgroundColor: COLORS.accent },
  langText: { color: '#E5E7EB', fontSize: 12, fontWeight: '600' },
  langTextActive: { color: COLORS.primary, fontWeight: '700' },
  hero: { alignItems: 'center', marginVertical: 24 },
  logoBox: { width: 88, height: 88, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  brand: { fontSize: 36, fontWeight: '900', color: '#FFFFFF', letterSpacing: 2 },
  tagline: { fontSize: 15, color: COLORS.accent, fontWeight: '600', marginTop: 6 },
  cityBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 14, backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADII.pill },
  cityText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  card: { backgroundColor: COLORS.surface, borderRadius: 24, padding: 22, gap: 12 },
  cardTitle: { fontSize: 19, fontWeight: '800', color: COLORS.text },
  cardBody: { fontSize: 13, color: COLORS.textMuted, lineHeight: 20 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.button, paddingVertical: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 6 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  secondaryBtn: { paddingVertical: 12, alignItems: 'center' },
  secondaryBtnText: { color: COLORS.primary, fontSize: 14, fontWeight: '700' },
})
