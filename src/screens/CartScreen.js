import { useState } from 'react';
import { View, Text, Pressable, FlatList, Alert, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { notifyOrderPlaced } from '../notifications';
import { formatPrice } from '../data/products';

export default function CartScreen({ navigation }) {
  const { items, total, increase, decrease, remove, clear } = useCart();
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);
  const [location, setLocation] = useState(null);
  const [locBusy, setLocBusy] = useState(false);

  async function addLocation() {
    setLocBusy(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Location permission needed', 'Allow location to add a delivery location.');
      } else {
        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      }
    } catch (e) {
      Alert.alert('Location error', 'Could not get your location. Turn on GPS and try again.');
    }
    setLocBusy(false);
  }

  async function checkout() {
    if (!user) {
      Alert.alert('Login needed', 'Log in from the Profile tab to place your order.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Go to Profile', onPress: () => navigation.navigate('Profile') },
      ]);
      return;
    }
    setBusy(true);
    try {
      await addDoc(collection(db, 'users', user.uid, 'orders'), {
        items: items.map(({ id, name, price, emoji, qty }) => ({ id, name, price, emoji, qty })),
        total,
        location,
        createdAt: serverTimestamp(),
      });
      const placedTotal = total;
      clear();
      setLocation(null);
      notifyOrderPlaced(placedTotal);
      Alert.alert('Order placed', 'Thank you! You can see it in Profile, My orders.');
    } catch (e) {
      Alert.alert('Could not place order', 'Check your internet connection and try again.');
    }
    setBusy(false);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>My cart</Text>
      <FlatList
        data={items}
        keyExtractor={i => i.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.empty}>Your cart is empty. Add something from the Shop.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.price}>{formatPrice(item.price * item.qty)}</Text>
              <View style={styles.qtyRow}>
                <Pressable style={styles.qtyBtn} onPress={() => decrease(item.id)}><Text style={styles.qtyText}>−</Text></Pressable>
                <Text style={styles.qty}>{item.qty}</Text>
                <Pressable style={styles.qtyBtn} onPress={() => increase(item.id)}><Text style={styles.qtyText}>+</Text></Pressable>
              </View>
            </View>
            <Pressable onPress={() => remove(item.id)}>
              <Text style={styles.remove}>Remove</Text>
            </Pressable>
          </View>
        )}
      />
      {items.length > 0 && (
        <View style={styles.footer}>
          <Pressable style={styles.locButton} onPress={addLocation}>
            <Text style={styles.locText}>{locBusy ? 'Finding location...' : location ? 'Update delivery location' : 'Add delivery location'}</Text>
          </Pressable>
          {location ? (
            <Text style={styles.locInfo}>Delivery: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}</Text>
          ) : null}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
          <Pressable style={styles.checkout} onPress={checkout} disabled={busy}>
            <Text style={styles.checkoutText}>{busy ? 'Placing order...' : 'Place order'}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 14 },
  empty: { textAlign: 'center', color: '#667', marginTop: 50 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#f2f4f8', borderRadius: 12, padding: 12, marginBottom: 10 },
  emoji: { fontSize: 40 },
  name: { fontSize: 16, fontWeight: '600', color: '#111' },
  price: { color: '#1f5fbf', fontWeight: '700', marginTop: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 },
  qtyBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#e1e7f2', alignItems: 'center', justifyContent: 'center' },
  qtyText: { fontSize: 18, fontWeight: '700', color: '#1f2a3a' },
  qty: { fontSize: 16, fontWeight: '600', minWidth: 20, textAlign: 'center' },
  remove: { color: '#c0392b', fontWeight: '600' },
  footer: { borderTopWidth: 1, borderTopColor: '#e0e4ec', paddingTop: 12, paddingBottom: 14 },
  locButton: { backgroundColor: '#e8edf5', padding: 12, borderRadius: 10, alignItems: 'center' },
  locText: { color: '#1f2a3a', fontWeight: '600' },
  locInfo: { color: '#667', marginTop: 6, textAlign: 'center' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
  totalLabel: { fontSize: 18, fontWeight: '600' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#1f5fbf' },
  checkout: { backgroundColor: '#1f5fbf', padding: 14, borderRadius: 10, alignItems: 'center' },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
