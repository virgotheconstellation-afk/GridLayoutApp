// screens/FeatureScreen.js
import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FeatureScreen({ route }) {
  const { title = 'Feature', icon = 'apps', color = '#64748b', id } = route.params || {};

  function primaryAction() {
    switch (id) {
      case 'calls':
        Alert.alert('Calls', 'Pretend to open the dialer...');
        break;
      case 'camera':
        Alert.alert('Camera', 'Pretend to open the camera...');
        break;
      case 'messages':
        Alert.alert('Messages', 'Pretend to open the messaging view...');
        break;
      case 'music':
        Alert.alert('Music', 'Pretend to open your music library...');
        break;
      case 'photos':
        Alert.alert('Photos', 'Pretend to open the photo gallery...');
        break;
      default:
        Alert.alert(title, 'Primary action pressed.');
    }
  }

  return (
    <View style={styles.container}>
      <View style={[styles.hero, { backgroundColor: color }]}>
        <Ionicons name={icon} size={64} color="white" />
        <Text style={styles.heroTitle}>{title}</Text>
      </View>

      <Pressable style={styles.cta} onPress={primaryAction}>
        <Text style={styles.ctaText}>Open {title}</Text>
      </Pressable>

      <View style={styles.row}>
        <Text style={styles.rowTitle}>Recent {title}</Text>
        <Text style={styles.rowSub}>This is where a FlatList of recent items could go.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 16, padding: 16 },
  hero: {
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  heroTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: '800',
  },
  cta: {
    backgroundColor: '#e4baa1',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  ctaText: {
    color: '#351401',
    fontWeight: '700',
    fontSize: 16,
  },
  row: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 16,
  },
  rowTitle: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 6,
  },
  rowSub: {
    color: '#d1d5db',
  },
});
