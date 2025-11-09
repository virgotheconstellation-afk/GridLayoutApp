// App.js
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeGridScreen from './screens/HomeGridScreen';
import DynamicMessageScreen from './screens/DynamicMessageScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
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
  );
}
