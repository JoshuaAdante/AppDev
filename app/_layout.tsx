import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { WatchlistProvider } from '../context/WatchlistContext';
import { ProfileProvider } from '../context/ProfileContext';

export default function RootLayout() {
  return (
    <ProfileProvider>
      <WatchlistProvider>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0d1117' } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="movie" />
          <Stack.Screen name="watchlist" />
          <Stack.Screen name="profile" />
        </Stack>
        <StatusBar style="light" />
      </WatchlistProvider>
    </ProfileProvider>
  );
}
