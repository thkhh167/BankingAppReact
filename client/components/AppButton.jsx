import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

export default function AppButton({ children, loading = false, disabled = false, variant = 'primary', ...props }) {
  const unavailable = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={unavailable}
      style={({ pressed }) => [
        styles.button,
        variant === 'secondary' && styles.secondary,
        unavailable && styles.disabled,
        pressed && !unavailable && styles.pressed
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? '#155EEF' : '#FFFFFF'} />
      ) : (
        <Text style={[styles.label, variant === 'secondary' && styles.secondaryLabel]}>{children}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', backgroundColor: '#155EEF', borderRadius: 10, minHeight: 48, justifyContent: 'center', paddingHorizontal: 20 },
  disabled: { opacity: 0.55 },
  label: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.8 },
  secondary: { backgroundColor: '#FFFFFF', borderColor: '#155EEF', borderWidth: 1 },
  secondaryLabel: { color: '#155EEF' }
});
