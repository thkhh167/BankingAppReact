import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import ErrorMessage from '../../components/ErrorMessage';
import TransferItem from '../../components/TransferItem';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { createTransferRequest, getTransfersRequest } from '../../services/transferService';
import { getErrorMessage } from '../../utils/errorMessage';

export default function TransfersScreen() {
  const router = useRouter();
  const { refreshUser, token, user } = useAuth();
  const { t } = useLanguage();
  const [transfers, setTransfers] = useState([]);
  const [recipientId, setRecipientId] = useState('');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [canRetry, setCanRetry] = useState(false);

  const loadTransfers = useCallback(async ({ refresh = false } = {}) => {
    refresh ? setIsRefreshing(true) : setIsLoading(true);
    setError('');
    setCanRetry(false);
    try {
      const response = await getTransfersRequest(token);
      setTransfers(response.transfers);
    } catch (requestError) {
      setError(requestError);
      setCanRetry(true);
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
    setCanRetry(false);
    try {
      await createTransferRequest(token, { recipientId: normalizedRecipientId, amount: numericAmount });
      setRecipientId('');
      setAmount('');
      await Promise.all([refreshUser(), loadTransfers({ refresh: true })]);
      Alert.alert(t('transfers.successTitle'), t('transfers.successMessage'));
    } catch (requestError) {
      setError(requestError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitTransfer = () => {
    const normalizedRecipientId = recipientId.trim();
    const normalizedAmount = amount.trim();
    const numericAmount = Number(normalizedAmount);
    setCanRetry(false);
    if (!normalizedRecipientId) return setError(t('transfers.recipientRequired'));
    if (normalizedRecipientId === user.id) return setError(t('transfers.self'));
    if (!/^\d+(\.\d{1,2})?$/.test(normalizedAmount) || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      return setError(t('transfers.invalidAmount'));
    }

    setIsConfirming(true);
    Alert.alert(
      t('transfers.confirmTitle'),
      t('transfers.confirmMessage', { amount: `₪${numericAmount.toFixed(2)}`, id: normalizedRecipientId }),
      [
        { text: t('common.cancel'), style: 'cancel', onPress: () => setIsConfirming(false) },
        { text: t('transfers.confirm'), onPress: () => {
          setIsConfirming(false);
          executeTransfer(normalizedRecipientId, numericAmount);
        } }
      ],
      { cancelable: true, onDismiss: () => setIsConfirming(false) }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{t('transfers.title')}</Text>
            <Text style={styles.subtitle}>{t('transfers.subtitle')}</Text>
          </View>
          <AppButton variant="secondary" onPress={() => router.back()}>{t('common.back')}</AppButton>
        </View>
        <ErrorMessage message={getErrorMessage(error, t)} />
        <View style={styles.form}>
          <Text style={styles.formTitle}>{t('transfers.make')}</Text>
          <AppInput label={t('transfers.recipientId')} value={recipientId} onChangeText={setRecipientId} keyboardType="number-pad" />
          <AppInput label={t('transfers.amount')} value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
          <AppButton disabled={isConfirming} loading={isSubmitting} onPress={submitTransfer}>{t('transfers.review')}</AppButton>
        </View>
        <Text style={styles.historyTitle}>{t('transfers.history')}</Text>
        {canRetry ? <AppButton variant="secondary" onPress={() => loadTransfers()}>{t('common.tryAgain')}</AppButton> : null}
        {isLoading ? (
          <View style={styles.center}><ActivityIndicator size="large" color="#155EEF" /></View>
        ) : (
          <FlatList
            data={transfers}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => <TransferItem transfer={item} />}
            contentContainerStyle={transfers.length ? styles.list : styles.emptyContainer}
            ListEmptyComponent={<Text style={styles.empty}>{t('transfers.empty')}</Text>}
            refreshing={isRefreshing}
            onRefresh={() => loadTransfers({ refresh: true })}
          />
        )}
      </KeyboardAvoidingView>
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
