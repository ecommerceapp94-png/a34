import React from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme/ThemeProvider';

export interface AvatarProps {
  label: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
  colors?: [string, string];
}

export const Avatar: React.FC<AvatarProps> = ({ label, size = 44, style, colors }) => {
  const { palette } = useTheme();
  const initials = label
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden' }, style]}>
      <LinearGradient
        colors={(colors ?? palette.gradientA) as any}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
      >
        <Text style={{ color: '#FFFFFF', fontSize: size * 0.38, fontWeight: '800' }}>{initials}</Text>
      </LinearGradient>
    </View>
  );
};

export default Avatar;
