import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { COLORS } from '../src/theme'

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)/login" options={{ title: 'Sign In' }} />
        <Stack.Screen name="(auth)/verify-otp" options={{ title: 'Verify OTP' }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="service/[slug]" options={{ title: 'Service Details' }} />
        <Stack.Screen name="worker/[id]" options={{ title: 'Professional Profile' }} />
        <Stack.Screen name="book/index" options={{ title: 'Book Service' }} />
        <Stack.Screen name="booking/[id]" options={{ title: 'Booking Status' }} />
        <Stack.Screen name="notifications" options={{ title: 'Notifications' }} />
        <Stack.Screen name="support" options={{ title: 'Help & Support' }} />
      </Stack>
    </>
  )
}
