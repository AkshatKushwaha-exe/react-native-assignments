import { useEffect, useState } from 'react';
import { CategoryCard } from '@/components/CategoryCard';
import { useRouter } from 'expo-router';
import type { Category } from '@/types/category';
import { supabase, configMessage } from '../../../utils/supabase';
import { ShelfMessage } from '@/components/ShelfMessage';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { color, gutters, serif } from '@/theme';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadCategories() {
      try {
        if (!supabase) throw new Error(configMessage);
        const { data, error } = await supabase.from('category').select('id,name,image').order('id');
        if (error) throw new Error('Check your connection and the catalogue read permissions.');
        if (active) setCategories(data.map(row => ({ ...row, id: String(row.id) })));
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Please reopen the shop to try again.');
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadCategories();
    return () => { active = false; };
  }, []);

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
        {loading ? <ShelfMessage title="Loading shelves…" detail="Checking the campus catalogue." />
          : error ? <ShelfMessage title="Couldn’t load the shelves" detail={error} />
          : !categories.length ? <ShelfMessage title="No shelves yet" detail="The store has not listed any categories." />
          : <View style={s.grid}>
          {categories.map(category => <CategoryCard key={category.id} category={category} onPress={openCategory} />)}
        </View>}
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
