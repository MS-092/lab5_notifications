import React from 'react';
import { View, Image, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Gradients, Colors } from '@/theme';

interface NeonAvatarProps {
  source: any;
  size?: number;
  style?: ViewStyle;
}

export const NeonAvatar: React.FC<NeonAvatarProps> = ({
  source,
  size = 60,
  style,
}) => {
  const borderWidth = 3;
  const innerSize = size - borderWidth * 2;

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <LinearGradient
        colors={Gradients.primary}
        style={[
          styles.gradient,
          { width: size, height: size, borderRadius: size / 2 },
        ]}
      >
        <View
          style={[
            styles.innerContainer,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
              backgroundColor: Colors.background,
            },
          ]}
        >
          <Image
            source={source}
            style={{
              width: innerSize - 4,
              height: innerSize - 4,
              borderRadius: (innerSize - 4) / 2,
            }}
          />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  gradient: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
