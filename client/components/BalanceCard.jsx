import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../context/LanguageContext';

export default function BalanceCard({ balance }) {
  const { isRtl, locale, t } = useLanguage();
  const formatted = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'ILS',
    minimumFractionDigits: 2
  }).format(balance ?? 0);

  return (
    <View style={styles.card} accessibilityLabel={`${t('home.balance')} ${formatted}`}>
      <Text style={[styles.label, { textAlign: isRtl ? 'right' : 'left' }]}>{t('home.balance')}</Text>
      <Text style={[styles.amount, { textAlign: isRtl ? 'right' : 'left' }]}>{formatted}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  amount: { color: '#FFFFFF', fontSize: 34, fontWeight: '800', marginTop: 8 },
  card: { backgroundColor: '#155EEF', borderRadius: 18, padding: 24 },
  label: { color: '#D1E0FF', fontSize: 15, fontWeight: '600' }
});
