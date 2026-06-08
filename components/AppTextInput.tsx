import React from 'react';
import { StyleSheet, Text, TextInput, View, TextInputProps } from 'react-native';
import { colors } from '../theme/color';

interface AppTextInputProps extends TextInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: object;
}

export default function AppTextInput({
  label,
  value,
  onChangeText,
  placeholder,
  style,
  ...rest
}: AppTextInputProps) {
  return (
    <View style={[styles.group, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        {...rest}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999"
        autoCorrect={false}
        style={[styles.input, rest.multiline ? styles.multiline : null]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  group: { marginBottom: 12 },
  label: { marginBottom: 6, color: '#000', fontWeight: '600' },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    color: '#000',
  },
  multiline: { minHeight: 100, paddingTop: 12 },
});