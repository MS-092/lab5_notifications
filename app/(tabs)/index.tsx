import { useState, useEffect, useRef } from 'react';
import { Text, View, StyleSheet, Platform, Alert, ScrollView } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Typography, Spacing } from '@/theme';
import { HeroBanner, GlowingButton, GradientDivider, NeonAvatar, FAB } from '@/components/neon';
import { useToast } from '@/hooks/use-toast';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export default function App() {
  const [expoPushToken, setExpoPushToken] = useState('');
  const [channels, setChannels] = useState<Notifications.NotificationChannel[]>([]);
  const [notification, setNotification] = useState<Notifications.Notification | undefined>(
    undefined
  );
  const toast = useToast();

  const notificationListener = useRef<Notifications.EventSubscription>(null);
  const responseListener = useRef<Notifications.EventSubscription>(null);

  useEffect(() => {
    registerForPushNotificationsAsync().then(token => token && setExpoPushToken(token));

    if (Platform.OS === 'android') {
      Notifications.getNotificationChannelsAsync().then(value => setChannels(value ?? []));
    }
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      setNotification(notification);
      toast.show('New Notification Received!', 'info');
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      Alert.alert("You pressed notification");
    });

    return () => {
      notificationListener.current &&
        notificationListener.current.remove();
      responseListener.current &&
        responseListener.current.remove();
    };
  }, [toast]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <HeroBanner 
          title="Cyber Notifications" 
          subtitle="Stay connected in the neon city" 
        />

        <View style={styles.profileSection}>
          <NeonAvatar source={{ uri: 'https://i.pravatar.cc/150?u=cyber' }} size={80} />
          <View style={styles.profileInfo}>
            <Text style={styles.welcomeText}>WELCOME BACK,</Text>
            <Text style={styles.usernameText}>OPERATOR_01</Text>
          </View>
        </View>

        <GradientDivider />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>PUSH TOKEN</Text>
          <Text style={styles.cardText} numberOfLines={1} ellipsizeMode="middle">
            {expoPushToken || 'Detecting...'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>CHANNELS</Text>
          <Text style={styles.cardText}>
            {channels.length > 0 ? channels.map(c => c.id).join(', ') : 'No channels'}
          </Text>
        </View>

        <View style={styles.notificationCard}>
          <Text style={styles.cardTitle}>LAST NOTIFICATION</Text>
          {notification ? (
            <>
              <Text style={styles.notifTitle}>{notification.request.content.title}</Text>
              <Text style={styles.notifBody}>{notification.request.content.body}</Text>
            </>
          ) : (
            <Text style={styles.cardText}>No notifications received yet.</Text>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <GlowingButton
            title="Schedule Notification"
            onPress={async () => {
              await schedulePushNotification();
              toast.show('Notification scheduled!', 'success');
            }}
          />
        </View>
      </ScrollView>
      <FAB 
        icon="bell.fill" 
        onPress={async () => {
          await schedulePushNotification();
          toast.show('Express Notification Sent!', 'success');
        }} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  profileInfo: {
    marginLeft: Spacing.md,
  },
  welcomeText: {
    color: Colors.textMuted,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
  },
  usernameText: {
    color: Colors.text,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.black,
    textShadowColor: Colors.primary,
    textShadowRadius: 4,
  },
  card: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(184, 14, 101, 0.3)',
    marginBottom: Spacing.md,
    shadowColor: Colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  notificationCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.secondary,
    marginBottom: Spacing.md,
    shadowColor: Colors.secondary,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  cardTitle: {
    color: Colors.secondary,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.black,
    marginBottom: Spacing.xs,
    letterSpacing: 2,
  },
  cardText: {
    color: Colors.text,
    fontSize: Typography.sizes.sm,
  },
  notifTitle: {
    color: Colors.primary,
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
  },
  notifBody: {
    color: Colors.text,
    fontSize: Typography.sizes.sm,
    marginTop: 4,
  },
  buttonContainer: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
});

async function schedulePushNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Cyber City Protocol",
      body: 'Transmission received from Sector 7.',
      data: { data: 'goes here', test: { test1: 'more data' } },
    },
    trigger: {
      type: SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 2,
      repeats: false,
    },
  });
}

async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('myNotificationChannel', {
      name: 'A channel is needed for the permissions prompt to appear',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: Colors.primary,
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert('Failed to get push token for push notification!');
      return;
    }
    try {
      const projectId =
        Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
      if (!projectId) {
        throw new Error('Project ID not found');
      }
      token = (
        await Notifications.getExpoPushTokenAsync({
          projectId,
        })
      ).data;
      console.log(token);
    } catch (e) {
      token = `${e}`;
    }
  } else {
    // Fail silently or handle for emulator
  }

  return token;
}
