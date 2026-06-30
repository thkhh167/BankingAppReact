import { StyleSheet, Text } from 'react-native';

export default function ErrorMessage({ message }) {
  if (!message) return null;
  return <Text accessibilityRole="alert" style={styles.error}>{message}</Text>;
}

const styles = StyleSheet.create({
  error: { backgroundColor: '#FEF3F2', borderRadius: 8, color: '#B42318', marginBottom: 16, padding: 12 }
});
