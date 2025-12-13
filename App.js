// App.js
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useCallback } from 'react';
import { Alert, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';

import HomeGridScreen from './screens/HomeGridScreen';
import DynamicMessageScreen from './screens/DynamicMessageScreen';
import { NotificationContext } from './NotificationContext';

const Stack = createNativeStackNavigator();

// How notifications behave in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function App() {
  useEffect(() => {
    async function configureNotifications() {
      const { status } = await Notifications.getPermissionsAsync();
      let finalStatus = status;

      if (finalStatus !== 'granted') {
        const { status: newStatus } =
          await Notifications.requestPermissionsAsync();
        finalStatus = newStatus;
      }

      if (finalStatus !== 'granted') {
        Alert.alert(
          'Permission required',
          'We need notification permission to send reminders.'
        );
        return;
      }

      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.DEFAULT,
        });
      }
    }

    configureNotifications();

    // Log when notification is posted
    const receivedSub =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log('NOTIFICATION POSTED:', notification);
      });

    // Log when notification is clicked
    const responseSub =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log('NOTIFICATION CLICKED:', response);
      });

    return () => {
      receivedSub.remove();
      responseSub.remove();
    };
  }, []);

  const scheduleLocalNotification = useCallback(async (title, body) => {
    console.log('Scheduling notification...');
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: title ?? 'Grid Layout Alert',
          body: body ?? 'This is a local notification from GridLayoutApp.',
        },
        trigger: { seconds: 5 },
      });

      console.log('NOTIFICATION SCHEDULED SUCCESSFULLY');
      Alert.alert('Notification set', 'It will appear in 5 seconds.');
    } catch (err) {
      console.log('ERROR SCHEDULING NOTIFICATION:', err);
      Alert.alert('Error', 'Could not schedule notification.');
    }
  }, []);

  return (
    <NotificationContext.Provider value={{ scheduleLocalNotification }}>
      <>
        <StatusBar style="light" />
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: '#351401' },
              headerTintColor: 'white',
              contentStyle: { backgroundColor: '#3f2f25' },
            }}
          >
            <Stack.Screen
              name="HomeGrid"
              component={HomeGridScreen}
              options={{ title: 'Grid' }}
            />
            <Stack.Screen
              name="Message"
              component={DynamicMessageScreen}
              options={({ route }) => ({
                title: route.params?.title ?? 'Screen',
              })}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </>
    </NotificationContext.Provider>
  );
}
