import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function AppInput({ label, error, ...props }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize="none"
        placeholderTextColor="#667085"
        style={[styles.input, error && styles.inputError]}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  error: { color: '#B42318', fontSize: 13, marginTop: 4 },
  field: { marginBottom: 16 },
  input: { backgroundColor: '#FFFFFF', borderColor: '#98A2B3', borderRadius: 9, borderWidth: 1, color: '#101828', fontSize: 16, minHeight: 48, paddingHorizontal: 14 },
  inputError: { borderColor: '#D92D20' },
  label: { color: '#344054', fontSize: 14, fontWeight: '600', marginBottom: 6 }
});
