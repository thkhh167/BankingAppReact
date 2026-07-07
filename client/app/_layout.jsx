import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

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
    <SafeAreaProvider>
      <LanguageProvider>
        <LocalizedApplication />
      </LanguageProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({ application: { flex: 1 } });
