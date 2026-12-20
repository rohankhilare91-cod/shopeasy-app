import { Component } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

// Catches errors thrown while rendering and shows a fallback instead of closing the app
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.log('Caught by ErrorBoundary:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.center}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.note}>The app caught an error instead of crashing.</Text>
          <Pressable style={styles.button} onPress={() => this.setState({ hasError: false })}>
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 6 },
  note: { color: '#667', marginBottom: 16, textAlign: 'center' },
  button: { backgroundColor: '#1f5fbf', paddingVertical: 12, paddingHorizontal: 22, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '700' },
});
