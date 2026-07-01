import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import AppButton from '../../components/AppButton';
import ErrorMessage from '../../components/ErrorMessage';
import TransferItem from '../../components/TransferItem';
import { useAuth } from '../../context/AuthContext';
import { getTransfersRequest } from '../../services/transferService';

export default function TransfersScreen() {
  const router = useRouter();
  const { token } = useAuth();
  const [transfers, setTransfers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadTransfers = useCallback(async ({ refresh = false } = {}) => {
    refresh ? setIsRefreshing(true) : setIsLoading(true);
    setError('');
    try {
      const response = await getTransfersRequest(token);
      setTransfers(response.transfers);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [token]);

  useFocusEffect(useCallback(() => {
    loadTransfers();
  }, [loadTransfers]));

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Transfers</Text>
            <Text style={styles.subtitle}>Your incoming and outgoing activity</Text>
          </View>
          <AppButton variant="secondary" onPress={() => router.back()}>Back</AppButton>
        </View>
        <ErrorMessage message={error} />
        {error ? <AppButton variant="secondary" onPress={() => loadTransfers()}>Try again</AppButton> : null}
        {isLoading ? (
          <View style={styles.center}><ActivityIndicator size="large" color="#155EEF" /></View>
        ) : (
          <FlatList
            data={transfers}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => <TransferItem transfer={item} />}
            contentContainerStyle={transfers.length ? styles.list : styles.emptyContainer}
            ListEmptyComponent={<Text style={styles.empty}>No transfers yet.</Text>}
            refreshing={isRefreshing}
            onRefresh={() => loadTransfers({ refresh: true })}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  container: { flex: 1, padding: 20 },
  empty: { color: '#667085', fontSize: 16, textAlign: 'center' },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  list: { paddingBottom: 20 },
  safeArea: { backgroundColor: '#F5F7FA', flex: 1 },
  subtitle: { color: '#667085', marginTop: 4 },
  title: { color: '#101828', fontSize: 28, fontWeight: '800' }
});
