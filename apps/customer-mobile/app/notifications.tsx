import React from 'react'
import { View, Text, ScrollView, StyleSheet } from 'react-native'
import { COLORS, RADII } from '../src/theme'

const NOTIFS = [
  { id: '1', title: 'Worker On The Way', body: 'Prakash T is 12 mins away from RS Puram.', time: 'Just now' },
  { id: '2', title: 'Payment Received', body: '₹349 paid for Fan Installation.', time: '2d ago' },
]

export default function NotificationsMobileScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      {NOTIFS.map((n) => (
        <View key={n.id} style={styles.card}>
          <View style={styles.top}>
            <Text style={styles.title}>{n.title}</Text>
            <Text style={styles.time}>{n.time}</Text>
          </View>
          <Text style={styles.body}>{n.body}</Text>
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 16, gap: 12 },
  card: { backgroundColor: COLORS.surface, borderRadius: RADII.card, padding: 16, borderWidth: 1, borderColor: COLORS.border, gap: 6 },
  top: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  time: { fontSize: 12, color: COLORS.textMuted },
  body: { fontSize: 13, color: COLORS.textMuted },
})
