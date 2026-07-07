import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import ErrorMessage from '../../components/ErrorMessage';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getErrorMessage } from '../../utils/errorMessage';

export default function LoginScreen() {
  const { login, sessionError } = useAuth();
  const { t } = useLanguage();
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    const normalizedId = id.trim();
    if (!normalizedId || !password) {
      setError(t('auth.enterCredentials'));
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      await login({ id: normalizedId, password });
    } catch (requestError) {
      setError(requestError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>{t('auth.welcome')}</Text>
          <Text style={styles.subtitle}>{t('auth.signInSubtitle')}</Text>
          <ErrorMessage message={getErrorMessage(error || sessionError, t)} />
          <AppInput label={t('auth.id')} value={id} onChangeText={setId} keyboardType="number-pad" returnKeyType="next" />
          <AppInput label={t('auth.password')} value={password} onChangeText={setPassword} secureTextEntry returnKeyType="done" onSubmitEditing={submit} />
          <AppButton accessibilityLabel={t('auth.signIn')} loading={isSubmitting} onPress={submit}>{t('auth.signIn')}</AppButton>
          <Text style={styles.footer}>{t('auth.noAccount')} <Link href="/register" style={styles.link}>{t('auth.register')}</Link></Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, width: '100%' },
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  footer: { color: '#475467', marginTop: 20, textAlign: 'center' },
  link: { color: '#155EEF', fontWeight: '700' },
  safeArea: { backgroundColor: '#F5F7FA', flex: 1 },
  subtitle: { color: '#667085', marginBottom: 24 },
  title: { color: '#101828', fontSize: 28, fontWeight: '700', marginBottom: 6 }
});
