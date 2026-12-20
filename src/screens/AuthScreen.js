import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';

function friendlyError(code) {
  switch (code) {
    case 'auth/invalid-email': return 'Enter a valid email address.';
    case 'auth/email-already-in-use': return 'This email is already registered. Log in instead.';
    case 'auth/weak-password': return 'Use a password with at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password': return 'Email or password is wrong.';
    case 'auth/network-request-failed': return 'No internet connection.';
    default: return 'Something went wrong. Try again.';
  }
}

export default function AuthScreen() {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!email.trim() || !password) return setError('Enter your email and password.');
    setBusy(true);
    setError('');
    try {
      if (isRegister) await register(email.trim(), password);
      else await login(email.trim(), password);
    } catch (e) {
      setError(friendlyError(e.code));
    }
    setBusy(false);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{isRegister ? 'Create account' : 'Log in'}</Text>
      <Text style={styles.note}>Log in to place orders and see your order history.</Text>
      <TextInput style={styles.input} placeholder="Email" autoCapitalize="none"
        keyboardType="email-address" value={email} onChangeText={t => { setEmail(t); setError(''); }} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password}
        onChangeText={t => { setPassword(t); setError(''); }} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>{busy ? 'Please wait...' : isRegister ? 'Register' : 'Log in'}</Text>
      </Pressable>
      <Pressable onPress={() => { setIsRegister(!isRegister); setError(''); }}>
        <Text style={styles.link}>{isRegister ? 'Already have an account? Log in' : 'New here? Create an account'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 6 },
  note: { color: '#667', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#bbc', borderRadius: 10, padding: 12, fontSize: 16, marginBottom: 10 },
  error: { color: '#c0392b', marginBottom: 10 },
  button: { backgroundColor: '#1f5fbf', padding: 14, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  link: { color: '#1f5fbf', textAlign: 'center', marginTop: 16 },
});
