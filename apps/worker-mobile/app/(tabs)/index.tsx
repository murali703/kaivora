import React, { useState } from 'react'
import { View, Text, ScrollView, Switch, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { COLORS, RADII } from '../../src/theme'
import { WORKER_PROFILE, INCOMING_REQUESTS } from '../../src/data/mock'

export default function WorkerDashboardScreen() {
  const router = useRouter()
  const [isOnline, setIsOnline] = useState(true)

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header + Online Toggle */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Welcome, {WORKER_PROFILE.name}</Text>
            <Text style={styles.statusSub}>
              {isOnline ? 'Online · Receiving Coimbatore jobs' : 'Offline · Duty paused'}
            </Text>
          </View>
          <Switch
            value={isOnline}
            onValueChange={setIsOnline}
            trackColor={{ false: '#4B5563', true: COLORS.accent }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* KPI Grid */}
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Today&apos;s Earnings</Text>
            <Text style={styles.kpiValue}>₹{WORKER_PROFILE.todayEarnings}</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Completed Jobs</Text>
            <Text style={styles.kpiValue}>{WORKER_PROFILE.completedJobs}</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Rating</Text>
            <Text style={styles.kpiValue}>★ {WORKER_PROFILE.rating}</Text>
          </View>
        </View>

        {/* Incoming Job Preview */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Incoming Requests ({INCOMING_REQUESTS.length})</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/requests')}>
            <Text style={styles.seeAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {!isOnline ? (
          <View style={styles.offlineBox}>
            <Ionicons name="moon-outline" size={28} color={COLORS.textMuted} />
            <Text style={styles.offlineTitle}>You are currently Offline</Text>
            <Text style={styles.offlineSub}>Switch ON duty status above to receive nearby service requests.</Text>
          </View>
        ) : (
          INCOMING_REQUESTS.map((req) => (
            <TouchableOpacity
              key={req.id}
              style={styles.reqCard}
              onPress={() => router.push(`/job/${req.id}`)}
            >
              <View style={styles.reqTop}>
                <Text style={styles.reqBadge}>{req.bookingType}</Text>
                <Text style={styles.reqDist}>{req.distanceKm} km away</Text>
              </View>
              <Text style={styles.reqService}>{req.serviceName}</Text>
              <Text style={styles.reqAddr}>{req.address}</Text>
              <View style={styles.reqBottom}>
                <Text style={styles.reqEarn}>Your Earning: ₹{req.workerEarning}</Text>
                <Text style={styles.reqCta}>Open Job →</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 14 },
  header: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 12 },
  greeting: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  statusSub: { color: COLORS.accent, fontSize: 12, fontWeight: '600', marginTop: 3 },
  kpiRow: { flexDirection: 'row', gap: 10 },
  kpiCard: { flex: 1, backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 14, borderWidth: 1, borderColor: COLORS.border, gap: 4 },
  kpiLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: '600' },
  kpiValue: { fontSize: 18, fontWeight: '900', color: COLORS.primary },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  seeAll: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  offlineBox: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 28, alignItems: 'center', gap: 8, borderWidth: 1, borderColor: COLORS.border },
  offlineTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  offlineSub: { fontSize: 12, color: COLORS.textMuted, textAlign: 'center' },
  reqCard: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, borderWidth: 1, borderColor: COLORS.border, gap: 6 },
  reqTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reqBadge: { backgroundColor: '#FEF3C7', color: '#92400E', fontSize: 11, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  reqDist: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  reqService: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  reqAddr: { fontSize: 12, color: COLORS.textMuted },
  reqBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  reqEarn: { fontSize: 14, fontWeight: '800', color: COLORS.success },
  reqCta: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
})
