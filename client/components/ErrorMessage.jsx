import { StyleSheet, Text } from 'react-native';

import { useLanguage } from '../context/LanguageContext';

export default function ErrorMessage({ message }) {
  const { isRtl } = useLanguage();
  if (!message) return null;
  return <Text accessibilityRole="alert" style={[styles.error, { textAlign: isRtl ? 'right' : 'left' }]}>{message}</Text>;
}

const styles = StyleSheet.create({
  error: { backgroundColor: '#FEF3F2', borderRadius: 8, color: '#B42318', marginBottom: 16, padding: 12 }
});
