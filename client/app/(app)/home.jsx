import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';

export default function HomeScreen() {
  const { logout, user } = useAuth();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Hello, {user.firstName}</Text>
        <Text style={styles.subtitle}>Your account is ready.</Text>
        <AppButton variant="secondary" onPress={logout}>Log out</AppButton>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 16, justifyContent: 'center', padding: 24 },
  safeArea: { backgroundColor: '#F5F7FA', flex: 1 },
  subtitle: { color: '#667085', fontSize: 16, marginBottom: 12 },
  title: { color: '#101828', fontSize: 30, fontWeight: '700' }
});
