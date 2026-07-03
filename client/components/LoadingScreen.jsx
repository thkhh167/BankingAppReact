import { ActivityIndicator, SafeAreaView, StyleSheet } from 'react-native';

export default function LoadingScreen({ label = 'Loading' }) {
  return (
    <SafeAreaView style={styles.container} accessibilityLabel={label}>
      <ActivityIndicator size="large" color="#155EEF" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    flex: 1,
    justifyContent: 'center'
  }
});
