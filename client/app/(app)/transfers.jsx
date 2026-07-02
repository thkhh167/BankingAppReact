import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import ErrorMessage from '../../components/ErrorMessage';
import TransferItem from '../../components/TransferItem';
import { useAuth } from '../../context/AuthContext';
import { createTransferRequest, getTransfersRequest } from '../../services/transferService';

export default function TransfersScreen() {
  const router = useRouter();
  const { refreshUser, token, user } = useAuth();
  const [transfers, setTransfers] = useState([]);
  const [recipientId, setRecipientId] = useState('');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const executeTransfer = async (normalizedRecipientId, numericAmount) => {
    setIsSubmitting(true);
    setError('');
    try {
      await createTransferRequest(token, { recipientId: normalizedRecipientId, amount: numericAmount });
      setRecipientId('');
      setAmount('');
      await Promise.all([refreshUser(), loadTransfers({ refresh: true })]);
      Alert.alert('Transfer complete', 'The balance and transfer history have been refreshed.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitTransfer = () => {
    const normalizedRecipientId = recipientId.trim();
    const normalizedAmount = amount.trim();
    const numericAmount = Number(normalizedAmount);
    if (!normalizedRecipientId) return setError('Enter the recipient ID.');
    if (normalizedRecipientId === user.id) return setError('You cannot transfer money to yourself.');
    if (!/^\d+(\.\d{1,2})?$/.test(normalizedAmount) || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      return setError('Enter an amount greater than zero with up to two decimal places.');
    }

    setIsConfirming(true);
    Alert.alert(
      'Confirm transfer',
      `Transfer ₪${numericAmount.toFixed(2)} to ID ${normalizedRecipientId}?`,
      [
        { text: 'Cancel', style: 'cancel', onPress: () => setIsConfirming(false) },
        { text: 'Transfer', onPress: () => {
          setIsConfirming(false);
          executeTransfer(normalizedRecipientId, numericAmount);
        } }
      ],
      { cancelable: true, onDismiss: () => setIsConfirming(false) }
    );
  };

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
        <View style={styles.form}>
          <Text style={styles.formTitle}>Make a transfer</Text>
          <AppInput label="Recipient ID" value={recipientId} onChangeText={setRecipientId} keyboardType="number-pad" />
          <AppInput label="Amount" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
          <AppButton disabled={isConfirming} loading={isSubmitting} onPress={submitTransfer}>Review transfer</AppButton>
        </View>
        <Text style={styles.historyTitle}>History</Text>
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
  form: { backgroundColor: '#FFFFFF', borderRadius: 14, marginBottom: 20, padding: 18 },
  formTitle: { color: '#101828', fontSize: 19, fontWeight: '800', marginBottom: 16 },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  historyTitle: { color: '#101828', fontSize: 20, fontWeight: '800', marginBottom: 12 },
  list: { paddingBottom: 20 },
  safeArea: { backgroundColor: '#F5F7FA', flex: 1 },
  subtitle: { color: '#667085', marginTop: 4 },
  title: { color: '#101828', fontSize: 28, fontWeight: '800' }
});
