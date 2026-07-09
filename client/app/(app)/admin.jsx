import { Redirect, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../../components/AppButton';
import ErrorMessage from '../../components/ErrorMessage';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getUsersRequest } from '../../services/adminService';
import { getErrorMessage } from '../../utils/errorMessage';

function UserItem({ user }) {
  const { isRtl, locale, t } = useLanguage();
  const balance = new Intl.NumberFormat(locale, { style: 'currency', currency: 'ILS' }).format(user.balance);
  const created = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(user.createdAt));
  return (
    <View style={styles.card}>
      <Text style={[styles.name, { textAlign: isRtl ? 'right' : 'left' }]}>{user.firstName} {user.lastName}</Text>
      <Text style={[styles.detail, { textAlign: isRtl ? 'right' : 'left' }]}>{t('admin.id')}: {user.id}</Text>
      <Text style={[styles.detail, { textAlign: isRtl ? 'right' : 'left' }]}>{t('admin.email')}: {user.email}</Text>
      <Text style={[styles.detail, { textAlign: isRtl ? 'right' : 'left' }]}>{t('admin.phone')}: {user.phone}</Text>
      <Text style={[styles.detail, { textAlign: isRtl ? 'right' : 'left' }]}>{t('admin.balance')}: {balance}</Text>
      <Text style={[styles.detail, { textAlign: isRtl ? 'right' : 'left' }]}>{t('admin.registered')}: {created}</Text>
    </View>
  );
}

export default function AdminScreen() {
  const router = useRouter();
  const { token, user } = useAuth();
  const { t } = useLanguage();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await getUsersRequest(token);
      setUsers(response.users);
    } catch (requestError) {
      setError(requestError);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (user.id === '123') loadUsers();
  }, [loadUsers, user.id]);

  if (user.id !== '123') return <Redirect href="/home" />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{t('admin.title')}</Text>
            <Text style={styles.subtitle}>{t('admin.subtitle')}</Text>
          </View>
          <AppButton variant="secondary" onPress={() => router.back()}>{t('common.back')}</AppButton>
        </View>
        <ErrorMessage message={getErrorMessage(error, t)} />
        {error ? <AppButton variant="secondary" onPress={loadUsers}>{t('common.tryAgain')}</AppButton> : null}
        {isLoading ? (
          <View style={styles.center}><ActivityIndicator size="large" color="#155EEF" /></View>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => <UserItem user={item} />}
            contentContainerStyle={users.length ? styles.list : styles.emptyContainer}
            ListEmptyComponent={<Text style={styles.empty}>{t('admin.empty')}</Text>}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, marginBottom: 10, padding: 16 },
  center: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  container: { flex: 1, padding: 20 },
  detail: { color: '#475467', lineHeight: 21 },
  empty: { color: '#667085', fontSize: 16, textAlign: 'center' },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  list: { paddingBottom: 20 },
  name: { color: '#101828', fontSize: 17, fontWeight: '800', marginBottom: 8 },
  safeArea: { backgroundColor: '#F5F7FA', flex: 1 },
  subtitle: { color: '#667085', marginTop: 4 },
  title: { color: '#101828', fontSize: 26, fontWeight: '800' }
});
