import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function GridTile({ title, icon, color, onPress }) {
  return (
    <View style={[styles.tile, { backgroundColor: color }]}>
      <Pressable
        android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
        style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.85 : 1 }]}
        onPress={onPress}
      >
        <View style={styles.inner}>
          <Ionicons name={icon} size={36} color="white" />
          <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    margin: 8,
    aspectRatio: 1,
    borderRadius: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    overflow: 'hidden',
  },
  inner: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 12 },
  title: { color: 'white', fontWeight: '700', fontSize: 14, textAlign: 'center' },
});
