import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { color } from '@/theme';

export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  return <>
    <StatusBar style="dark" />
    <Stack screenOptions={{ headerStyle: { backgroundColor: color.paper }, headerTintColor: color.ink,
      contentStyle: { backgroundColor: color.paper } }}>
      <Stack.Screen name="(tabs)" options={{headerShown: false}} />
      <Stack.Screen name="category/[id]" options={{ title: 'Category', headerBackTitle: 'Home' }} />
    </Stack>
  </>;
}
