import { useRouter } from 'expo-router';
import { useState } from 'react';
import { RefreshControl, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import AppButton from '../../components/AppButton';
import BalanceCard from '../../components/BalanceCard';
import ErrorMessage from '../../components/ErrorMessage';
import { useAuth } from '../../context/AuthContext';

export default function HomeScreen() {
  const router = useRouter();
  const { logout, refreshUser, user } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const refresh = async () => {
    setIsRefreshing(true);
    setError('');
    try {
      await refreshUser();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>BankingApp</Text>
            <Text style={styles.title}>Hello, {user.firstName}</Text>
          </View>
          <AppButton variant="secondary" onPress={logout}>Log out</AppButton>
        </View>
        <ErrorMessage message={error} />
        <BalanceCard balance={user.balance} />
        <View style={styles.actions}>
          <AppButton onPress={() => router.push('/transfers')}>Transfers</AppButton>
          <AppButton variant="secondary" loading={isRefreshing} onPress={refresh}>Refresh account</AppButton>
          {user.id === '123' ? (
            <AppButton variant="secondary" onPress={() => router.push('/admin')}>Registered users</AppButton>
          ) : null}
        </View>
        <View style={styles.upcoming}>
          <Text style={styles.upcomingTitle}>Language and speech</Text>
          <Text style={styles.upcomingText}>Language selection and spoken balance controls will appear here.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 12 },
  container: { flexGrow: 1, gap: 22, padding: 20 },
  eyebrow: { color: '#155EEF', fontSize: 14, fontWeight: '800', marginBottom: 4 },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  safeArea: { backgroundColor: '#F5F7FA', flex: 1 },
  title: { color: '#101828', fontSize: 28, fontWeight: '700' },
  upcoming: { backgroundColor: '#EAECF0', borderRadius: 12, padding: 16 },
  upcomingText: { color: '#667085', lineHeight: 20 },
  upcomingTitle: { color: '#344054', fontWeight: '700', marginBottom: 6 }
});
