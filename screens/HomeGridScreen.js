// screens/HomeGridScreen.js
import React, { useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { NotificationContext } from '../NotificationContext';


const GRID_ITEMS = [
  {
    id: '1',
    label: 'Message 1',
    type: 'screen',
    title: 'First Message',
    message: 'This is the first dynamic message.',
  },
  {
    id: '2',
    label: 'Message 2',
    type: 'screen',
    title: 'Second Message',
    message: 'This is the second dynamic message.',
  },
  {
    id: '3',
    label: 'Notifications',
    type: 'notification',
  },
  // add more tiles here if you like
];

export default function HomeGridScreen({ navigation }) {
  const { scheduleLocalNotification } = useContext(NotificationContext);

  function handleTilePress(item) {
    if (item.type === 'notification') {
      // 🔔 Trigger test notification
      scheduleLocalNotification(
        'GridLayout Notification',
        'This is a test notification from the Notifications tile.'
      );
      return;
    }

    if (item.type === 'screen') {
      navigation.navigate('Message', {
        title: item.title,
        message: item.message,
      });
    }
  }

  function renderGridItem({ item }) {
    return (
      <Pressable
        onPress={() => handleTilePress(item)}
        style={({ pressed }) => [
          styles.tile,
          pressed && styles.pressedTile,
          item.type === 'notification' && styles.notificationTile,
        ]}
      >
        <Text style={styles.tileText}>{item.label}</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={GRID_ITEMS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderGridItem}
        contentContainerStyle={styles.grid}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  grid: {
    justifyContent: 'center',
  },
  tile: {
    flex: 1,
    margin: 8,
    minHeight: 120,
    borderRadius: 8,
    backgroundColor: '#5e3b2e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  pressedTile: {
    opacity: 0.7,
  },
  notificationTile: {
    backgroundColor: '#a34c2a', // little pop of color for the notification tile
  },
  tileText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
