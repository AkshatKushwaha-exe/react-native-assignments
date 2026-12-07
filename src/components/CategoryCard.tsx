import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Category } from '@/data/categories';
import { ShelfImage } from './ShelfImage';
import { color } from '@/theme';

type Props = { category: Category; onPress: (category: Category) => void };

export function CategoryCard({ category, onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Browse ${category.name}`}
      onPress={() => onPress(category)} style={({ pressed }) => [s.card, pressed && s.pressed]}>
      <ShelfImage name={category.name} uri={category.image} />
      <View style={s.caption}>
        <Text style={s.title}>{category.name}</Text><Text style={s.arrow}>›</Text>
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: { width: '48%', overflow: 'hidden', backgroundColor: color.card, borderRadius: 13,
    borderWidth: 1, borderColor: color.line },
  caption: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 9 },
  title: { color: color.ink, fontWeight: '700', fontSize: 15, flex: 1 },
  arrow: { color: color.muted, fontSize: 20 }, pressed: { opacity: 0.7 },
});
