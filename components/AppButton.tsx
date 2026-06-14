import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'outline';
}

export default function AppButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
}: AppButtonProps) {
  const { colors } = useTheme();
  const isOutline = variant === 'outline';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isOutline 
          ? { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.text }
          : { backgroundColor: colors.text },
        (pressed && !disabled && !loading) ? styles.pressed : null,
        (disabled || loading) ? styles.disabled : null,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? colors.text : colors.background} />
      ) : (
        <Text style={[
          styles.text, 
          isOutline ? { color: colors.text } : { color: colors.background }
        ]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    marginVertical: 8,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.4,
    backgroundColor: '#777777',
    borderColor: '#777777',
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
  },
});