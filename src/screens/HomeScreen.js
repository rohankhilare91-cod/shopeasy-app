import { useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native';
import { CATEGORIES, PRODUCTS, formatPrice } from '../data/products';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const shown = PRODUCTS.filter(p =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>ShopEasy</Text>
      <TextInput
        style={styles.search}
        placeholder="Search products"
        value={query}
        onChangeText={setQuery}
      />
      <View style={styles.chips}>
        {CATEGORIES.map(c => (
          <Pressable key={c} onPress={() => setCategory(c)} style={[styles.chip, category === c && styles.chipOn]}>
            <Text style={[styles.chipText, category === c && styles.chipTextOn]}>{c}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={shown}
        keyExtractor={p => p.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.empty}>No products found.</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate('Details', { product: item })}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
  search: { borderWidth: 1, borderColor: '#bbc', borderRadius: 10, padding: 12, fontSize: 16, marginBottom: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: { paddingVertical: 7, paddingHorizontal: 14, borderRadius: 20, backgroundColor: '#e8edf5' },
  chipOn: { backgroundColor: '#1f5fbf' },
  chipText: { color: '#1f2a3a', fontWeight: '600' },
  chipTextOn: { color: '#fff' },
  card: { flex: 1, backgroundColor: '#f2f4f8', borderRadius: 12, padding: 14, marginBottom: 12, alignItems: 'center' },
  emoji: { fontSize: 52, marginBottom: 8 },
  name: { fontSize: 15, fontWeight: '600', color: '#111' },
  price: { marginTop: 4, color: '#1f5fbf', fontWeight: '700' },
  empty: { textAlign: 'center', color: '#667', marginTop: 40 },
});
