import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { color, gutters, serif } from '@/theme';

export default function Explore() {
  return <SafeAreaView style={s.screen}>
    <View style={s.content}>
      <Text style={s.heading} accessibilityRole="header">Visit the store</Text>
      <Text style={s.place}>North Quad Student Union</Text>
      <Text style={s.detail}>Find the campus shop on the ground floor, opposite the noticeboard.</Text>
      <Text style={s.place}>Shop hours</Text><Text style={s.detail}>Monday–Friday · 9 am–6 pm</Text>
    </View>
  </SafeAreaView>;
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.paper }, content: { ...gutters, padding: 24 },
  heading: { color: color.ink, fontFamily: serif, fontSize: 34 },
  place: { color: color.ink, fontWeight: '700', fontSize: 18, marginTop: 24 },
  detail: { color: color.muted, fontSize: 16, lineHeight: 24, marginTop: 6 },
});
