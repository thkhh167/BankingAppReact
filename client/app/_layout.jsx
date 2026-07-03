import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import { AuthProvider } from '../context/AuthContext';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';

function LocalizedApplication() {
  const { isRtl } = useLanguage();
  return (
    <View style={[styles.application, { direction: isRtl ? 'rtl' : 'ltr' }]}>
      <AuthProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }} />
      </AuthProvider>
    </View>
  );
}

export default function RootLayout() {
  return (
    <LanguageProvider>
      <LocalizedApplication />
    </LanguageProvider>
  );
}

const styles = StyleSheet.create({ application: { flex: 1 } });
