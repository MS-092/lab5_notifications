import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Gradients, Spacing, Typography } from '@/theme';
import { GlowingButton } from '@/components/neon';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <LinearGradient
        colors={Gradients.primary}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      />
      <View style={styles.content}>
        <ThemedText type="title" style={styles.title}>MODAL PROTOCOL</ThemedText>
        <ThemedText style={styles.description}>
          You have entered the secure modal layer. All transmissions are encrypted with cyberpunk standards.
        </ThemedText>
        
        <Link href="/" dismissTo asChild>
          <GlowingButton 
            title="EXIT PROTOCOL" 
            onPress={() => {}} 
            style={styles.exitButton}
          />
        </Link>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerGradient: {
    height: 4,
    width: '100%',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.black,
    color: Colors.text,
    textShadowColor: Colors.primary,
    textShadowRadius: 10,
    marginBottom: Spacing.md,
  },
  description: {
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: Spacing.xxl,
    lineHeight: 24,
  },
  exitButton: {
    width: '100%',
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
