import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GridTile from '../components/GridTile';

const ITEMS = [
  {
    id: 'photos',
    title: 'Photos',
    icon: 'images',
    color: '#ef4444',
    message: 'Welcome to the Photos Screen',
  },
  {
    id: 'music',
    title: 'Music',
    icon: 'musical-notes',
    color: '#8b5cf6',
    message: 'Welcome to the Music Selection Screen',
  },
  {
    id: 'messages',
    title: 'Messages',
    icon: 'chatbubble',
    color: '#f59e0b',
    message: 'Welcome to your Messages',
  },
  {
    id: 'calls',
    title: 'Calls',
    icon: 'call',
    color: '#0ea5e9',
    message: 'Make calls from Here',
  },
  {
    id: 'camera',
    title: 'Camera',
    icon: 'camera',
    color: '#22c55e',
    message: 'Welcome to the camera app',
  },
];

export default function HomeGridScreen({ navigation }) {
  function onPressItem(item) {
    navigation.navigate('Message', {
      title: item.title,
      icon: item.icon,
      color: item.color,
      message: item.message,
    });
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={ITEMS}
        keyExtractor={(it) => it.id}
        numColumns={3}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <GridTile
            title={item.title}
            icon={item.icon}
            color={item.color}
            onPress={() => onPressItem(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 8 },
  listContent: { paddingVertical: 8 },
});
