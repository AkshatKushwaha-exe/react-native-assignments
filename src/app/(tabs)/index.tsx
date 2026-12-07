import { useState } from 'react';
import { CategoryCard } from '@/components/CategoryCard';
import { useRouter } from 'expo-router';
import { categories, type Category } from '@/data/categories';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { color, gutters, serif } from '@/theme';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  function openCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={s.screen}>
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
          <TextInput value={searchQuery} onChangeText={setSearchQuery} accessibilityLabel="Search campus essentials" placeholder="Search campus essentials"
            placeholderTextColor={color.muted} style={s.input} />
          {searchQuery.length > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Clear search"
            onPress={() => setSearchQuery('')} style={s.clear}><Text style={s.action}>Clear</Text></Pressable>}
        </View>
        {searchQuery.trim() !== '' && <Text style={s.preview}>Searching for: {searchQuery.trim()}</Text>}
        <Text accessibilityRole="header" style={s.heading}>Shop by Category</Text>
        <Text style={s.intro}>Browse the shelves at the North Quad store.</Text>
        <View style={s.grid}>
          {categories.map(category => <CategoryCard key={category.id} category={category} onPress={openCategory} />)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  clear: { justifyContent: 'center', minHeight: 44, paddingHorizontal: 4 },
  action: { color: color.pine, fontWeight: '700' },
  preview: { color: color.muted, marginTop: 7 },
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
