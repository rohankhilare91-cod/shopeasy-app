import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const { items, add } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = items.find(i => i.id === product.id);

  function addToCart() {
    add(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <View style={styles.screen}>
      <View style={styles.hero}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.category}>{product.category} · Rating {product.rating}</Text>
      <Text style={styles.price}>{formatPrice(product.price)}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={{ flex: 1 }} />
      {inCart ? <Text style={styles.inCart}>In your cart: {inCart.qty}</Text> : null}
      <Pressable style={[styles.button, justAdded && styles.buttonDone]} onPress={addToCart}>
        <Text style={styles.buttonText}>{justAdded ? 'Added to cart ✓' : 'Add to cart'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', padding: 20, paddingBottom: 30 },
  hero: { backgroundColor: '#f2f4f8', borderRadius: 16, alignItems: 'center', justifyContent: 'center', height: 220, marginBottom: 20 },
  emoji: { fontSize: 96 },
  name: { fontSize: 24, fontWeight: 'bold' },
  category: { color: '#667', marginTop: 4 },
  price: { fontSize: 24, fontWeight: '700', color: '#1f5fbf', marginVertical: 12 },
  description: { fontSize: 16, color: '#333', lineHeight: 23 },
  inCart: { color: '#1a8f4c', fontWeight: '600', marginBottom: 8, textAlign: 'center' },
  button: { backgroundColor: '#1f5fbf', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonDone: { backgroundColor: '#1a8f4c' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
