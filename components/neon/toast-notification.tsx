import React, { useState, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import { Animated, StyleSheet, Text, Dimensions } from 'react-native';
import { Colors, Typography, Spacing } from '@/theme';

const { width } = Dimensions.get('window');

export interface ToastRef {
  show: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export const ToastNotification = forwardRef<ToastRef>((_, ref) => {
  const [message, setMessage] = useState('');
  const [type, setType] = useState<'success' | 'error' | 'info'>('info');
  const [visible, setVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(100)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  const hide = useCallback(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => setVisible(false));
  }, [slideAnim, opacityAnim]);

  const show = useCallback((msg: string, t: 'success' | 'error' | 'info' = 'info') => {
    setMessage(msg);
    setType(t);
    setVisible(true);

    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      hide();
    }, 3000);
  }, [slideAnim, opacityAnim, hide]);

  useImperativeHandle(ref, () => ({
    show,
  }));

  if (!visible) return null;

  const getAccentColor = () => {
    switch (type) {
      case 'success': return Colors.success;
      case 'error': return Colors.error;
      default: return Colors.secondary;
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY: slideAnim }],
          opacity: opacityAnim,
          borderColor: getAccentColor(),
          shadowColor: getAccentColor(),
        },
      ]}
    >
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
});

ToastNotification.displayName = 'ToastNotification';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    width: width * 0.9,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 9999,
  },
  text: {
    color: Colors.text,
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    textAlign: 'center',
  },
});
