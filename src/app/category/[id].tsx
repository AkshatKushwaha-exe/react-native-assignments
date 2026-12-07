import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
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
    {category ? <FlatList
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
