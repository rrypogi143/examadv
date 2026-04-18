import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CARDS = [
  { id: '1', title: 'Getting Started', desc: 'Learn the basics of navigation', color: '#ede9fe' },
  { id: '2', title: 'Stack Navigator', desc: 'Push and pop screens', color: '#dbeafe' },
  { id: '3', title: 'Bottom Tabs', desc: 'Switch between major views', color: '#d1fae5' },
  { id: '4', title: 'Passing Params', desc: 'Share data between screens', color: '#fef3c7' },
];

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Good morning 👋</Text>
          <Text style={styles.title}>Navigation Demo</Text>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>React Navigation 6</Text>
          <Text style={styles.bannerSub}>Stack + Bottom Tabs working together</Text>
        </View>

        <Text style={styles.sectionTitle}>Topics</Text>
        {CARDS.map(card => (
          <TouchableOpacity
            key={card.id}
            style={[styles.card, { backgroundColor: card.color }]}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardDesc}>{card.desc}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { padding: 24, paddingBottom: 12 },
  greeting: { fontSize: 14, color: '#6b7280', marginBottom: 4 },
  title: { fontSize: 26, fontWeight: '700', color: '#111827' },
  banner: {
    marginHorizontal: 24, marginBottom: 24, padding: 20,
    backgroundColor: '#6366f1', borderRadius: 14,
  },
  bannerTitle: { color: '#fff', fontWeight: '700', fontSize: 18, marginBottom: 4 },
  bannerSub: { color: '#c7d2fe', fontSize: 13 },
  sectionTitle: { marginHorizontal: 24, marginBottom: 12, fontWeight: '600', fontSize: 16, color: '#374151' },
  card: {
    marginHorizontal: 24, marginBottom: 12,
    borderRadius: 12, padding: 16,
  },
  cardTitle: { fontWeight: '600', fontSize: 15, color: '#1f2937', marginBottom: 4 },
  cardDesc: { fontSize: 13, color: '#6b7280' },
});