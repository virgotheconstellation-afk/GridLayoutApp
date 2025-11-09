import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DynamicMessageScreen({ route }) {
  const { icon = 'apps', color = '#64748b', message = 'Welcome' } = route.params || {};

  return (
    <View style={styles.container}>
      <View style={[styles.card, { backgroundColor: color }]}>
        <Ionicons name={icon} size={64} color="white" />
        <Text style={styles.msg}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: 'center', justifyContent: 'center' },
  card: {
    width: '90%',
    borderRadius: 20,
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  msg: { color: 'white', fontWeight: '800', fontSize: 18, textAlign: 'center' },
});
