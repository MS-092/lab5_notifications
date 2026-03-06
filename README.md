# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

> 🔧 **Currently experimenting** with the Expo Notifications API
> and sending/scheduling push notifications, as well as
> building the app with [EAS Build](https://docs.expo.dev/build/introduction/).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Notifications

The code in `app/(tabs)/index.tsx` demonstrates how to:

- register for push notifications using `expo-notifications`
- request and handle permissions
- schedule local notifications
- receive and respond to incoming notifications on both web and native

Refer to the [Expo Notifications documentation](https://docs.expo.dev/notifications/overview/) for more details.

## EAS Build

To create a production-ready binary or development client with
custom native code, use [EAS Build](https://docs.expo.dev/build/introduction/).

```bash
eas build --platform ios
eas build --platform android
```

Make sure your `eas.json` and credentials are configured; see the docs for
project‑specific instructions.

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
