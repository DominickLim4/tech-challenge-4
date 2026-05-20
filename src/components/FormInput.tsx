import React, { useState } from 'react';
import {
  StyleSheet, Text, TextInput, TextInputProps, View,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, fontSize } from '../theme';

interface FormInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  help?: string;
  optional?: boolean;
  multiline?: boolean;
}

export function FormInput({
  label, error, help, optional, multiline, secureTextEntry, ...rest
}: FormInputProps) {
  const [revealed, setRevealed] = useState(false);
  const isPassword = secureTextEntry;

  return (
    <View style={styles.field}>
      {label && (
        <Text style={styles.label}>
          {label}
          {optional && <Text style={styles.optionalTag}> (opcional)</Text>}
        </Text>
      )}

      <View style={[
        multiline ? styles.textareaWrap : styles.inputWrap,
        error && styles.errorWrap,
      ]}>
        <TextInput
          {...rest}
          secureTextEntry={isPassword && !revealed}
          multiline={multiline}
          numberOfLines={multiline ? 8 : 1}
          style={[multiline ? styles.textarea : styles.input]}
          placeholderTextColor={colors.textFaint}
          autoCorrect={false}
          autoCapitalize={rest.keyboardType === 'email-address' ? 'none' : 'sentences'}
        />
        {isPassword && (
          <Pressable onPress={() => setRevealed(r => !r)} style={styles.eyeBtn}>
            <Ionicons name={revealed ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textMuted} />
          </Pressable>
        )}
      </View>

      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={13} color={colors.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : help ? (
        <Text style={styles.helpText}>{help}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  label: {
    fontSize: fontSize.sm,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    color: colors.textMuted,
    paddingLeft: 4,
  },
  optionalTag: {
    fontFamily: 'PlusJakartaSans_400Regular',
    color: colors.textFaint,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface2,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: 'transparent',
    paddingHorizontal: 14,
  },
  errorWrap: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerSoft,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: fontSize.md,
    fontFamily: 'PlusJakartaSans_400Regular',
    color: colors.text,
  },
  textareaWrap: {
    backgroundColor: colors.surface2,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  textarea: {
    padding: 14,
    fontSize: fontSize.md,
    fontFamily: 'PlusJakartaSans_400Regular',
    color: colors.text,
    minHeight: 200,
    textAlignVertical: 'top',
  },
  eyeBtn: { padding: 4, marginRight: -8 },
  errorRow: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingLeft: 4 },
  errorText: { fontSize: 12, color: colors.danger, fontFamily: 'PlusJakartaSans_600SemiBold', flex: 1 },
  helpText: { fontSize: 12, color: colors.textMuted, paddingLeft: 4, fontFamily: 'PlusJakartaSans_400Regular' },
});
