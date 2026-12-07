import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { categories } from '@/data/categories';
import type { Category } from '@/types/category';
import { supabase, configMessage } from '../../../utils/supabase';
import { products, type Product } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { showNotice } from '@/components/notice';
import { ShelfMessage } from '@/components/ShelfMessage';
import { color, gutters, serif } from '@/theme';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setCategory(null);
    setError('');
    setLoading(true);
    async function loadShelf() {
      try {
        if (!/^\d+$/.test(id) || Number(id) > 2147483647) return;
        if (!supabase) throw new Error(configMessage);
        const {data, error} = await supabase.from('category').select('id,name,image').eq('id', id).maybeSingle();
        if (error) throw new Error('Check your connection and the catalogue read permissions.');
        if (active && data) setCategory({ ...data, id: String(data.id) });
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Please reopen this shelf to try again.');
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadShelf();
    return () => { active = false; };
  }, [id]);
  // This milestone still uses local products. Resolve the seed shelf by name, independent of its DB ID.
  const localShelf = categories.find(item => item.name === category?.name);
  const categoryProducts = products.filter(product => product.categoryId === localShelf?.id);
  function add(product: Product) { showNotice(product.name, 'Cart coming soon.'); }
  return <SafeAreaView edges={['left','right','bottom']} style={s.screen}>
    <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
    {loading ? <View style={s.content}><ShelfMessage title="Loading shelf…" detail="Checking the catalogue." /></View>
      : error ? <View style={s.content}><ShelfMessage title="Couldn’t load this shelf" detail={error} /></View>
      : category ? <FlatList
      data={categoryProducts} numColumns={2} keyExtractor={item => item.id}
      style={s.list} contentContainerStyle={s.content} columnWrapperStyle={s.row}
      renderItem={({item}) => <ProductCard product={item} onAdd={add} />}
      ListHeaderComponent={<View style={s.header}><Text style={s.title}>{category.name}</Text>
        <Text style={s.detail}>{categoryProducts.length} products</Text></View>}
      ListEmptyComponent={<ShelfMessage title="This shelf is empty" detail="Check back after the next delivery." />}
    /> : <View style={s.content}><ShelfMessage title="Category not found"
      detail="Return to Home and choose another shelf." /></View>}
  </SafeAreaView>;
}
const s = StyleSheet.create({
  list: { ...gutters, flex: 1 }, row: { gap: 12, marginBottom: 12 }, header: { marginBottom: 18 },
  screen: { flex: 1 }, content: { ...gutters, padding: 20 },
  title: { fontFamily: serif, fontSize: 30, color: color.ink }, detail: { color: color.muted, marginTop: 7 },
});
