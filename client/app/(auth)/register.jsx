import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import ErrorMessage from '../../components/ErrorMessage';
import { useAuth } from '../../context/AuthContext';

const initialForm = { firstName: '', lastName: '', id: '', email: '', phone: '', password: '' };

export default function RegisterScreen() {
  const { register } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const update = (field) => (value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async () => {
    const payload = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, key === 'password' ? value : value.trim()]));
    if (Object.values(payload).some((value) => !value)) {
      setError('Complete every field.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (payload.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      await register(payload);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.title}>Create account</Text>
            <Text style={styles.subtitle}>New accounts begin with a balance of 1,000.</Text>
            <ErrorMessage message={error} />
            <AppInput label="First name" value={form.firstName} onChangeText={update('firstName')} autoCapitalize="words" />
            <AppInput label="Last name" value={form.lastName} onChangeText={update('lastName')} autoCapitalize="words" />
            <AppInput label="ID number" value={form.id} onChangeText={update('id')} keyboardType="number-pad" />
            <AppInput label="Email" value={form.email} onChangeText={update('email')} keyboardType="email-address" />
            <AppInput label="Phone" value={form.phone} onChangeText={update('phone')} keyboardType="phone-pad" />
            <AppInput label="Password" value={form.password} onChangeText={update('password')} secureTextEntry />
            <AppButton accessibilityLabel="Create account" loading={isSubmitting} onPress={submit}>Create account</AppButton>
            <Text style={styles.footer}>Already registered? <Link href="/login" style={styles.link}>Sign in</Link></Text>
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
