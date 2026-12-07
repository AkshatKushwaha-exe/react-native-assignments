import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ShelfImage } from './ShelfImage';
import type { Product } from '@/types/product';
import { color } from '@/theme';

type Props = { product: Product; onAdd: (product: Product) => void };

export function ProductCard({ product, onAdd }: Props) {
  return <View style={s.card}>
    <ShelfImage name={product.name} uri={product.image} />
    <View style={s.body}>
      <Text style={s.name} numberOfLines={2}>{product.name}</Text>
      <Text style={s.pack}>{product.quantity}</Text>
      <View style={s.buy}>
        <Text style={s.price}>₹{product.price}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={`Add ${product.name}`}
          onPress={() => onAdd(product)} style={({pressed}) => [s.add, pressed && {opacity: 0.7}]}>
          <Text style={s.label}>ADD</Text>
        </Pressable>
      </View>
    </View>
  </View>;
}
const s = StyleSheet.create({
  card: { flex: 1, overflow: 'hidden', backgroundColor: color.card, borderColor: color.line,
    borderWidth: 1, borderRadius: 13 },
  body: { flex: 1, padding: 12 },
  name: { fontSize: 16, fontWeight: '700', lineHeight: 21, color: color.ink },
  pack: { fontSize: 13, color: color.muted, marginTop: 4, marginBottom: 8 },
  buy: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    flexWrap: 'wrap', gap: 4, marginTop: 'auto' },
  price: { fontWeight: '700', fontSize: 16, color: color.ink },
  add: { justifyContent: 'center', minHeight: 44, paddingHorizontal: 11,
    backgroundColor: color.mint, borderRadius: 8 },
  label: { color: color.pine, fontWeight: '800', fontSize: 12, letterSpacing: 0.8 },
});
