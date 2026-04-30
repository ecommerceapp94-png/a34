import React, { useCallback } from 'react';
import { Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { hapticLight, hapticSelection } from '@/services/haptics';

export interface AnimatedPressableProps extends PressableProps {
  style?: StyleProp<ViewStyle>;
  scale?: number;
  fadeOnPress?: boolean;
  withHaptic?: boolean;
  hapticStyle?: 'light' | 'selection';
}

const AnimatedPressableBase = Animated.createAnimatedComponent(Pressable);

export const AnimatedPressable: React.FC<AnimatedPressableProps> = ({
  children,
  style,
  scale = 0.96,
  fadeOnPress = true,
  withHaptic = true,
  hapticStyle = 'light',
  onPressIn,
  onPressOut,
  onPress,
  ...rest
}) => {
  const pressed = useSharedValue(0);

  const handlePressIn = useCallback(
    (e: any) => {
      pressed.value = withSpring(1, { damping: 18, stiffness: 240 });
      onPressIn?.(e);
    },
    [pressed, onPressIn],
  );
  const handlePressOut = useCallback(
    (e: any) => {
      pressed.value = withSpring(0, { damping: 20, stiffness: 220 });
      onPressOut?.(e);
    },
    [pressed, onPressOut],
  );
  const handlePress = useCallback(
    (e: any) => {
      if (withHaptic) {
        if (hapticStyle === 'selection') hapticSelection();
        else hapticLight();
      }
      onPress?.(e);
    },
    [withHaptic, hapticStyle, onPress],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * (1 - scale) }],
    opacity: fadeOnPress ? 1 - pressed.value * 0.18 : 1,
  }));

  return (
    <AnimatedPressableBase
      {...rest}
      style={[style, animatedStyle]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
    >
      {children as any}
    </AnimatedPressableBase>
  );
};

export default AnimatedPressable;
