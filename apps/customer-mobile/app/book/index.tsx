import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { bookingDescriptionSchema } from '@kaivora/validation'
import { COLORS, RADII } from '../../src/theme'
import { COIMBATORE_AREAS, SERVICE_CATEGORIES } from '../../src/data/mock'

const SLOTS = ['10:00 AM', '12:00 PM', '03:00 PM', '05:30 PM']

export default function BookServiceScreen() {
  const router = useRouter()
  const [bookingType, setBookingType] = useState<'instant' | 'scheduled'>('instant')
  const [selectedService, setSelectedService] = useState<string>(SERVICE_CATEGORIES[0].id)
  const [selectedArea, setSelectedArea] = useState(COIMBATORE_AREAS[0])
  const [slot, setSlot] = useState(SLOTS[0])
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  const activeCat = SERVICE_CATEGORIES.find((c) => c.id === selectedService) ?? SERVICE_CATEGORIES[0]

  const handleConfirm = () => {
    const parsed = bookingDescriptionSchema.safeParse({
      serviceId: selectedService,
      bookingType,
      scheduledAt: bookingType === 'scheduled' ? `Tomorrow ${slot}` : undefined,
      problemDescription: description,
      addressId: 'addr-01',
    })
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please fill all required fields')
      return
    }
    setError('')
    router.replace('/booking/bkg-02')
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.toggleRow}>
        {(['instant', 'scheduled'] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.toggleBtn, bookingType === t && styles.toggleActive]}
            onPress={() => setBookingType(t)}
          >
            <Text style={[styles.toggleText, bookingType === t && styles.toggleTextActive]}>
              {t === 'instant' ? '⚡ Instant (30 min)' : '📅 Scheduled'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {bookingType === 'scheduled' && (
        <View style={styles.card}>
          <Text style={styles.label}>Select Time Slot (Tomorrow)</Text>
          <View style={styles.slotRow}>
            {SLOTS.map((s) => (
              <TouchableOpacity
                key={s}
                style={[styles.slotChip, slot === s && styles.slotActive]}
                onPress={() => setSlot(s)}
              >
                <Text style={[styles.slotText, slot === s && styles.slotTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.label}>Service Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {SERVICE_CATEGORIES.map((c) => (
            <TouchableOpacity
              key={c.id}
              style={[styles.slotChip, selectedService === c.id && styles.slotActive]}
              onPress={() => setSelectedService(c.id)}
            >
              <Text style={[styles.slotText, selectedService === c.id && styles.slotTextActive]}>
                {c.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.label}>Service Locality (Coimbatore)</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {COIMBATORE_AREAS.slice(0, 5).map((area) => (
            <TouchableOpacity
              key={area}
              style={[styles.slotChip, selectedArea === area && styles.slotActive]}
              onPress={() => setSelectedArea(area)}
            >
              <Text style={[styles.slotText, selectedArea === area && styles.slotTextActive]}>{area}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.label}>Describe the Problem</Text>
        <TextInput
          value={description}
          onChangeText={(v) => {
            setDescription(v)
            if (error) setError('')
          }}
          multiline
          numberOfLines={4}
          placeholder="e.g., Ceiling fan making noise and running slow..."
          style={styles.textarea}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>

      <View style={styles.card}>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Estimated Visiting &amp; Base Charge</Text>
          <Text style={styles.priceValue}>₹{activeCat.basePrice}</Text>
        </View>
        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
          <Text style={styles.confirmText}>Confirm Booking</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 14 },
  toggleRow: { flexDirection: 'row', gap: 10 },
  toggleBtn: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 14, paddingVertical: 13, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  toggleActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  toggleText: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  toggleTextActive: { color: '#FFFFFF' },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, gap: 12, borderWidth: 1, borderColor: COLORS.border },
  label: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  slotRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slotChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border, backgroundColor: '#F9FAFB' },
  slotActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  slotText: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  slotTextActive: { color: '#FFFFFF' },
  textarea: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.input, padding: 12, minHeight: 90, textAlignVertical: 'top', fontSize: 14, color: COLORS.text },
  errorText: { color: COLORS.error, fontSize: 12, fontWeight: '600' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceLabel: { fontSize: 13, color: COLORS.textMuted, fontWeight: '600' },
  priceValue: { fontSize: 20, fontWeight: '900', color: COLORS.primary },
  confirmBtn: { backgroundColor: COLORS.accent, borderRadius: RADII.button, paddingVertical: 15, alignItems: 'center' },
  confirmText: { color: COLORS.primary, fontSize: 15, fontWeight: '800' },
})
