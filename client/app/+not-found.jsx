import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../context/LanguageContext';

export default function NotFoundScreen() {
  const { t } = useLanguage();
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: t('notFound.title') }} />
      <Text style={styles.title}>{t('notFound.message')}</Text>
      <Link href="/" style={styles.link}>{t('notFound.return')}</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 24 },
  link: { color: '#155EEF', marginTop: 16 },
  title: { fontSize: 20, fontWeight: '600' }
});
