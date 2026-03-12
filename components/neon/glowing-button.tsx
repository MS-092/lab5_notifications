import React, { useRef, useEffect } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated, ViewStyle, TextStyle } from 'react-native';
import { Colors, Typography, Spacing } from '@/theme';

interface GlowingButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  variant?: 'primary' | 'secondary';
}

export const GlowingButton: React.FC<GlowingButtonProps> = ({
  title,
  onPress,
  style,
  textStyle,
  variant = 'primary',
}) => {
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [glowAnim]);

  const isPrimary = variant === 'primary';
  const accentColor = isPrimary ? Colors.primary : Colors.secondary;

  const shadowRadius = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [4, 12],
  });

  const shadowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 0.8],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          shadowColor: accentColor,
          shadowRadius,
          shadowOpacity,
          elevation: glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [4, 10],
          }),
        },
        style,
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.button,
          {
            backgroundColor: isPrimary ? Colors.primary : 'transparent',
            borderColor: accentColor,
            borderWidth: isPrimary ? 0 : 2,
          },
        ]}
      >
        <Text
          style={[
            styles.text,
            { color: isPrimary ? Colors.text : Colors.secondary },
            textStyle,
          ]}
        >
          {title.toUpperCase()}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    marginVertical: Spacing.sm,
    shadowOffset: { width: 0, height: 0 },
  },
  button: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1,
  },
});
