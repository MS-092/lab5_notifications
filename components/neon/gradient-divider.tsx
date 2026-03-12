import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Gradients, Spacing } from '@/theme';

export const GradientDivider: React.FC = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={Gradients.divider}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.line}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  line: {
    width: '80%',
    height: 1,
  },
});
