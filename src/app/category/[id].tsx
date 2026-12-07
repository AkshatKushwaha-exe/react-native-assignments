import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { showNotice } from '@/components/notice';
import { ShelfMessage } from '@/components/ShelfMessage';
import { color, gutters, serif } from '@/theme';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find(item => item.id === id);
  const categoryProducts = products.filter(product => product.categoryId === id);
  function add(product: Product) { showNotice(product.name, 'Cart coming soon.'); }
  return <SafeAreaView edges={['left','right','bottom']} style={s.screen}>
    <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
    <ScrollView contentContainerStyle={s.content}>
      {category ? <>
        <Text style={s.title}>{category.name}</Text><View style={s.items}>
          {categoryProducts.map(product => <ProductCard key={product.id} product={product} onAdd={add} />)}
        </View>
      </> : <ShelfMessage title="Category not found" detail="Return to Home and choose another shelf." />}
    </ScrollView>
  </SafeAreaView>;
}
const s = StyleSheet.create({
  items: { gap: 12, marginTop: 14 },
  screen: { flex: 1 }, content: { ...gutters, padding: 20 },
  title: { fontFamily: serif, fontSize: 30, color: color.ink }, detail: { color: color.muted, marginTop: 7 },
});
