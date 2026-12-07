import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { color } from '@/theme';

export default function AppTabs() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: color.pine,
      tabBarInactiveTintColor: color.muted, tabBarStyle: { backgroundColor: color.card } }}>
      <Tabs.Screen name="index" options={{ title: 'Home',
        tabBarIcon: ({color}) => <Text style={{color, fontSize: 21}}>⌂</Text> }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore',
        tabBarIcon: ({color}) => <Text style={{color, fontSize: 18}}>◇</Text> }} />
    </Tabs>
  );
}
