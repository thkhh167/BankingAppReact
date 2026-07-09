import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../../components/AppButton';
import BalanceCard from '../../components/BalanceCard';
import ErrorMessage from '../../components/ErrorMessage';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getErrorMessage } from '../../utils/errorMessage';

export default function HomeScreen() {
  const router = useRouter();
  const { logout, refreshUser, user } = useAuth();
  const { language, locale, setLanguage, t } = useLanguage();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState('');

  const refresh = async () => {
    setIsRefreshing(true);
    setError('');
    try {
      await refreshUser();
    } catch (requestError) {
      setError(requestError);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => () => {
    Speech.stop();
  }, [language]);

  const speakAccount = async () => {
    setError('');
    try {
      await Speech.stop();
      const balance = new Intl.NumberFormat(locale, { style: 'currency', currency: 'ILS' }).format(user.balance);
      setIsSpeaking(true);
      Speech.speak(t('home.spoken', { name: user.firstName, balance }), {
        language: language === 'he' ? 'he-IL' : 'en-US',
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false),
        onError: () => {
          setIsSpeaking(false);
          setError(t('home.speechError'));
        }
      });
    } catch {
      setIsSpeaking(false);
      setError(t('home.speechError'));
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
            <Text style={styles.title}>{t('home.greeting', { name: user.firstName })}</Text>
          </View>
          <AppButton variant="secondary" onPress={logout}>{t('home.logout')}</AppButton>
        </View>
        <ErrorMessage message={getErrorMessage(error, t)} />
        <BalanceCard balance={user.balance} />
        <View style={styles.actions}>
          <AppButton onPress={() => router.push('/transfers')}>{t('home.transfers')}</AppButton>
          <AppButton variant="secondary" loading={isRefreshing} onPress={refresh}>{t('home.refresh')}</AppButton>
          {user.id === '123' ? (
            <AppButton variant="secondary" onPress={() => router.push('/admin')}>{t('home.users')}</AppButton>
          ) : null}
        </View>
        <View style={styles.upcoming}>
          <Text style={styles.upcomingTitle}>{t('home.languageSpeech')}</Text>
          <Text style={styles.upcomingText}>{t('home.languageSpeechHint')}</Text>
          <AppButton accessibilityLabel={t('home.speak')} loading={isSpeaking} onPress={speakAccount}>{t('home.speak')}</AppButton>
          <View style={styles.languageActions}>
            <AppButton disabled={language === 'en'} variant="secondary" onPress={() => setLanguage('en')}>{t('home.english')}</AppButton>
            <AppButton disabled={language === 'he'} variant="secondary" onPress={() => setLanguage('he')}>{t('home.hebrew')}</AppButton>
          </View>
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
  languageActions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  safeArea: { backgroundColor: '#F5F7FA', flex: 1 },
  title: { color: '#101828', fontSize: 28, fontWeight: '700' },
  upcoming: { backgroundColor: '#EAECF0', borderRadius: 12, padding: 16 },
  upcomingText: { color: '#667085', lineHeight: 20 },
  upcomingTitle: { color: '#344054', fontWeight: '700', marginBottom: 6 }
});
