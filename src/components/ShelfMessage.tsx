import { StyleSheet, Text, View } from 'react-native';
import { color, serif } from '@/theme';

export function ShelfMessage({title, detail}: { title: string; detail: string }) {
  return <View style={s.box} accessibilityLiveRegion="polite">
    <Text style={s.title}>{title}</Text><Text style={s.detail}>{detail}</Text>
  </View>;
}
const s = StyleSheet.create({
  box: { backgroundColor: color.card, padding: 20, borderRadius: 12, borderWidth: 1, borderColor: color.line },
  title: { color: color.ink, fontFamily: serif, fontSize: 23 },
  detail: { color: color.muted, marginTop: 6, fontSize: 15, lineHeight: 22 },
});
