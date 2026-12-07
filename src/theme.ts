import { Platform } from 'react-native';

export const color = {
  paper: '#f7f5ec', card: '#fffef9', ink: '#193e32', muted: '#52695d',
  line: '#c9d1bf', pine: '#123e30', mint: '#d4ecb4', amber: '#fac875',
};
export const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' });
export const gutters = { width: '100%', maxWidth: 700, alignSelf: 'center' } as const;
