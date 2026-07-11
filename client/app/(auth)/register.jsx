import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import ErrorMessage from '../../components/ErrorMessage';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getErrorMessage } from '../../utils/errorMessage';

const initialForm = { firstName: '', lastName: '', id: '', email: '', phone: '', password: '' };

export default function RegisterScreen() {
  const { register } = useAuth();
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const update = (field) => (value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async () => {
    const payload = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, key === 'password' ? value : value.trim()]));
    if (Object.values(payload).some((value) => !value)) {
      setError(t('auth.completeAll'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setError(t('auth.validEmail'));
      return;
    }
    if (payload.password.length < 8) {
      setError(t('auth.passwordLength'));
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      await register(payload);
    } catch (requestError) {
      setError(requestError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.title}>{t('auth.create')}</Text>
            <Text style={styles.subtitle}>{t('auth.createSubtitle')}</Text>
            <ErrorMessage message={getErrorMessage(error, t)} />
            <AppInput label={t('auth.firstName')} value={form.firstName} onChangeText={update('firstName')} autoCapitalize="words" />
            <AppInput label={t('auth.lastName')} value={form.lastName} onChangeText={update('lastName')} autoCapitalize="words" />
            <AppInput label={t('auth.id')} value={form.id} onChangeText={update('id')} keyboardType="number-pad" />
            <AppInput label={t('auth.email')} value={form.email} onChangeText={update('email')} keyboardType="email-address" />
            <AppInput label={t('auth.phone')} value={form.phone} onChangeText={update('phone')} keyboardType="phone-pad" />
            <AppInput label={t('auth.password')} value={form.password} onChangeText={update('password')} secureTextEntry />
            <AppButton accessibilityLabel={t('auth.create')} loading={isSubmitting} onPress={submit}>{t('auth.create')}</AppButton>
            <Text style={styles.footer}>{t('auth.alreadyRegistered')} <Link href="/login" style={styles.link}>{t('auth.signIn')}</Link></Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, width: '100%' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  flex: { flex: 1 },
  footer: { color: '#475467', marginTop: 20, textAlign: 'center' },
  link: { color: '#155EEF', fontWeight: '700' },
  safeArea: { backgroundColor: '#F5F7FA', flex: 1 },
  subtitle: { color: '#667085', marginBottom: 24 },
  title: { color: '#101828', fontSize: 28, fontWeight: '700', marginBottom: 6 }
});
