import { useEffect, useState } from 'react';
import { View, Text, Pressable, FlatList, Image, Alert, ActivityIndicator, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../data/products';
import AuthScreen from './AuthScreen';

const photoKey = uid => `shopeasy-photo-${uid}`;

export default function ProfileScreen() {
  const { user, checking, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [photo, setPhoto] = useState(null);

  // Real time list of this user's orders: users/{uid}/orders
  useEffect(() => {
    if (!user) { setOrders([]); return; }
    const q = query(collection(db, 'users', user.uid, 'orders'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, snap => setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  }, [user]);

  // Load the saved profile photo of this user from the phone
  useEffect(() => {
    if (!user) { setPhoto(null); return; }
    AsyncStorage.getItem(photoKey(user.uid)).then(saved => setPhoto(saved)).catch(() => {});
  }, [user]);

  async function savePhoto(result) {
    if (result.canceled) return;
    const uri = `data:image/jpeg;base64,${result.assets[0].base64}`;
    setPhoto(uri);
    try {
      await AsyncStorage.setItem(photoKey(user.uid), uri);
    } catch (e) {
      Alert.alert('Could not save the photo', 'Try again with a smaller photo.');
    }
  }

  async function takePhoto() {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Camera permission needed', 'Allow the camera to take a profile photo.');
        return;
      }
      savePhoto(await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.2, base64: true }));
    } catch (e) {
      Alert.alert('Camera error', 'Could not open the camera.');
    }
  }

  async function chooseFromGallery() {
    try {
      savePhoto(await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.2, base64: true,
      }));
    } catch (e) {
      Alert.alert('Gallery error', 'Could not open the gallery.');
    }
  }

  if (checking) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (!user) return <AuthScreen />;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        {photo
          ? <Image source={{ uri: photo }} style={styles.avatar} />
          : <View style={[styles.avatar, styles.avatarEmpty]}><Text style={styles.avatarText}>👤</Text></View>}
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Profile</Text>
          <Text style={styles.email} numberOfLines={1}>{user.email}</Text>
          <View style={styles.photoButtons}>
            <Pressable style={styles.smallButton} onPress={takePhoto}><Text style={styles.smallText}>Take photo</Text></Pressable>
            <Pressable style={styles.smallButton} onPress={chooseFromGallery}><Text style={styles.smallText}>Gallery</Text></Pressable>
          </View>
        </View>
      </View>

      <Text style={styles.section}>My orders</Text>
      <FlatList
        data={orders}
        keyExtractor={o => o.id}
        ListEmptyComponent={<Text style={styles.empty}>No orders yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{formatPrice(item.total)}</Text>
            <Text style={styles.meta}>{item.createdAt ? item.createdAt.toDate().toLocaleString() : 'Just now'}</Text>
            <Text style={styles.items}>{item.items.map(i => `${i.name} x${i.qty}`).join(', ')}</Text>
            {item.location ? (
              <Text style={styles.meta}>Delivery: {item.location.lat.toFixed(4)}, {item.location.lng.toFixed(4)}</Text>
            ) : null}
          </View>
        )}
      />
      <Pressable style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 50 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  avatar: { width: 92, height: 92, borderRadius: 46 },
  avatarEmpty: { backgroundColor: '#e8edf5', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 40 },
  title: { fontSize: 26, fontWeight: 'bold' },
  email: { color: '#667', marginTop: 2 },
  photoButtons: { flexDirection: 'row', gap: 8, marginTop: 10 },
  smallButton: { backgroundColor: '#e8edf5', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  smallText: { color: '#1f2a3a', fontWeight: '600' },
  section: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
  empty: { color: '#667' },
  card: { backgroundColor: '#f2f4f8', borderRadius: 12, padding: 14, marginBottom: 10 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#1f5fbf' },
  meta: { color: '#667', marginTop: 2 },
  items: { color: '#222', marginTop: 6 },
  logout: { backgroundColor: '#e8edf5', padding: 14, borderRadius: 10, alignItems: 'center', marginVertical: 14 },
  logoutText: { color: '#1f2a3a', fontWeight: '700' },
});
