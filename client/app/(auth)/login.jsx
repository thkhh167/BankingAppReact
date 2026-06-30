import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import ErrorMessage from '../../components/ErrorMessage';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen() {
  const { login } = useAuth();
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    const normalizedId = id.trim();
    if (!normalizedId || !password) {
      setError('Enter your ID and password.');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      await login({ id: normalizedId, password });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to your bank account</Text>
          <ErrorMessage message={error} />
          <AppInput label="ID number" value={id} onChangeText={setId} keyboardType="number-pad" returnKeyType="next" />
          <AppInput label="Password" value={password} onChangeText={setPassword} secureTextEntry returnKeyType="done" onSubmitEditing={submit} />
          <AppButton accessibilityLabel="Sign in" loading={isSubmitting} onPress={submit}>Sign in</AppButton>
          <Text style={styles.footer}>No account? <Link href="/register" style={styles.link}>Register</Link></Text>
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
