import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { color, gutters, serif } from '@/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={s.screen}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
        <View style={s.hero}>
          <View style={s.locationRow}>
            <View style={s.dot} />
            <Text style={s.location}>NORTH QUAD  /  STUDENT UNION</Text>
          </View>
          <Text accessibilityRole="header" style={s.brand}>CampusStore</Text>
          <Text style={s.tagline}>Essentials for the hours between lectures.</Text>
        </View>
        <View style={s.search}>
          <TextInput accessibilityLabel="Search campus essentials" placeholder="Search campus essentials"
            placeholderTextColor={color.muted} style={s.input} />
        </View>
        <Text accessibilityRole="header" style={s.heading}>Shop by Category</Text>
        <Text style={s.intro}>Browse the shelves at the North Quad store.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.paper },
  scroll: { ...gutters, padding: 20, paddingBottom: 40 },
  hero: { backgroundColor: color.pine, borderRadius: 18, paddingHorizontal: 22, paddingVertical: 26 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { height: 8, width: 8, borderRadius: 4, backgroundColor: color.amber },
  location: { color: color.mint, letterSpacing: 1.3, fontSize: 11, fontWeight: '700' },
  brand: { color: color.card, fontFamily: serif, fontSize: 44, letterSpacing: -2, marginTop: 22 },
  tagline: { color: '#e0eadc', fontSize: 15, lineHeight: 22, marginTop: 4 },
  search: { flexDirection: 'row', alignItems: 'center', marginTop: 16, paddingHorizontal: 15,
    backgroundColor: color.card, borderWidth: 1, borderColor: color.line, borderRadius: 12 },
  input: { flex: 1, minWidth: 0, fontSize: 16, color: color.ink, paddingVertical: 14 },
  heading: { color: color.ink, fontFamily: serif, fontSize: 29, marginTop: 28, letterSpacing: -0.7 },
  intro: { color: color.muted, marginTop: 5, marginBottom: 17, fontSize: 15, lineHeight: 21 },
});
