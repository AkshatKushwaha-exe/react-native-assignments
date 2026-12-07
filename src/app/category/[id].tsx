import { useEffect, useState } from 'react';
import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase, configMessage } from '../../../utils/supabase';
import { showNotice } from '@/components/notice';
import { ProductCard } from '@/components/ProductCard';
import { ShelfMessage } from '@/components/ShelfMessage';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { color, gutters, serif } from '@/theme';

type ShelfState =
  | { status: 'loading' }
  | { status: 'error'; detail: string }
  | { status: 'missing' }
  | { status: 'ready'; category: Category; products: Product[] };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Shelf key={id} id={id} />;
}

function Shelf({id}: {id: string}) {
  const [state, setState] = useState<ShelfState>({status: 'loading'});

  useEffect(() => {
    let active = true;
    async function loadShelf() {
      if (!/^\d+$/.test(id) || Number(id) > 2147483647) {
        setState({status: 'missing'});
        return;
      }
      try {
        if (!supabase) throw new Error(configMessage);
        const [shelf, stock] = await Promise.all([
          supabase.from('category').select('id,name,image').eq('id', id).maybeSingle(),
          supabase.from('products').select('id,category_id,name,image,quantity,price')
            .eq('category_id', id).order('name').order('id'),
        ]);
        if (!active) return;
        if (shelf.error || stock.error) throw new Error('Check your connection and the catalogue read permissions.');
        if (!shelf.data) {
          setState({status: 'missing'});
          return;
        }
        setState({
          status: 'ready',
          category: { ...shelf.data, id: String(shelf.data.id) },
          products: stock.data.map(row => ({
            ...row, id: String(row.id), category_id: String(row.category_id), price: Number(row.price),
          })),
        });
      } catch (error) {
        if (active) setState({ status: 'error',
          detail: error instanceof Error ? error.message : 'Reopen this shelf to try again.' });
      }
    }
    void loadShelf();
    return () => { active = false; };
  }, [id]);

  function add(product: Product) {
    showNotice(product.name, 'Cart coming soon.');
  }

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={s.screen}>
      <Stack.Screen options={{ title: state.status === 'ready' ? state.category.name : 'Category' }} />
      {state.status === 'ready' ? (
        <FlatList
          style={s.list} contentContainerStyle={s.content} columnWrapperStyle={s.row}
          data={state.products} numColumns={2} keyExtractor={item => item.id}
          ListHeaderComponent={<View style={s.header}>
            <Text accessibilityRole="header" style={s.title}>{state.category.name}</Text>
            <Text style={s.count}>{state.products.length} {state.products.length === 1 ? 'product' : 'products'}</Text>
          </View>}
          renderItem={({item, index}) => <>
            <ProductCard product={item} onAdd={add} />
            {index === state.products.length - 1 && index % 2 === 0 &&
              <View style={s.spacer} accessible={false} />}
          </>}
          ListEmptyComponent={<ShelfMessage title="This shelf is empty" detail="Check back after the next delivery." />}
        />
      ) : (
        <View style={s.content}>
          {state.status === 'loading' && <ShelfMessage title="Loading shelf…" detail="Checking the catalogue." />}
          {state.status === 'error' && <ShelfMessage title="Couldn’t load this shelf" detail={state.detail} />}
          {state.status === 'missing' && <ShelfMessage title="Category not found" detail="Return to Home and choose another shelf." />}
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1 },
  list: { ...gutters, flex: 1 },
  content: { ...gutters, padding: 20 },
  row: { gap: 12, marginBottom: 12 },
  header: { marginBottom: 18 },
  title: { fontFamily: serif, fontSize: 30, color: color.ink },
  count: { color: color.muted, marginTop: 7 },
  spacer: { flex: 1, borderWidth: 1, borderColor: 'transparent' },
});
