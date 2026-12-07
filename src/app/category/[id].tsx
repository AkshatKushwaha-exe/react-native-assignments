import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';
import { ShelfMessage } from '@/components/ShelfMessage';
import { color, gutters, serif } from '@/theme';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find(item => item.id === id);
  return <SafeAreaView edges={['left','right','bottom']} style={s.screen}>
    <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
    <View style={s.content}>
      {category ? <>
        <Text style={s.title}>{category.name}</Text><Text style={s.detail}>Products coming next.</Text>
      </> : <ShelfMessage title="Category not found" detail="Return to Home and choose another shelf." />}
    </View>
  </SafeAreaView>;
}
const s = StyleSheet.create({
  screen: { flex: 1 }, content: { ...gutters, padding: 20 },
  title: { fontFamily: serif, fontSize: 30, color: color.ink }, detail: { color: color.muted, marginTop: 7 },
});
