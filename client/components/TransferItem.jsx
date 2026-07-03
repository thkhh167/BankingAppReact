import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../context/LanguageContext';

export default function TransferItem({ transfer }) {
  const { t } = useLanguage();
  const sent = transfer.direction === 'sent';
  const name = `${transfer.counterparty.firstName} ${transfer.counterparty.lastName}`;
  const amount = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'ILS' }).format(transfer.amount);
  const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(transfer.createdAt));

  return (
    <View style={styles.item}>
      <View style={styles.details}>
        <Text style={styles.direction}>{sent ? t('transfers.sentTo') : t('transfers.receivedFrom')} {name}</Text>
        <Text style={styles.meta}>{t('transfers.id')} {transfer.counterparty.id} · {date}</Text>
      </View>
      <Text style={[styles.amount, sent ? styles.sent : styles.received]}>{sent ? '−' : '+'}{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  amount: { fontSize: 16, fontWeight: '800' },
  details: { flex: 1, paddingRight: 12 },
  direction: { color: '#101828', fontSize: 15, fontWeight: '700', marginBottom: 5 },
  item: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 12, flexDirection: 'row', marginBottom: 10, padding: 16 },
  meta: { color: '#667085', fontSize: 12 },
  received: { color: '#067647' },
  sent: { color: '#B42318' }
});
