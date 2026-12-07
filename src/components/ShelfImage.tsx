import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { color, serif } from '@/theme';

export function ShelfImage({ name, uri }: { name: string; uri: string }) {
  const [failedUri, setFailedUri] = useState('');
  return (
    <View style={s.frame}>
      {failedUri === uri
        ? <Text style={s.initial}>{name.charAt(0)}</Text>
        : <Image accessibilityLabel={name} source={{ uri }} resizeMode="contain"
            onError={() => setFailedUri(uri)} style={s.image} />}
    </View>
  );
}

const s = StyleSheet.create({
  frame: { height: 88, alignItems: 'center', justifyContent: 'center', backgroundColor: '#e6eddb' },
  image: { width: 66, height: 66 },
  initial: { fontSize: 33, fontFamily: serif, color: color.ink },
});
